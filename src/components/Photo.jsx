// Each photo has a full size (name.webp) and a small size (name-sm.webp).
export function Photo({ src, alt, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', eager = false }) {
  return (
    <img src={`${src}.webp`} srcSet={`${src}-sm.webp 720w, ${src}.webp 1400w`} sizes={sizes} alt={alt}
      loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} />
  );
}
