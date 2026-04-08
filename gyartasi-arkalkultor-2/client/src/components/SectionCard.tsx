/**
 * SectionCard – Wraps a block of related inputs
 * Design: Industrial Precision (Bauhaus-inspired)
 * - Thick left-border accent line
 * - Numbered badge on section header
 */

import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  number: number;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  delay?: number;
}

export default function SectionCard({ number, title, icon, children, delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.35, ease: "easeOut" }}
      className="
        relative rounded-xl border border-zinc-700/50
        bg-zinc-900/60 overflow-hidden
        border-l-4 border-l-amber-500
      "
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 bg-zinc-800/60 border-b border-zinc-700/40">
        <span className="
          w-7 h-7 rounded-full bg-amber-500 text-zinc-950
          flex items-center justify-center text-sm font-bold shrink-0
        ">
          {number}
        </span>
        {icon && <span className="text-amber-500/70 flex-shrink-0">{icon}</span>}
        <h2 className="text-base font-semibold text-zinc-100 uppercase tracking-wider">{title}</h2>
      </div>

      {/* Content */}
      <div className="px-5 py-5 space-y-4">
        {children}
      </div>
    </motion.div>
  );
}
