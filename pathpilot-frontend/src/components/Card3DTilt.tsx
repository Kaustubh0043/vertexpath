import React from 'react';

interface Card3DTiltProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
}

export const Card3DTilt: React.FC<Card3DTiltProps> = ({
  children,
  className = '',
  onClick,
  maxTilt = 5,
}) => {
  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const tiltX = (0.5 - y) * maxTilt;
    const tiltY = (x - 0.5) * maxTilt;

    card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-2px)`;
    card.style.setProperty('--tilt-x', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--tilt-y', `${(y * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.transform = '';
  };

  return (
    <div
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`vp-tilt-card relative overflow-hidden transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08),0_4px_10px_-4px_rgba(37,99,235,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_18px_40px_-12px_rgba(37,99,235,0.18),0_6px_16px_-4px_rgba(15,23,42,0.08)] ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
