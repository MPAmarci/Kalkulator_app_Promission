/**
 * MaterialSelector – Google Sheet-based material selection with improved UI
 * Design: Industrial Precision (Bauhaus-inspired)
 * - Full-width, larger, easy-to-read layout
 * - Searchable dropdown
 * - Auto-fill prices from Google Sheet
 * - Refresh button to load latest materials
 * - Better error handling
 */

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Loader2, AlertCircle, RefreshCw, Check } from "lucide-react";
import { toast } from "sonner";
import { GoogleSheetMaterial, fetchGoogleSheetMaterials } from "@/lib/googleSheetParser";
import { GOOGLE_SHEET_URL } from "@/lib/config";

interface Props {
  materials: GoogleSheetMaterial[];
  onMaterialSelect: (material: GoogleSheetMaterial) => void;
  onMaterialsFetch: (materials: GoogleSheetMaterial[]) => void;
  onLoadingChange?: (loading: boolean) => void;
}

export default function MaterialSelector({
  materials,
  onMaterialSelect,
  onMaterialsFetch,
  onLoadingChange,
}: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<GoogleSheetMaterial | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Auto-load materials on mount
  useEffect(() => {
    handleFetchMaterials();
  }, []);

  // Filter materials based on search term
  const filtered = materials.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFetchMaterials = async () => {
    setIsFetching(true);
    setError(null);
    onLoadingChange?.(true);
    
    try {
      const fetched = await fetchGoogleSheetMaterials(GOOGLE_SHEET_URL);
      onMaterialsFetch(fetched);
      setLastRefresh(new Date());
      
      if (materials.length === 0) {
        toast.success(`${fetched.length} anyag betöltve`);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Hiba a betöltéskor";
      setError(errorMsg);
      toast.error(errorMsg);
      console.error("Material fetch error:", err);
    } finally {
      setIsFetching(false);
      onLoadingChange?.(false);
    }
  };

  const handleSelectMaterial = (material: GoogleSheetMaterial) => {
    onMaterialSelect(material);
    setSelectedMaterial(material);
    setSearchTerm("");
    setIsOpen(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="space-y-4" ref={dropdownRef}>
      {/* Header with refresh button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1">
          <label className="block text-sm font-bold text-zinc-200 uppercase tracking-wider mb-1">
            Alapanyag kiválasztása
          </label>
          <p className="text-xs text-zinc-500">
            {materials.length > 0 
              ? `${materials.length} anyag elérhető`
              : "Nincs betöltött anyag"}
            {lastRefresh && (
              <span className="ml-2">
                • Utolsó frissítés: {lastRefresh.toLocaleTimeString("hu-HU")}
              </span>
            )}
          </p>
        </div>
        <button
          onClick={handleFetchMaterials}
          disabled={isFetching}
          className="px-4 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-zinc-950 font-bold text-sm flex items-center gap-2 transition-all whitespace-nowrap shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30"
          title="Árlista frissítése a Google Sheet-ből"
        >
          {isFetching ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Betöltés...
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4" />
              Frissítés
            </>
          )}
        </button>
      </div>

      {/* Material Dropdown */}
      {materials.length > 0 ? (
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-4 py-3 rounded-lg bg-zinc-800/60 border-2 border-zinc-700/60 text-zinc-100 text-base text-left flex items-center justify-between hover:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-transparent transition-all"
          >
            <span className="truncate font-medium">
              {selectedMaterial?.name || searchTerm || "Válassz alapanyagot..."}
            </span>
            <ChevronDown
              className={`w-5 h-5 text-zinc-500 transition-transform flex-shrink-0 ml-3 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-800 border-2 border-zinc-700 rounded-lg shadow-2xl z-50 max-h-72 overflow-hidden flex flex-col">
              <input
                type="text"
                placeholder="Keresés az anyagok között..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-3 bg-zinc-900 border-b-2 border-zinc-700 text-zinc-100 text-base placeholder-zinc-600 focus:outline-none sticky top-0"
                autoFocus
              />
              <div className="overflow-y-auto divide-y divide-zinc-700/30">
                {filtered.length > 0 ? (
                  filtered.map((material) => (
                    <button
                      key={material.name}
                      onClick={() => handleSelectMaterial(material)}
                      className="w-full px-4 py-3 text-left text-base text-zinc-300 hover:bg-amber-500/20 hover:text-amber-100 transition-colors flex items-start justify-between gap-3"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-zinc-100">{material.name}</div>
                        <div className="text-sm text-zinc-500 mt-1 space-y-0.5">
                          <div>M² ár: <span className="font-mono text-amber-400">{material.m2Price.toLocaleString("hu-HU")} Ft</span></div>
                          <div>Vágás: <span className="font-mono text-amber-400">{material.cuttingPrice.toLocaleString("hu-HU")} Ft/FM</span></div>
                          <div>Nyomtatás: <span className="font-mono text-amber-400">{material.printingPrice.toLocaleString("hu-HU")} Ft/m²</span></div>
                        </div>
                      </div>
                      {selectedMaterial?.name === material.name && (
                        <Check className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                      )}
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-6 text-base text-zinc-500 text-center">
                    Nincs találat
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-start gap-3 p-4 rounded-lg bg-amber-500/10 border-2 border-amber-500/30">
          <AlertCircle className="w-6 h-6 text-amber-500 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-base font-semibold text-amber-200 mb-1">
              {error ? "Hiba az adatbetöltéskor" : "Nincs betöltött anyag"}
            </p>
            <p className="text-sm text-amber-100">
              {error || "Kattints a \"Frissítés\" gombra az árlista betöltéséhez."}
            </p>
          </div>
        </div>
      )}

      {/* Success indicator */}
      {materials.length > 0 && !error && (
        <div className="flex items-center gap-2 text-xs text-green-500 px-1">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          Adatok betöltve és elérhetők
        </div>
      )}
    </div>
  );
}
