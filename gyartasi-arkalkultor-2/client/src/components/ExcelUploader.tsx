/**
 * ExcelUploader – Excel file upload + material selection
 * Design: Industrial Precision (Bauhaus-inspired)
 * - Amber accent on interactive elements
 * - Monospace font for price display
 * - Tactile card surface with inner shadow
 */

import { useState, useRef } from "react";
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle, X } from "lucide-react";
import { parseExcel, type MaterialRow } from "@/lib/excelParser";
import { formatFt } from "@/lib/calculator";

interface Props {
  onSelectMaterial: (price: number, name: string) => void;
}

export default function ExcelUploader({ onSelectMaterial }: Props) {
  const [materials, setMaterials] = useState<MaterialRow[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.name.match(/\.(xlsx|xls|ods)$/i)) {
      setError("Csak .xlsx, .xls vagy .ods fájl támogatott.");
      return;
    }
    setLoading(true);
    setError(null);
    setMaterials([]);
    setSelectedIndex(null);
    try {
      const rows = await parseExcel(file);
      if (rows.length === 0) {
        setError("Nem találtam anyagadatokat a fájlban. Ellenőrizd a struktúrát.");
      } else {
        setMaterials(rows);
        setFileName(file.name);
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ismeretlen hiba.");
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    const row = materials[index];
    onSelectMaterial(row.price, row.name);
  };

  const handleClear = () => {
    setMaterials([]);
    setFileName(null);
    setError(null);
    setSelectedIndex(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="
          relative flex flex-col items-center justify-center gap-2
          border-2 border-dashed border-amber-500/40 rounded-lg
          p-5 cursor-pointer transition-all duration-200
          hover:border-amber-500 hover:bg-amber-500/5
          bg-zinc-900/60
        "
      >
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.ods"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        {loading ? (
          <div className="flex items-center gap-2 text-amber-400 text-sm">
            <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
            Feldolgozás…
          </div>
        ) : fileName ? (
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
            <CheckCircle2 className="w-4 h-4" />
            <span className="truncate max-w-[200px]">{fileName}</span>
            <button
              onClick={(e) => { e.stopPropagation(); handleClear(); }}
              className="ml-1 text-zinc-400 hover:text-red-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <FileSpreadsheet className="w-7 h-7 text-amber-500/60" />
            <div className="text-center">
              <p className="text-sm text-zinc-300 font-medium">Excel feltöltés</p>
              <p className="text-xs text-zinc-500 mt-0.5">Húzd ide vagy kattints (.xlsx, .xls, .ods)</p>
            </div>
            <div className="flex items-center gap-1 text-amber-500/70 text-xs">
              <Upload className="w-3 h-3" />
              Fájl kiválasztása
            </div>
          </>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          {error}
        </div>
      )}

      {/* Material table */}
      {materials.length > 0 && (
        <div className="rounded-lg border border-zinc-700/60 overflow-hidden">
          <div className="bg-zinc-800/80 px-3 py-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider border-b border-zinc-700/60">
            {materials.length} anyag — válassz egyet
          </div>
          <div className="max-h-52 overflow-y-auto divide-y divide-zinc-700/40">
            {materials.map((row, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`
                  w-full flex items-center justify-between px-3 py-2.5 text-left
                  transition-colors duration-150 group
                  ${selectedIndex === i
                    ? "bg-amber-500/15 border-l-2 border-amber-500"
                    : "hover:bg-zinc-700/40 border-l-2 border-transparent"
                  }
                `}
              >
                <span className={`text-sm truncate max-w-[65%] ${selectedIndex === i ? "text-amber-300 font-medium" : "text-zinc-200"}`}>
                  {row.name}
                </span>
                <span className={`text-xs font-mono ${selectedIndex === i ? "text-amber-400" : "text-zinc-400 group-hover:text-zinc-200"}`}>
                  {formatFt(row.price)}/m²
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
