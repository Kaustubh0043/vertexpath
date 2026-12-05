type BrandProps = { size?: number; showText?: boolean; className?: string };

export function Brand({ size = 32, showText = false, className = '' }: BrandProps) {
  return <span className={'brand-lockup ' + className}>
    <img src="/favicon.svg" width={size} height={size} alt={showText ? '' : 'VertexPath'} />
    {showText && <span>VertexPath</span>}
  </span>;
}
