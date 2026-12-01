import { Bow } from "./Bow";

// Stand-in for the salon's circular logo until /public/images/logo.png arrives.
// Set USE_LOGO_IMAGE to true once the real file is in place.
const USE_LOGO_IMAGE = false;
const BASE = "/pinkhouse";

export function Badge({ className = "", size = 160 }: { className?: string; size?: number }) {
  if (USE_LOGO_IMAGE) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`${BASE}/images/logo.png`} alt="Pink House Nail Spa logo" width={size} height={size} className={`rounded-full ${className}`} />;
  }
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }} role="img" aria-label="Pink House Nail Spa">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="100" cy="100" r="98" fill="#FDE4EC" />
        <circle cx="100" cy="100" r="86" fill="none" stroke="#EC4E8A" strokeWidth="2.2" strokeDasharray="0.1 7" strokeLinecap="round" />
        <circle cx="100" cy="100" r="78" fill="none" stroke="#F7A8C4" strokeWidth="1" />
        {/* polish bottle */}
        <g transform="translate(91 140)">
          <rect x="4" y="0" width="10" height="9" rx="1.5" fill="#B8326A" />
          <rect x="0" y="9" width="18" height="16" rx="5" fill="#EC4E8A" />
          <rect x="3" y="12" width="3" height="9" rx="1.5" fill="#fff" opacity=".55" />
        </g>
      </svg>
      <Bow className="absolute left-1/2 top-[13%] h-[13%] w-[26%] -translate-x-1/2 text-pink-500" />
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-[6%] font-serif text-pink-700">
        <span className="leading-none tracking-[0.18em]" style={{ fontSize: size * 0.13 }}>PINK HOUSE</span>
        <span className="mt-[4%] leading-none tracking-[0.32em]" style={{ fontSize: size * 0.07 }}>NAIL SPA</span>
      </div>
    </div>
  );
}
