/**
 * CuttingToggle – Toggle for irregular shape cutting option
 * Design: Industrial Precision (Bauhaus-inspired)
 * - Amber accent on active state
 * - Smooth transition animation
 */

interface Props {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export default function CuttingToggle({ checked, onChange }: Props) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">
        Szabálytalan forma vágás
      </label>
      <button
        onClick={() => onChange(!checked)}
        className={`
          relative inline-flex h-7 w-12 items-center rounded-full
          transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50
          ${checked ? "bg-amber-500 shadow-lg shadow-amber-500/20" : "bg-zinc-700/60 hover:bg-zinc-700"}
        `}
      >
        <span
          className={`
            inline-block h-5 w-5 transform rounded-full bg-white shadow-md
            transition-transform duration-200
            ${checked ? "translate-x-6" : "translate-x-1"}
          `}
        />
      </button>
      <p className="text-xs text-zinc-600">
        {checked ? "Bekapcsolva: 1.2× szorzó" : "Kikapcsolva: normál vágási költség"}
      </p>
    </div>
  );
}
