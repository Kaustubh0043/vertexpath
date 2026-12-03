import React from 'react';

interface Background3DProps {
  variant?: 'landing' | 'app';
}

export const Background3D: React.FC<Background3DProps> = ({ variant = 'app' }) => {
  const isLanding = variant === 'landing';

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
      {/* Base cool alabaster-to-ice-blue gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF]/65 to-[#E0EAFF]/70" />

      {/* Subtle architectural 3D perspective grid */}
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(37, 99, 235, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 25%, transparent 100%)',
        }}
      />

      {/* Sculpted 3D Layered Architectural Ribbon Folds (xpaper-inspired in White & Ice Blue) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className={`vp-background-folds absolute inset-0 w-full h-full transition-opacity duration-700 ${
          isLanding ? 'opacity-75' : 'opacity-45'
        }`}
      >
        <defs>
          <linearGradient id="fold1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#DBEAFE" />
          </linearGradient>
          <linearGradient id="fold2" x1="15%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#E0ECFF" />
            <stop offset="100%" stopColor="#BFDBFE" />
          </linearGradient>
          <linearGradient id="fold3" x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="60%" stopColor="#DBEAFE" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.65" />
          </linearGradient>
          <filter id="foldShadow" x="-15%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="-14" dy="18" stdDeviation="22" floodColor="#1E3A8A" floodOpacity="0.11" />
          </filter>
          <filter id="foldShadowDeep" x="-15%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="-18" dy="24" stdDeviation="28" floodColor="#1D4ED8" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Layer 1 (Back-most sculpted wave) */}
        <path
          d="M 620 -60 C 660 220, 820 420, 1140 530 C 1300 585, 1410 640, 1500 720 L 1500 -60 Z"
          fill="url(#fold3)"
          filter="url(#foldShadowDeep)"
        />
        {/* Layer 2 */}
        <path
          d="M 710 -60 C 745 205, 900 390, 1190 485 C 1340 535, 1430 590, 1500 660 L 1500 -60 Z"
          fill="url(#fold2)"
          filter="url(#foldShadow)"
        />
        {/* Layer 3 */}
        <path
          d="M 810 -60 C 835 190, 980 355, 1245 440 C 1370 480, 1445 535, 1500 590 L 1500 -60 Z"
          fill="url(#fold1)"
          filter="url(#foldShadow)"
        />
        {/* Layer 4 */}
        <path
          d="M 915 -60 C 935 170, 1065 320, 1305 395 C 1400 425, 1460 470, 1500 520 L 1500 -60 Z"
          fill="url(#fold2)"
          filter="url(#foldShadow)"
        />
        {/* Layer 5 (Front crisp highlight ribbon) */}
        <path
          d="M 1030 -60 C 1050 145, 1165 275, 1375 340 C 1440 360, 1475 395, 1500 430 L 1500 -60 Z"
          fill="url(#fold1)"
          filter="url(#foldShadow)"
        />

        {/* Lower-left subtle balancing 3D fold */}
        <path
          d="M -60 660 C 120 690, 260 760, 380 940 L -60 940 Z"
          fill="url(#fold2)"
          opacity="0.6"
          filter="url(#foldShadow)"
        />
      </svg>

      {/* Soft ambient Royal Blue 3D depth orbs */}
      <div className="vp-background-orb absolute -top-40 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#3B82F6]/12 blur-3xl" />
      <div className="vp-background-orb vp-background-orb-delayed absolute bottom-[-15%] left-[-8%] w-[460px] h-[460px] rounded-full bg-[#60A5FA]/12 blur-3xl" />
    </div>
  );
};
