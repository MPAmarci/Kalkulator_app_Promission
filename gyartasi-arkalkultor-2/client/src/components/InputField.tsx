/**
 * InputField – Styled numeric input
 * Design: Industrial Precision (Bauhaus-inspired)
 * - Amber focus ring
 * - Monospace font for numeric value
 * - Inline unit badge
 */

import { type InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  unit?: string;
  error?: string;
  hint?: string;
}

export default function InputField({ label, unit, error, hint, id, ...rest }: Props) {
  const fieldId = id ?? label.replace(/\s+/g, "-").toLowerCase();

  return (
    <div className="space-y-2">
      <label htmlFor={fieldId} className="block text-sm font-semibold text-zinc-300 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={fieldId}
          {...rest}
          className={`
            w-full bg-zinc-800/80 border-2 rounded-lg px-4 py-3
            text-base font-mono text-zinc-100 placeholder-zinc-600
            transition-all duration-200 outline-none
            focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/60
            ${unit ? "pr-16" : ""}
            ${error
              ? "border-red-500/60 focus:ring-red-500/40"
              : "border-zinc-700/60 hover:border-zinc-600"
            }
          `}
        />
        {unit && (
          <span className="absolute right-4 text-sm font-mono text-zinc-500 select-none pointer-events-none">
            {unit}
          </span>
        )}
      </div>
      {error && (
        <p className="text-sm text-red-400 font-medium">{error}</p>
      )}
      {hint && !error && (
        <p className="text-sm text-zinc-500">{hint}</p>
      )}
    </div>
  );
}
