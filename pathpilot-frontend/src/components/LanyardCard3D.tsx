import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, ShieldCheck, Cpu } from 'lucide-react';
import { NeonLogo } from './NeonLogo';

interface LanyardCard3DProps {
  name?: string;
  role?: string;
  badgeText?: string;
}

export const LanyardCard3D: React.FC<LanyardCard3DProps> = ({
  name = 'Kaustubh Jadhav',
  role = 'Full Stack Developer',
  badgeText = 'CAREER OS // v2.4',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const strapPathRef = useRef<SVGPathElement>(null);
  const strapTextPathRef = useRef<SVGPathElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Physics state stored in ref for 60fps rAF loop without React re-renders
  const physics = useRef({
    x: 0,
    y: 0,
    vx: 14, // Initial gentle swing impulse on mount
    vy: 0,
    rotZ: -6,
    vRotZ: 0,
    rotX: 4,
    rotY: -8,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
  });

  useEffect(() => {
    let rafId: number;
    const stiffness = 0.085;
    const damping = 0.9;

    const tick = () => {
      const p = physics.current;

      if (!p.dragging) {
        // Spring back to resting origin (0, 0)
        const ax = -stiffness * p.x;
        const ay = -stiffness * p.y;
        p.vx = (p.vx + ax) * damping;
        p.vy = (p.vy + ay) * damping;
        p.x += p.vx;
        p.y += p.vy;

        // Pendulum tilt coupled to horizontal velocity & position
        const targetRotZ = Math.max(-28, Math.min(28, -p.x * 0.11 - p.vx * 0.35));
        p.vRotZ = (p.vRotZ + (targetRotZ - p.rotZ) * 0.14) * 0.85;
        p.rotZ += p.vRotZ;

        // Subtle 3D perspective tilt from velocity
        const targetRotY = Math.max(-24, Math.min(24, p.x * 0.08 + p.vx * 0.45));
        const targetRotX = Math.max(-20, Math.min(20, -p.y * 0.07 - p.vy * 0.35));
        p.rotY += (targetRotY - p.rotY) * 0.12;
        p.rotX += (targetRotX - p.rotX) * 0.12;
      }

      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) perspective(1000px) rotateX(${p.rotX}deg) rotateY(${p.rotY}deg) rotateZ(${p.rotZ}deg)`;
      }

      // Dynamic holographic glare
      if (glareRef.current) {
        const gx = 50 + p.rotY * 1.8;
        const gy = 30 - p.rotX * 1.8;
        glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.55) 0%, rgba(96,165,250,0.22) 28%, transparent 65%)`;
      }

      // Update SVG lanyard strap curve from top anchor (200, 0) to card clip (200 + x, 130 + y)
      const endX = 200 + p.x;
      const endY = 128 + p.y;
      const ctrlX = 200 + p.x * 0.42;
      const ctrlY = Math.max(40, endY * 0.52);
      const d = `M 200 -10 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;

      if (strapPathRef.current) {
        strapPathRef.current.setAttribute('d', d);
      }
      if (strapTextPathRef.current) {
        strapTextPathRef.current.setAttribute('d', d);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const p = physics.current;
    p.dragging = true;
    p.dragStartX = e.clientX - p.x;
    p.dragStartY = e.clientY - p.y;
    p.lastPointerX = e.clientX;
    p.lastPointerY = e.clientY;
    setIsDragging(true);
    setHasInteracted(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const p = physics.current;
    if (!p.dragging) return;

    const dx = e.clientX - p.lastPointerX;
    const dy = e.clientY - p.lastPointerY;
    p.lastPointerX = e.clientX;
    p.lastPointerY = e.clientY;

    // Clamp drag range so card stays within comfortable viewport bounds
    const rawX = e.clientX - p.dragStartX;
    const rawY = e.clientY - p.dragStartY;
    p.x = Math.max(-220, Math.min(220, rawX));
    p.y = Math.max(-70, Math.min(180, rawY));

    p.vx = dx * 0.85;
    p.vy = dy * 0.85;
    p.rotZ = Math.max(-30, Math.min(30, -p.x * 0.1 - dx * 0.6));
    p.rotY = Math.max(-28, Math.min(28, dx * 1.4 + p.x * 0.06));
    p.rotX = Math.max(-24, Math.min(24, -dy * 1.2 - p.y * 0.05));
  };

  const handlePointerUp = () => {
    physics.current.dragging = false;
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[400px] h-[490px] mx-auto select-none flex items-start justify-center pointer-events-none"
    >
      {/* Dynamic SVG Lanyard Strap */}
      <svg
        viewBox="0 0 400 500"
        className="absolute inset-0 w-full h-full overflow-visible pointer-events-none z-10"
      >
        <defs>
          <linearGradient id="vpStrapGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <path id="vpStrapTextCurve" ref={strapTextPathRef} d="M 200 -10 Q 200 60 200 128" />
        </defs>

        {/* Strap drop shadow */}
        <path
          ref={strapPathRef}
          d="M 200 -10 Q 200 60 200 128"
          fill="none"
          stroke="url(#vpStrapGrad)"
          strokeWidth="28"
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 8px 14px rgba(37, 99, 235, 0.28))' }}
        />

        {/* Woven text along strap */}
        <text
          fill="rgba(255,255,255,0.85)"
          fontSize="9"
          fontWeight="700"
          letterSpacing="3"
          dy="3"
        >
          <textPath href="#vpStrapTextCurve" startOffset="18%">
            VERTEXPATH • 2026
          </textPath>
        </text>
      </svg>

      {/* Grabbable 3D ID Card */}
      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative z-20 mt-[114px] w-[268px] rounded-[22px] pointer-events-auto touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {/* Metal Carabiner Clip */}
        <div className="mx-auto -mt-5 mb-1.5 w-10 h-7 rounded-t-xl rounded-b-md bg-gradient-to-b from-[#E2E8F0] via-[#94A3B8] to-[#475569] border border-[#CBD5E1] shadow-md flex items-center justify-center">
          <div className="w-5 h-2.5 rounded-full bg-[#0F172A]/80" />
        </div>

        {/* Card Body */}
        <div className="relative rounded-[22px] overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1E3A8A] border border-white/20 shadow-[0_28px_60px_-12px_rgba(37,99,235,0.45),0_12px_24px_-8px_rgba(15,23,42,0.45)] p-5 text-white">
          {/* Holographic Glare Overlay */}
          <div
            ref={glareRef}
            className="absolute inset-0 pointer-events-none mix-blend-screen transition-opacity duration-150"
          />

          {/* Top Slot Punch + Brand */}
          <div className="relative z-10 flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <NeonLogo size={24} />
              <span className="text-[11px] font-bold tracking-wider uppercase text-blue-200">
                VertexPath
              </span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200">
              2026
            </span>
          </div>

          {/* 3D Avatar / Visual Panel */}
          <div className="relative z-10 rounded-2xl overflow-hidden bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#0F172A] p-4 mb-4 border border-white/15 shadow-inner">
            <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-cyan-400/25 blur-xl" />
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-[10px] font-semibold text-emerald-200">
                  <ShieldCheck className="w-3 h-3" />
                  VERIFIED
                </span>
                <p className="text-[10px] font-mono text-blue-200/80 mt-1">{badgeText}</p>
              </div>
            </div>
          </div>

          {/* Identity Info */}
          <div className="relative z-10 space-y-1 mb-4">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-500/25 border border-blue-400/30 text-[10px] font-semibold text-blue-200">
              <Sparkles className="w-2.5 h-2.5" />
              <span>AI CAREER PASSPORT</span>
            </div>
            <h3 className="text-xl font-extrabold tracking-tight text-white pt-1 truncate">
              {name}
            </h3>
            <p className="text-xs font-medium text-blue-200/90 truncate">{role}</p>
          </div>

          {/* Bottom Barcode & Drag Hint */}
          <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between">
            <div className="flex items-center gap-0.5 opacity-70">
              {[3, 1, 2, 4, 1, 2, 3, 1, 2, 1, 3, 2].map((w, i) => (
                <span
                  key={i}
                  className="h-4 bg-white rounded-[1px]"
                  style={{ width: `${w}px` }}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono text-blue-200/90">
              {hasInteracted ? 'VP-8842-OS' : 'GRAB & DRAG ✦'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
