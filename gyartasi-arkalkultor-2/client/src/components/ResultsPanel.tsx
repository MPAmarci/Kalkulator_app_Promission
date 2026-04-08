/**
 * ResultsPanel – Displays all calculation outputs
 * Design: Industrial Precision (Bauhaus-inspired)
 * - Monospace font for all numeric values
 * - Amber accent for key totals
 * - Tactile card surface
 */

import { type CalculatorResults, formatFt, formatNumber } from "@/lib/calculator";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Layers, Scissors, Package, Wrench } from "lucide-react";

interface Props {
  results: CalculatorResults | null;
}

interface ResultRow {
  label: string;
  value: string;
  highlight?: boolean;
  icon?: React.ReactNode;
}

export default function ResultsPanel({ results }: Props) {
  if (!results) {
    return (
      <div className="rounded-xl border border-zinc-700/50 bg-zinc-900/40 p-6 text-center">
        <div className="flex flex-col items-center gap-3 text-zinc-500">
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-zinc-700 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-sm">Add meg az adatokat a kalkulációhoz</p>
        </div>
      </div>
    );
  }

  const rows: ResultRow[] = [
    {
      label: "m² / db",
      value: formatNumber(results.m2PerPiece, 6) + " m²",
      icon: <Package className="w-3.5 h-3.5" />,
    },
    {
      label: "Összes m² (nettó)",
      value: formatNumber(results.totalM2Net, 4) + " m²",
      icon: <Layers className="w-3.5 h-3.5" />,
    },
    {
      label: "Összes m² (veszteséggel +10%)",
      value: formatNumber(results.totalM2WithWaste, 4) + " m²",
      icon: <Layers className="w-3.5 h-3.5" />,
    },
    {
      label: "Anyagköltség / db",
      value: formatFt(results.materialCostPerPiece),
    },
    {
      label: "Nyomtatási költség / db",
      value: formatFt(results.printingCostPerPiece),
    },
    {
      label: "Vágási FM összesen",
      value: formatNumber(results.cuttingFmTotal, 2) + " fm",
      icon: <Scissors className="w-3.5 h-3.5" />,
    },
    {
      label: "Vágási költség / db",
      value: formatFt(results.cuttingCostPerPiece),
    },
    {
      label: "Összes vágási költség",
      value: formatFt(results.cuttingCostTotal),
    },
    {
      label: "Montírozási költség / db",
      value: formatFt(results.mountingCostPerPiece),
      icon: <Wrench className="w-3.5 h-3.5" />,
    },
    {
      label: "Összes montírozási költség",
      value: formatFt(results.mountingCostTotal),
      icon: <Wrench className="w-3.5 h-3.5" />,
    },
    {
      label: "Gyártási költség / db",
      value: formatFt(results.productionCostPerPiece),
      highlight: false,
    },
    {
      label: "Teljes gyártási költség",
      value: formatFt(results.productionCostTotal),
      highlight: false,
    },
    {
      label: "Eladási ár / db",
      value: formatFt(results.sellingPricePerPiece),
      highlight: true,
    },
    {
      label: "Teljes projekt ár",
      value: formatFt(results.projectTotalPrice),
      highlight: true,
    },
  ];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="results"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="rounded-xl border border-zinc-700/50 bg-zinc-900/60 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800/70 border-b border-zinc-700/50">
          <TrendingUp className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-semibold text-zinc-200 tracking-wide uppercase">Kalkuláció eredménye</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-zinc-700/30">
          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className={`flex items-center justify-between px-4 py-3 ${
                row.highlight ? "bg-amber-500/8" : ""
              }`}
            >
              <div className="flex items-center gap-1.5">
                {row.icon && (
                  <span className="text-zinc-500">{row.icon}</span>
                )}
                <span className={`text-sm ${row.highlight ? "text-amber-200 font-medium" : "text-zinc-400"}`}>
                  {row.label}
                </span>
              </div>
              <span
                className={`font-mono text-sm font-semibold tabular-nums ${
                  row.highlight ? "text-amber-400 text-base" : "text-zinc-100"
                }`}
              >
                {row.value}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Big total footer */}
        <div className="px-4 py-4 bg-amber-500/10 border-t border-amber-500/20">
          <div className="flex items-center justify-between">
            <span className="text-xs text-amber-300/70 uppercase tracking-widest font-semibold">Projekt összesen</span>
            <span className="font-mono text-xl font-bold text-amber-400 tabular-nums">
              {formatFt(results.projectTotalPrice)}
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
