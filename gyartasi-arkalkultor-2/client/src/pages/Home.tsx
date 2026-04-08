/**
 * Home – Gyártási Árkalkulátor main page
 * Design: Industrial Precision (Bauhaus-inspired)
 * - Dark charcoal background (#18181b / zinc-950)
 * - Amber accent (#F59E0B)
 * - Monospace numbers (JetBrains Mono)
 * - Tactile card panels with left-border accent
 * - Dot-grid background texture
 * - Live calculation on every keystroke
 * - Built-in material selection with 10% waste calculation
 */

import { useState, useCallback } from "react";
import { Calculator, Layers, Printer, Ruler, Scissors, Wrench, Percent, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

import SectionCard from "@/components/SectionCard";
import InputField from "@/components/InputField";
import ResultsPanel from "@/components/ResultsPanel";
import CuttingToggle from "@/components/CuttingToggle";
import MaterialDropdown from "@/components/MaterialDropdown";
import { MATERIALS, type Material } from "@/lib/materials";
import {
  calculate,
  validateInputs,
  type CalculatorInputs,
  type CalculatorResults,
} from "@/lib/calculator";

type PrintingSides = 1 | 2;

interface FormState {
  materialPrice: string;
  printingPrice: string;
  widthMm: string;
  heightMm: string;
  quantity: string;
  printingSides: PrintingSides;
  cuttingPrice: string;
  irregularShapeCutting: boolean;
  mountingCostPerPiece: string;
  marginPercent: string;
}

const DEFAULT_FORM: FormState = {
  materialPrice: "",
  printingPrice: "",
  widthMm: "",
  heightMm: "",
  quantity: "",
  printingSides: 1,
  cuttingPrice: "",
  irregularShapeCutting: false,
  mountingCostPerPiece: "",
  marginPercent: "30",
};

export default function Home() {
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [results, setResults] = useState<CalculatorResults | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);

  const parseNum = (v: string) => parseFloat(v.replace(",", "."));

  const handleChange = useCallback(
    (field: keyof FormState, value: string | PrintingSides | boolean) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      // Clear field error on change
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    },
    []
  );

  const handleMaterialSelect = (material: Material) => {
    // Apply 10% waste multiplier to material price
    const effectivePrice = material.materialPrice * 1.10;
    
    setSelectedMaterial(material);
    setForm((prev) => ({
      ...prev,
      materialPrice: String(effectivePrice),
      printingPrice: material.printingPrice ? String(material.printingPrice) : prev.printingPrice,
      cuttingPrice: material.cuttingPrice ? String(material.cuttingPrice) : prev.cuttingPrice,
    }));
    
    toast.success(`"${material.name}" kiválasztva`);
  };

  const handleCalculate = () => {
    const inputs: Partial<CalculatorInputs> = {
      materialPrice: parseNum(form.materialPrice),
      printingPrice: parseNum(form.printingPrice),
      widthMm: parseNum(form.widthMm),
      heightMm: parseNum(form.heightMm),
      quantity: parseNum(form.quantity),
      printingSides: form.printingSides,
      cuttingPrice: parseNum(form.cuttingPrice),
      irregularShapeCutting: form.irregularShapeCutting,
      mountingCostPerPiece: parseNum(form.mountingCostPerPiece),
      marginPercent: parseNum(form.marginPercent),
    };

    const validationErrors = validateInputs(inputs as CalculatorInputs);
    if (validationErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      validationErrors.forEach((err) => {
        if (err.includes("anyag ár")) errorMap.materialPrice = err;
        else if (err.includes("nyomtatási ár")) errorMap.printingPrice = err;
        else if (err.includes("szélesség")) errorMap.widthMm = err;
        else if (err.includes("magasság")) errorMap.heightMm = err;
        else if (err.includes("darabszám")) errorMap.quantity = err;
        else if (err.includes("vágási")) errorMap.cuttingPrice = err;
        else if (err.includes("montírozási")) errorMap.mountingCostPerPiece = err;
        else if (err.includes("árrés")) errorMap.marginPercent = err;
      });
      setErrors(errorMap);
      setResults(null);
      return;
    }

    const calculationResult = calculate(inputs as CalculatorInputs);
    setResults(calculationResult);
    setErrors({});
  };

  const handleReset = () => {
    setForm(DEFAULT_FORM);
    setSelectedMaterial(null);
    setResults(null);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-zinc-950 relative overflow-x-hidden">
      {/* Dot-grid background texture */}
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle, #fbbf24 0.5px, transparent 0.5px)",
        backgroundSize: "20px 20px",
      }} />

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-zinc-900/80 border-b border-zinc-800/60 backdrop-blur-sm sticky top-0 z-40"
        >
          <div className="container py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center flex-shrink-0">
              <Calculator className="w-6 h-6 text-zinc-950" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-zinc-100">Gyártási Árkalkulátor</h1>
              <p className="text-xs text-zinc-500">Reklám- és nyomtatitermékekhez</p>
            </div>
          </div>
        </motion.header>

        {/* Main content */}
        <div className="container py-6 pb-12">
          {/* Form sections */}
          <div className="space-y-4">

            {/* 0. Alapanyag és ár blokk - COMBINED */}
            <SectionCard number={0} title="Alapanyag és árak" icon={<Layers className="w-4 h-4" />} delay={0}>
              <div className="space-y-4">
                {/* Material Dropdown */}
                <MaterialDropdown
                  onMaterialSelect={handleMaterialSelect}
                  selectedMaterial={selectedMaterial}
                />

                {/* Price fields directly below material selection */}
                <div className="border-t border-zinc-700/30 pt-4 space-y-3">
                  <InputField
                    label="Anyag ár"
                    unit="Ft/m²"
                    type="number"
                    inputMode="decimal"
                    placeholder="pl. 2500"
                    value={form.materialPrice}
                    onChange={(e) => handleChange("materialPrice", e.target.value)}
                    error={errors.materialPrice}
                    hint="Az anyagárhoz automatikusan +10% leeső veszteség kerül számításra."
                  />
                  <InputField
                    label="Nyomtatási ár"
                    unit="Ft/m²/oldal"
                    type="number"
                    inputMode="decimal"
                    placeholder="pl. 1200"
                    value={form.printingPrice}
                    onChange={(e) => handleChange("printingPrice", e.target.value)}
                    error={errors.printingPrice}
                  />
                  <InputField
                    label="Vágási költség"
                    unit="Ft/FM"
                    type="number"
                    inputMode="decimal"
                    placeholder="pl. 150"
                    value={form.cuttingPrice}
                    onChange={(e) => handleChange("cuttingPrice", e.target.value)}
                    error={errors.cuttingPrice}
                    hint="Kontúrvágás alapár"
                  />
                </div>
              </div>
            </SectionCard>

            {/* 1. Méret blokk */}
            <SectionCard number={1} title="Méret és darabszám" icon={<Ruler className="w-4 h-4" />} delay={0.05}>
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Szélesség"
                  unit="mm"
                  type="number"
                  inputMode="decimal"
                  placeholder="pl. 500"
                  value={form.widthMm}
                  onChange={(e) => handleChange("widthMm", e.target.value)}
                  error={errors.widthMm}
                />
                <InputField
                  label="Magasság"
                  unit="mm"
                  type="number"
                  inputMode="decimal"
                  placeholder="pl. 700"
                  value={form.heightMm}
                  onChange={(e) => handleChange("heightMm", e.target.value)}
                  error={errors.heightMm}
                />
              </div>
              <InputField
                label="Darabszám"
                unit="db"
                type="number"
                inputMode="numeric"
                placeholder="pl. 100"
                value={form.quantity}
                onChange={(e) => handleChange("quantity", e.target.value)}
                error={errors.quantity}
                hint="Csak egész szám"
              />
            </SectionCard>

            {/* 2. Nyomtatás blokk */}
            <SectionCard number={2} title="Nyomtatás" icon={<Printer className="w-4 h-4" />} delay={0.1}>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-zinc-300 uppercase tracking-wider">
                    Nyomtatási oldalak száma
                  </label>
                  <div className="flex gap-2">
                    {([1, 2] as PrintingSides[]).map((side) => (
                      <button
                        key={side}
                        onClick={() => handleChange("printingSides", side)}
                        className={`
                          flex-1 py-3 rounded-lg border-2 text-base font-semibold font-mono
                          transition-all duration-200
                          ${form.printingSides === side
                            ? "bg-amber-500 border-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20"
                            : "bg-zinc-800/80 border-zinc-700/60 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
                          }
                        `}
                      >
                        {side} oldal
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* 3. Vágás blokk */}
            <SectionCard number={3} title="Vágás" icon={<Scissors className="w-4 h-4" />} delay={0.15}>
              <div className="space-y-3">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                      Szabálytalan forma vágás
                    </label>
                    <button
                      onClick={() => handleChange("irregularShapeCutting", !form.irregularShapeCutting)}
                      className={`
                        relative inline-flex h-8 w-14 items-center rounded-full
                        transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50
                        ${form.irregularShapeCutting ? "bg-amber-500 shadow-lg shadow-amber-500/20" : "bg-zinc-700/60 hover:bg-zinc-700"}
                      `}
                    >
                      <span
                        className={`
                          inline-block h-6 w-6 transform rounded-full bg-white shadow-md
                          transition-transform duration-200
                          ${form.irregularShapeCutting ? "translate-x-7" : "translate-x-1"}
                        `}
                      />
                    </button>
                    <p className="text-sm text-zinc-500 mt-2">
                      {form.irregularShapeCutting ? "Bekapcsolva: 1.2× szorzó" : "Kikapcsolva: normál vágási költség"}
                    </p>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* 4. Montírozás blokk */}
            <SectionCard number={4} title="Montírozás" icon={<Wrench className="w-4 h-4" />} delay={0.2}>
              <InputField
                label="Montírozási költség"
                unit="Ft/db"
                type="number"
                inputMode="decimal"
                placeholder="pl. 50"
                value={form.mountingCostPerPiece}
                onChange={(e) => handleChange("mountingCostPerPiece", e.target.value)}
                error={errors.mountingCostPerPiece}
              />
            </SectionCard>

            {/* 5. Árrés blokk */}
            <SectionCard number={5} title="Árrés" icon={<Percent className="w-4 h-4" />} delay={0.25}>
              <InputField
                label="Árrés"
                unit="%"
                type="number"
                inputMode="numeric"
                placeholder="pl. 30"
                value={form.marginPercent}
                onChange={(e) => handleChange("marginPercent", e.target.value)}
                error={errors.marginPercent}
              />
            </SectionCard>

            {/* Action buttons */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleCalculate}
                className="flex-1 px-6 py-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-lg transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30"
              >
                Számítás
              </button>
              <button
                onClick={handleReset}
                className="flex-1 px-6 py-4 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 font-bold text-lg transition-all border-2 border-zinc-700/60 hover:border-zinc-500"
              >
                Törlés
              </button>
            </div>

            {/* Results section */}
            {results && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <BarChart3 className="w-4 h-4 text-amber-500" />
                  <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Eredmények</h2>
                </div>
                <ResultsPanel results={results} />
              </motion.div>
            )}

          </div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 pt-6 border-t border-zinc-800/60 text-center text-xs text-zinc-600"
          >
            <p>Gyártási Árkalkulátor v5.2</p>
          </motion.footer>
        </div>
      </div>
    </div>
  );
}
