/**
 * MaterialDropdown – Simple built-in material selection
 * Design: Industrial Precision (Bauhaus-inspired)
 * - Searchable dropdown with pre-defined materials
 * - Auto-fills prices on selection
 * - All prices remain editable
 * - Optimized for embedded/iframe environments (ClickUp)
 * - No external dependencies, no async loading
 */

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { MATERIALS, type Material } from "@/lib/materials";

interface Props {
  onMaterialSelect: (material: Material) => void;
  selectedMaterial: Material | null;
}

export default function MaterialDropdown({
  onMaterialSelect,
  selectedMaterial,
}: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter materials based on search term
  const filtered = MATERIALS.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectMaterial = (material: Material) => {
    onMaterialSelect(material);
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
    
    // Use capture phase for better compatibility in iframes
    document.addEventListener("mousedown", handleClickOutside, true);
    return () => document.removeEventListener("mousedown", handleClickOutside, true);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  return (
    <div className="space-y-3 w-full" ref={dropdownRef}>
      <label className="block text-sm font-bold text-zinc-200 uppercase tracking-wider">
        Alapanyag kiválasztása
      </label>

      <div className="relative w-full">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-4 rounded-lg bg-zinc-800/80 border-2 border-zinc-700/80 text-zinc-100 text-base text-left flex items-center justify-between hover:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-transparent transition-all shadow-lg"
        >
          <span className="truncate font-medium text-lg">
            {selectedMaterial?.name || searchTerm || "Válassz alapanyagot..."}
          </span>
          <ChevronDown
            className={`w-6 h-6 text-zinc-400 transition-transform flex-shrink-0 ml-4 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-800 border-2 border-zinc-700 rounded-lg shadow-2xl z-[9999] max-h-96 overflow-hidden flex flex-col">
            <input
              ref={inputRef}
              type="text"
              placeholder="Keresés az anyagok között..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-3 bg-zinc-900 border-b-2 border-zinc-700 text-zinc-100 text-base placeholder-zinc-600 focus:outline-none sticky top-0 w-full"
            />
            <div className="overflow-y-auto divide-y divide-zinc-700/30 flex-1">
              {filtered.length > 0 ? (
                filtered.map((material) => (
                  <button
                    key={material.name}
                    onClick={() => handleSelectMaterial(material)}
                    className="w-full px-4 py-4 text-left text-base text-zinc-300 hover:bg-amber-500/20 hover:text-amber-100 transition-colors flex items-start justify-between gap-3 active:bg-amber-500/30"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-zinc-100 text-lg">{material.name}</div>
                      <div className="text-sm text-zinc-400 mt-2 space-y-1">
                        <div>
                          M² ár:{" "}
                          <span className="font-mono text-amber-300 font-semibold">
                            {material.materialPrice.toLocaleString("hu-HU")} Ft
                          </span>
                        </div>
                        {material.cuttingPrice > 0 && (
                          <div>
                            Vágás:{" "}
                            <span className="font-mono text-amber-300 font-semibold">
                              {material.cuttingPrice.toLocaleString("hu-HU")} Ft/FM
                            </span>
                          </div>
                        )}
                        {material.printingPrice > 0 && (
                          <div>
                            Nyomtatás:{" "}
                            <span className="font-mono text-amber-300 font-semibold">
                              {material.printingPrice.toLocaleString("hu-HU")} Ft/m²
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    {selectedMaterial?.name === material.name && (
                      <Check className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                    )}
                  </button>
                ))
              ) : (
                <div className="px-4 py-8 text-base text-zinc-500 text-center">
                  Nincs találat
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Success indicator */}
      {selectedMaterial && (
        <div className="flex items-center gap-2 text-sm text-green-400 px-1 font-medium">
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          {selectedMaterial.name} kiválasztva
        </div>
      )}

      {/* Material count info */}
      <div className="text-xs text-zinc-500 px-1">
        {MATERIALS.length} anyag elérhető
      </div>
    </div>
  );
}
