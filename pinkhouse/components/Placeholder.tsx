// Soft pink block that stands in for a photo until the real file is added.
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-pink-100 text-pink-700 ${className}`}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(#F7A8C4_1.2px,transparent_1.2px)] [background-size:16px_16px]" />
      <span className="relative rounded-full bg-cream/90 px-3 py-1 mono">{label}</span>
    </div>
  );
}

export function TbdBadge({ children = "TBD" }: { children?: React.ReactNode }) {
  return (
    <span className="mono inline-flex items-center rounded-full border border-dashed border-pink-700 px-3 py-1 text-pink-700">
      {children}
    </span>
  );
}

// A real photo when `src` is set, a labeled placeholder when it isn't.
export function Photo({ src, alt, label, className = "", eager = false }: { src?: string; alt: string; label: string; className?: string; eager?: boolean }) {
  if (!src) return <Placeholder label={label} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/pinkhouse${src}`} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={`object-cover ${className}`} />
  );
}
