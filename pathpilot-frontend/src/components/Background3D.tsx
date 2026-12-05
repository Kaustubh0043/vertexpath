interface Background3DProps {
  variant?: 'landing' | 'app';
}

export function Background3D({ variant = 'app' }: Background3DProps) {
  return <div aria-hidden="true" className={`paper-background paper-background--${variant}`} />;
}
