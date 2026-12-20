"use client";

export function CommandTrigger({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("vsad:open-command"))}
      className={className}
    >
      Quick nav
      <kbd className="rounded border border-white/10 bg-black/60 px-1.5 py-0.5 font-mono text-[9px] text-[#8f8c85]">
        ⌘K
      </kbd>
    </button>
  );
}
