import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FileText, Map, Terminal, UserCheck, DollarSign, Sparkles } from 'lucide-react';
import { NeonLogo } from './NeonLogo';

interface OrbitNode {
  id: string;
  label: string;
  metric: string;
  icon: React.ElementType;
  angleOffset: number;
  ringRadius: number;
  yOffset: number;
  color: string;
}

const ORBIT_NODES: OrbitNode[] = [
  { id: 'resume', label: 'ATS Scorer', metric: '94/100', icon: FileText, angleOffset: 0, ringRadius: 175, yOffset: -42, color: '#2563EB' },
  { id: 'roadmaps', label: 'Roadmaps', metric: '4 Weeks', icon: Map, angleOffset: 1.25, ringRadius: 185, yOffset: 38, color: '#0284C7' },
  { id: 'coding', label: 'Code IDE', metric: 'O(N) Audit', icon: Terminal, angleOffset: 2.5, ringRadius: 170, yOffset: -24, color: '#4F46E5' },
  { id: 'interviews', label: 'Voice Mock', metric: 'Live AI', icon: UserCheck, angleOffset: 3.75, ringRadius: 185, yOffset: 46, color: '#1D4ED8' },
  { id: 'salary', label: 'Offer Lab', metric: 'P90 Comp', icon: DollarSign, angleOffset: 5.0, ringRadius: 172, yOffset: -36, color: '#0EA5E9' },
];

interface VertexPrism3DProps {
  onSelectNode?: (id: string) => void;
}

export const VertexPrism3D: React.FC<VertexPrism3DProps> = ({ onSelectNode }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const state = useRef({
    rotX: -16,
    rotY: 24,
    velX: 0,
    velY: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.12 : 0.42,
    orbitAngle: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    moved: false,
  });

  const updateScene = useCallback(() => {
    const s = state.current;
    if (cubeRef.current) {
      cubeRef.current.style.transform = `rotateX(${s.rotX}deg) rotateY(${s.rotY}deg)`;
    }

    const stageWidth = stageRef.current?.clientWidth ?? 520;
    const orbitScale = Math.min(1, Math.max(0.45, (stageWidth - 170) / 350));
    const yawRad = (s.rotY * Math.PI) / 180;
    const pitchRad = (s.rotX * Math.PI) / 180;

    ORBIT_NODES.forEach((node, idx) => {
      const el = nodeRefs.current[idx];
      if (!el) return;

      const radius = node.ringRadius * orbitScale;
      const theta = s.orbitAngle + node.angleOffset + yawRad * 0.65;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      const y = (node.yOffset + Math.sin(theta * 1.5) * 14) * orbitScale + pitchRad * 18;

      const depthNorm = (z + radius) / (radius * 2);
      const scale = 0.78 + depthNorm * 0.34;
      const opacity = 0.55 + depthNorm * 0.45;
      const zIndex = Math.round(depthNorm * 40) + 10;

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(2);
      el.style.zIndex = String(zIndex);
    });
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;
    let lastFrameTime: number | null = null;

    const stop = () => {
      if (rafId === null) return;
      cancelAnimationFrame(rafId);
      rafId = null;
      lastFrameTime = null;
    };

    const animate = (time: number) => {
      rafId = null;
      if (document.hidden) return;

      const frameScale = lastFrameTime === null ? 1 : Math.min(2, (time - lastFrameTime) / (1000 / 60));
      lastFrameTime = time;
      const s = state.current;
      const spinSpeed = prefersReducedMotion ? 0.12 : 0.42;
      if (!s.dragging) {
        const damping = Math.pow(0.94, frameScale);
        s.rotX += s.velX * frameScale;
        s.rotY += s.velY * frameScale;
        s.velX *= damping;
        s.velY = s.velY * damping + spinSpeed * (1 - damping);
        s.rotX += (-16 - s.rotX) * (1 - Math.pow(0.98, frameScale));
      }

      s.orbitAngle += (s.dragging ? 0.002 : prefersReducedMotion ? 0 : 0.0065) * frameScale;
      updateScene();
      rafId = requestAnimationFrame(animate);
    };

    const start = () => {
      updateScene();
      if (!document.hidden && rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleMotionChange = () => setPrefersReducedMotion(motionPreference.matches);
    const handleVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    motionPreference.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stop();
      motionPreference.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion, updateScene]);

  const handlePointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    state.current.dragging = true;
    state.current.moved = false;
    state.current.lastX = e.clientX;
    state.current.lastY = e.clientY;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) s.moved = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;

    s.rotY += dx * 0.45;
    s.rotX = Math.max(-55, Math.min(35, s.rotX - dy * 0.35));
    s.velY = dx * 0.35;
    s.velX = -dy * 0.25;
    updateScene();
  };

  const handlePointerUp = () => {
    state.current.dragging = false;
    setIsDragging(false);
  };

  const faceBase =
    'absolute inset-0 rounded-3xl border border-[#93C5FD]/60 bg-gradient-to-br from-white/85 via-[#EFF6FF]/65 to-[#DBEAFE]/55 backdrop-blur-md shadow-[inset_0_0_28px_rgba(37,99,235,0.14)] flex items-center justify-center';

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full h-[min(360px,92vw)] sm:h-[400px] lg:h-[470px] flex items-center justify-center select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{ perspective: '1200px' }}
    >
      {/* Ambient Royal Blue Core Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-[#3B82F6]/20 blur-3xl pointer-events-none" />

      {/* Tilted Orbital Ring Guide */}
      <div
        className="absolute w-[350px] h-[350px] rounded-full border border-dashed border-[#93C5FD]/60 pointer-events-none"
        style={{ width: 'min(350px, 88vw)', height: 'min(350px, 88vw)', transform: 'rotateX(72deg) rotateZ(-12deg)' }}
      />
      <div
        className="absolute w-[280px] h-[280px] rounded-full border border-[#DBEAFE] pointer-events-none"
        style={{ width: 'min(280px, 70vw)', height: 'min(280px, 70vw)', transform: 'rotateX(72deg) rotateZ(18deg)' }}
      />

      {/* 3D Translucent Glass Cube Core */}
      <div
        className="relative z-20 w-36 h-36 pointer-events-none"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          ref={cubeRef}
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Floating inner VertexPath Logo */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'translateZ(0px)' }}
          >
            <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#BFDBFE] shadow-[0_12px_32px_rgba(37,99,235,0.28)] flex items-center justify-center">
              <NeonLogo size={38} />
            </div>
          </div>

          {/* 6 Glass Faces (half-size = 72px) */}
          <div className={faceBase} style={{ transform: 'translateZ(72px)' }} />
          <div className={faceBase} style={{ transform: 'rotateY(180deg) translateZ(72px)' }} />
          <div className={faceBase} style={{ transform: 'rotateY(90deg) translateZ(72px)' }} />
          <div className={faceBase} style={{ transform: 'rotateY(-90deg) translateZ(72px)' }} />
          <div className={faceBase} style={{ transform: 'rotateX(90deg) translateZ(72px)' }} />
          <div className={faceBase} style={{ transform: 'rotateX(-90deg) translateZ(72px)' }} />
        </div>
      </div>

      {/* Interactive 3D Orbiting Satellite Cards */}
      {ORBIT_NODES.map((node, idx) => {
        const Icon = node.icon;
        return (
          <button
            key={node.id}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!state.current.moved && onSelectNode) {
                onSelectNode(node.id);
              }
            }}
            className="absolute flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 border border-[#DBEAFE] shadow-[0_12px_28px_-6px_rgba(37,99,235,0.22)] hover:border-[#2563EB] hover:shadow-[0_16px_32px_-6px_rgba(37,99,235,0.35)] transition-colors cursor-pointer backdrop-blur-md"
            style={{ willChange: 'transform, opacity' }}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
              style={{ backgroundColor: node.color }}
            >
              <Icon className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-[11px] font-bold text-[#0F172A] leading-tight whitespace-nowrap">
                {node.label}
              </div>
              <div className="text-[10px] font-mono font-semibold text-[#2563EB] leading-tight">
                {node.metric}
              </div>
            </div>
          </button>
        );
      })}

      {/* Bottom Interactive Status Pill */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DBEAFE] shadow-sm text-[11px] font-semibold text-[#1D4ED8] pointer-events-none">
        <Sparkles className="w-3 h-3" aria-hidden="true" />
        <span>Grab &amp; spin</span>
      </div>
    </div>
  );
};
