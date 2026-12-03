import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { NeonLogo } from './NeonLogo';

interface LandingIntroProps {
  userName?: string;
  onComplete: () => void;
}

export const LandingIntro: React.FC<LandingIntroProps> = ({ userName, onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const greetingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const displayName = userName?.trim() ? userName.trim().split(/\s+/)[0] : 'Explorer';

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });
      tlRef.current = tl;

      // Initial 3D perspective setup
      gsap.set(logoRef.current, { opacity: 0, y: 24, rotateX: -25, scale: 0.9 });
      gsap.set(greetingRef.current, {
        opacity: 0,
        y: 44,
        rotateX: -32,
        transformPerspective: 1000,
        transformOrigin: '50% 100%',
      });
      gsap.set(subtitleRef.current, { opacity: 0, y: 18 });
      gsap.set(barRef.current, { scaleX: 0, transformOrigin: 'left center' });

      tl.to(logoRef.current, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        duration: 0.55,
        ease: 'power3.out',
      })
        .to(
          greetingRef.current,
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.7,
            ease: 'power4.out',
          },
          '-=0.3'
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power2.inOut',
          },
          '-=0.25'
        )
        // Smoothly scroll/curtain upward to reveal the website
        .to(overlayRef.current, {
          yPercent: -105,
          borderBottomLeftRadius: '48px',
          borderBottomRightRadius: '48px',
          duration: 0.95,
          ease: 'power4.inOut',
        });
    }, overlayRef);

    return () => {
      ctx.revert();
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (tlRef.current) {
      tlRef.current.kill();
    }
    gsap.to(overlayRef.current, {
      yPercent: -105,
      duration: 0.55,
      ease: 'power3.inOut',
      onComplete,
    });
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#EFF6FF] shadow-[0_24px_80px_rgba(37,99,235,0.18)] select-none overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle 3D Blue Ambient Glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#3B82F6]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-[#2563EB]/12 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
        <div ref={logoRef} className="mb-6">
          <NeonLogo size={54} />
        </div>

        <h1
          ref={greetingRef}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.08]"
        >
          Hello,{' '}
          <span className="bg-gradient-to-r from-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
            {displayName}
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="mt-4 text-sm sm:text-base font-medium text-[#64748B]"
        >
          Preparing your VertexPath Career Operating System
        </p>

        <div className="mt-7 w-48 h-1 rounded-full bg-[#E2E8F0] overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-8 right-8 text-xs font-semibold text-[#64748B] hover:text-[#2563EB] transition-colors cursor-pointer px-3 py-1.5 rounded-lg hover:bg-[#EFF6FF]"
      >
        Skip →
      </button>
    </div>
  );
};
