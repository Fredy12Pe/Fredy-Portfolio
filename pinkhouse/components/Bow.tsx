// An original little bow, used sparingly as a divider and accent.
export function Bow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 36" className={className} aria-hidden="true">
      <path d="M32 18C25 8 12 4 7 8s-2 18 6 19c6 .8 13-4 19-9Z" fill="currentColor" opacity=".9" />
      <path d="M32 18c7-10 20-14 25-10s2 18-6 19c-6 .8-13-4-19-9Z" fill="currentColor" opacity=".9" />
      <path d="M29 21 22 34l5-1 3 3 3-13M35 21l7 13-5-1-3 3-3-13" fill="currentColor" opacity=".75" />
      <ellipse cx="32" cy="18" rx="5" ry="5.5" fill="currentColor" />
      <path d="M12 11c3-2 9 0 14 5M52 11c-3-2-9 0-14 5" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function BowDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2 text-pink-300" aria-hidden="true">
      <span className="h-px w-16 bg-current" />
      <Bow className="h-5 w-9 text-pink-500" />
      <span className="h-px w-16 bg-current" />
    </div>
  );
}
