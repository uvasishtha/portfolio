type BrandMarkProps = { className?: string };

export function BrandMark({ className = '' }: BrandMarkProps) {
  return <span className={`urvi-brand-mark ${className}`} aria-hidden="true"><b>uv</b><i>.</i></span>;
}
