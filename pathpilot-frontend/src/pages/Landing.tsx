import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { LegalModal } from '../components/LegalModal';
import { VertexPrism3D } from '../components/VertexPrism3D';
import { Card3DTilt } from '../components/Card3DTilt';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowRight, 
  FileText, 
  Map, 
  Cpu, 
  UserCheck, 
  Terminal, 
  Zap, 
  FileCheck, 
  Mail, 
  DollarSign, 
  Compass, 
  Award, 
  CheckCircle2, 
  ChevronDown, 
  Sparkles, 
  X, 
  Check,
  Menu
} from 'lucide-react';
import logoImg from '../assets/logo.png';
import { NeonLogo } from '../components/NeonLogo';
import { Background3D } from '../components/Background3D';

gsap.registerPlugin(ScrollTrigger);

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const landingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = prefersReducedMotion
      ? null
      : new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
    const tick = (time: number) => {
      lenis?.raf(time * 1000);
    };
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
      const revealDistance = prefersReducedMotion ? 18 : isMobileViewport ? 32 : 64;
      const revealTilt = prefersReducedMotion ? 0 : 10;
      const revealDuration = prefersReducedMotion ? 0.55 : isMobileViewport ? 0.85 : 1.15;
      const revealStagger = prefersReducedMotion ? 0.06 : isMobileViewport ? 0.08 : 0.15;
      const getRevealStart = () =>
        window.matchMedia('(max-width: 767px)').matches ? 'top 105%' : 'top 90%';
      const getRevealTargets = (element: HTMLElement) => {
        const children = Array.from(element.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement
        );
        return children.length > 1 ? children : [element];
      };

      gsap.utils.toArray<HTMLElement>('.scroll-from-left').forEach((el) => {
        const targets = getRevealTargets(el);
        gsap.fromTo(
          targets,
          {
            opacity: 0,
            x: -revealDistance,
            rotateY: revealTilt,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: revealDuration,
            stagger: targets.length > 1 ? revealStagger : 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: getRevealStart,
              end: 'bottom 8%',
              toggleActions: 'restart none restart reverse',
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.scroll-from-right').forEach((el) => {
        const targets = getRevealTargets(el);
        gsap.fromTo(
          targets,
          {
            opacity: 0,
            x: revealDistance,
            rotateY: -revealTilt,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: revealDuration,
            stagger: targets.length > 1 ? revealStagger : 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: getRevealStart,
              end: 'bottom 8%',
              toggleActions: 'restart none restart reverse',
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.card-3d').forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: prefersReducedMotion ? 12 : 36,
            rotateX: prefersReducedMotion ? 0 : -10,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: prefersReducedMotion ? 0.55 : isMobileViewport ? 0.8 : 1.05,
            delay: (i % 3) * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: getRevealStart,
              end: 'bottom 8%',
              toggleActions: 'restart none restart reverse',
            },
          }
        );
      });

      // Word-by-word Tagline Reveal (SKILL.md B11)
      const revealWords = gsap.utils.toArray<HTMLElement>('.tagline-word');
      if (revealWords.length > 0) {
        gsap.fromTo(
          revealWords,
          { opacity: 0.22 },
          {
            opacity: 1,
            duration: prefersReducedMotion ? 0.55 : 1.15,
            stagger: prefersReducedMotion ? 0.05 : 0.13,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.tagline-reveal-section',
              start: 'top 78%',
              end: 'bottom 45%',
              scrub: prefersReducedMotion ? false : 1.1,
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, landingRef);

    return () => {
      ctx.revert();
      if (lenis) {
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
    };
  }, []);

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleBreakpointChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleBreakpointChange);
    };
  }, [isMobileMenuOpen]);

  // Modals
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState<'terms' | 'privacy'>('terms');

  // Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setContactSuccess(false);
    }, 4000);
  };

  const featureSections = [
    {
      category: 'Build Your Path',
      tagline: 'Build the foundation of your developer career.',
      features: [
        {
          title: 'Resume & ATS Optimizer',
          desc: 'Audit your resume against high-bar ATS filters and generate metrics-driven Google XYZ bullet rewrites.',
          icon: FileText,
          link: '/dashboard/resume'
        },
        {
          title: 'Learning Paths & Syllabi',
          desc: 'Generate customized week-by-week curriculum roadmaps with estimated hours and 1-click printable PDF exports.',
          icon: Map,
          link: '/dashboard/roadmaps'
        },
        {
          title: 'Project Architect',
          desc: 'Synthesize production-ready folder layouts, database relational schemas (SQL/NoSQL), and REST endpoint blueprints.',
          icon: Cpu,
          link: '/dashboard/projects'
        }
      ]
    },
    {
      category: 'Practice',
      tagline: 'Build technical confidence through deliberate practice.',
      features: [
        {
          title: 'Live Code Challenge IDE',
          desc: 'In-browser dark Monaco-style editor with automated Time O(N) and Space O(1) complexity audits and optimal refactors.',
          icon: Terminal,
          link: '/dashboard/coding'
        },
        {
          title: 'Mock Voice Interviews',
          desc: 'Practice technical screenings with Web Speech audio reading, live voice dictation, and strict architectural grading.',
          icon: UserCheck,
          link: '/dashboard/interviews'
        },
        {
          title: 'Daily Technical Drills',
          desc: '5-minute scenario drills covering distributed caching, concurrency, and system architecture to boost XP and streaks.',
          icon: Zap,
          link: '/dashboard'
        }
      ]
    },
    {
      category: 'Get Hired',
      tagline: 'Turn your preparation into a real job search.',
      features: [
        {
          title: 'JD Compatibility Match',
          desc: 'Compare your resume against any target job description to highlight missing tech keywords and interview prep topics.',
          icon: FileCheck,
          link: '/dashboard/jd-match'
        },
        {
          title: 'Outreach Copilot',
          desc: 'Instantly generate 3 targeted cold DMs for Recruiters, Engineering Managers, and Founders to maximize response rates.',
          icon: Mail,
          link: '/dashboard/outreach'
        },
        {
          title: 'Public Developer Portfolio',
          desc: 'Showcase your verified skill profile, project blueprints, and roadmap certificates at a standalone public URL.',
          icon: Compass,
          link: '/p/developer'
        }
      ]
    },
    {
      category: 'Career & Negotiation',
      tagline: 'Track progress and make informed career decisions.',
      features: [
        {
          title: 'Salary & Negotiation Copilot',
          desc: 'Benchmark 25th, 50th, 75th, and 90th percentile total compensation and generate tailored counter-offer email scripts.',
          icon: DollarSign,
          link: '/dashboard/compensation'
        },
        {
          title: 'Verified Career Badge',
          desc: 'Earn dark-mode certified readiness badges with 1-click Markdown embed code for GitHub READMEs and LinkedIn sharing.',
          icon: Award,
          link: '/dashboard'
        }
      ]
    }
  ];

  const faqs = [
    {
      q: 'What is VertexPath?',
      a: 'VertexPath is a complete Developer Career Operating System that unifies resume optimization, roadmaps, project blueprints, live coding challenges, voice mock interviews, and compensation negotiation into a single focused workspace.'
    },
    {
      q: 'How does the Google XYZ Resume Optimizer work?',
      a: 'It restructures passive bullet points into the format: "Accomplished [X], as measured by [Y], by doing [Z]" to produce metric-driven, impact-focused statements favored by top tech hiring teams.'
    },
    {
      q: 'Are the AI evaluations private and secure?',
      a: 'Yes. Your uploaded resumes, mock interview transcripts, and code submissions are processed securely through dedicated enterprise AI pipelines and stored in your private account database.'
    },
    {
      q: 'Can I share my public portfolio without forcing viewers to log in?',
      a: 'Yes. Public portfolios (/p/:username) are fully open and indexable, allowing recruiters to review your verified skills and project blueprints with 1 click.'
    }
  ];

  const navigationLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#journey' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div id="home" ref={landingRef} className="relative min-h-screen text-[var(--text-primary)] flex flex-col transition-colors duration-200 overflow-x-hidden">
      <Background3D variant="landing" />

      {/* 1. Landing navigation */}
      <header className="sticky top-3 z-40 w-full px-3 sm:px-6 pointer-events-none">
        <div className="landing-header-inner relative max-w-5xl mx-auto px-0 sm:px-5 py-2 md:h-14 md:py-0 pointer-events-auto">
        <div className="relative z-[60] flex h-10 items-center justify-between gap-1 sm:gap-2 md:h-full">
          <div className="landing-brand flex shrink-0 items-center gap-1.5 sm:gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <NeonLogo className="w-7 h-7 sm:w-8 sm:h-8" />
            <span className="landing-brand-wordmark text-[15px] sm:text-base font-bold tracking-tight text-[var(--text-primary)] font-display">VertexPath</span>
            </div>
            <div className="landing-header-actions flex shrink-0 items-center gap-1.5 sm:gap-3">
              {user ? (
                <button
                  onClick={() => navigate('/dashboard')}
                  className="btn-primary landing-auth-button"
                >
                  <span>Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/auth')}
                    className="landing-auth-button landing-sign-in"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => navigate('/auth?mode=signup')}
                    className="btn-primary landing-auth-button landing-sign-up"
                  >
                    <span>Get Started</span>
                  </button>
                </>
              )}
              <button
                type="button"
                className="landing-mobile-menu-toggle relative z-[60] md:hidden"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-section-nav"
                onClick={() => setIsMobileMenuOpen((open) => !open)}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <nav
            aria-label="Page sections"
            className="landing-section-nav hidden items-center gap-5 text-sm font-medium text-[var(--text-secondary)] md:absolute md:left-1/2 md:top-1/2 md:flex md:w-auto md:-translate-x-1/2 md:-translate-y-1/2 md:gap-7"
          >
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href} className="shrink-0 hover:text-[var(--brand-primary)] transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          {isMobileMenuOpen && (
            <nav
              id="mobile-section-nav"
              aria-label="Mobile page sections"
              className="mobile-section-menu fixed inset-0 z-50 flex flex-col items-center justify-center gap-7 md:hidden"
            >
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-section-link text-xl font-semibold transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* 2. Original 3D Interactive Career Constellation Hero */}
      <section className="landing-hero relative w-full max-w-6xl mx-auto px-6 pt-8 pb-10 sm:pt-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 items-center overflow-visible">
        {/* Ambient Blue Glow */}
        <div className="absolute -top-20 left-1/4 w-[480px] h-[360px] rounded-full bg-[#3B82F6]/10 blur-3xl pointer-events-none" />

        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left relative z-10 scroll-from-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DBEAFE] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
            <span className="text-xs font-semibold text-[#1D4ED8] tracking-wide">
              VertexPath Career Operating System
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] text-[#0F172A]">
            Your career,{' '}
            <span className="bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#0284C7] bg-clip-text text-transparent">
              engineered in 3D.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-lg">
            One unified AI workspace for ATS resume audits, tailored 4-week roadmaps, full-stack project blueprints, live code complexity checks, and voice mock interviews.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={() => navigate(user ? '/dashboard' : '/auth?mode=signup')}
              className="btn-primary text-xs sm:text-sm py-3 px-6"
            >
              <span>Launch Career OS</span>
            </button>
            <a
              href="#features"
              className="btn-secondary text-xs sm:text-sm py-3 px-6"
            >
              <span>Explore Modules</span>
            </a>
          </div>

          {/* Compact Trust Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E2E8F0] max-w-md">
            <div>
              <div className="text-lg font-extrabold text-[#0F172A]">94%</div>
              <div className="text-[11px] text-[#64748B]">ATS Parse Accuracy</div>
            </div>
            <div>
              <div className="text-lg font-extrabold text-[#2563EB]">8+</div>
              <div className="text-[11px] text-[#64748B]">AI Career Engines</div>
            </div>
            <div>
              <div className="text-lg font-extrabold text-[#0F172A]">Edge</div>
              <div className="text-[11px] text-[#64748B]">Cloudflare Global</div>
            </div>
          </div>
        </div>

        {/* Right Interactive 3D Glass Prism & Orbiting Career Satellites */}
        <div className="lg:col-span-6 relative z-10 scroll-from-right">
          <VertexPrism3D
            onSelectNode={(id) => {
              const routeMap: Record<string, string> = {
                resume: '/dashboard/resume',
                roadmaps: '/dashboard/roadmaps',
                coding: '/dashboard/coding',
                interviews: '/dashboard/interviews',
                salary: '/dashboard/compensation',
              };
              const target = routeMap[id] || '/dashboard';
              navigate(user ? target : '/auth?mode=signup');
            }}
          />
        </div>
      </section>

      
      {/* 2.5 Mandatory Word-by-Word Tagline Reveal */}
      <section className="tagline-reveal-section relative z-10 w-full max-w-4xl mx-auto px-6 py-14 sm:py-20 text-center">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] text-[#0F172A] max-w-[680px] mx-auto" style={{ textWrap: 'balance' }}>
          {'Stop guessing what hiring teams want. Build verified skills, ship real systems, and walk into every interview ready.'
            .split(' ')
            .map((word, idx) => (
              <span key={idx} className="tagline-word inline-block mr-[0.26em]">
                {word}
              </span>
            ))}
        </h2>
      </section>

      {/* 2.6 Scroll-driven Career Journey */}
      <section id="journey" className="career-journey-section relative z-10 w-full max-w-6xl mx-auto px-6 py-12 sm:py-16 space-y-10 sm:space-y-12 overflow-hidden">

        <div className="relative z-10 text-center space-y-3 max-w-2xl mx-auto scroll-from-left">
          <p className="eyebrow-text">Career Progression Lifecycle</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight font-display">
            The Guided Path to Senior Engineering
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Follow the guided journey track as you progress through each career milestone — turning scattered tutorials into verified hiring readiness.
          </p>
        </div>

        <div className="career-journey-track relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
          <div className="career-journey-spine" aria-hidden="true" />
          {[
            { step: '01', title: 'Audit & Benchmark', desc: 'Audit resume against FAANG ATS filters and rewrite bullets using Google XYZ formatting.', tag: 'Foundation' },
            { step: '02', title: 'Architect & Build', desc: 'Synthesize production folder trees, relational schemas, and microservice blueprints.', tag: 'Architecture' },
            { step: '03', title: 'Voice & Code Drills', desc: 'Practice live voice screenings with Web Speech dictation and in-browser O(N) complexity audits.', tag: 'Screening' },
            { step: '04', title: 'Targeted Placement', desc: 'Diff resume keywords against real JDs and generate tailored cold recruiter DMs.', tag: 'Hired' }
          ].map((item, idx) => (
            <div key={item.step} className={`career-journey-step ${idx % 2 === 0 ? 'scroll-from-left' : 'scroll-from-right'}`}>
              <div className="career-journey-node" aria-hidden="true">
                <span>{item.step}</span>
              </div>
              <Card3DTilt className="career-journey-card flex flex-col justify-between space-y-3">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Stage {idx + 1}</span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)]">{item.tag}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] font-display">{item.title}</h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                </div>
                <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-semibold text-[var(--brand-primary)]">
                  <span>Milestone {item.step}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Card3DTilt>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Structured Feature Sections */}
      <section id="features" className="relative z-10 w-full max-w-6xl mx-auto px-6 py-12 sm:py-16 space-y-12 sm:space-y-16">
        
        <div className="space-y-2 text-center max-w-2xl mx-auto scroll-from-right">
          <p className="eyebrow-text">Modular Suite</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Everything you need in one unified workspace.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Feature-rich without being visually busy. Organize your developer preparation into four disciplined stages.
          </p>
        </div>

        <div className="space-y-14">
          {featureSections.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-4">
              <div className="border-b border-[var(--border)] pb-2 scroll-from-left">
                <span className="text-[11px] font-semibold text-[var(--brand-primary)] tracking-wide">
                  {sec.category}
                </span>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{sec.tagline}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sec.features.map((feat, fIdx) => {
                  const Icon = feat.icon;
                  return (
                    <Card3DTilt
                      key={fIdx}
                      onClick={() => navigate(user ? feat.link : '/auth?mode=signup')}
                      className={`landing-feature-card space-y-3 cursor-pointer group flex flex-col justify-between ${fIdx === 0 ? 'scroll-from-left' : fIdx === 2 ? 'scroll-from-right' : 'card-3d'}`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex h-9 w-9 items-center justify-center text-[#2563EB] transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-sm font-semibold text-[var(--text-primary)] tracking-tight group-hover:text-[#2563EB] transition-colors">
                          {feat.title}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>

                      <div className="pt-2 flex items-center gap-1 text-[11px] font-semibold text-[#2563EB] transition-colors">
                        <span>View module</span>
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Card3DTilt>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 4. FAQ Section */}
      <section id="faq" className="relative z-10 w-full max-w-4xl mx-auto px-6 py-16 space-y-6">
        <div className="text-center space-y-1 scroll-from-left">
          <p className="eyebrow-text">FAQ</p>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`landing-faq-item ${idx % 2 === 0 ? 'scroll-from-left' : 'scroll-from-right'}`}>
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                aria-expanded={activeFaq === idx}
                aria-controls={`faq-answer-${idx}`}
                className="w-full text-left p-4 flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--brand-purple)] transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-200 ${
                  activeFaq === idx ? 'rotate-180 text-[var(--brand-primary)]' : ''
                }`} />
              </button>
              {activeFaq === idx && (
                <div id={`faq-answer-${idx}`} className="px-4 pb-4 text-xs text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. Contact Section */}
      <section id="contact" className="relative z-10 w-full max-w-xl mx-auto px-6 py-16 space-y-4 scroll-from-right">
        <div className="text-center space-y-1">
          <p className="eyebrow-text">Get In Touch</p>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Have a question or feedback?</h2>
        </div>

        <form onSubmit={handleContactSubmit} className="landing-contact-form space-y-3.5">
          <div>
            <label className="text-xs font-medium text-[var(--text-secondary)]">Your Name</label>
            <input
              type="text"
              placeholder="Alex Smith"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="w-full text-xs mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-secondary)]">Email Address</label>
            <input
              type="email"
              required
              placeholder="alex@example.com"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full text-xs mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-secondary)]">Message</label>
            <textarea
              required
              rows={3}
              placeholder="Tell us what you need help with..."
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              className="w-full text-xs mt-1 resize-none"
            />
          </div>

          <button type="submit" className="btn-primary w-full text-xs py-2">
            Send Message
          </button>

          {contactSuccess && (
            <div className="p-2.5 bg-[#34D399]/10 border border-[#34D399]/30 rounded text-xs text-[#34D399] flex items-center gap-2">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>Message received! We will get back to you shortly.</span>
            </div>
          )}
        </form>
      </section>

      {/* 6. Footer */}
      <footer className="relative z-10 w-full border-t border-[var(--border)] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <NeonLogo className="w-7 h-7" />
              <span className="font-bold text-sm text-[var(--text-primary)] font-display">VertexPath</span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] font-medium">
              • Career Operating System for Developers
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                setActiveModalTab('terms');
                setShowTermsModal(true);
              }}
              className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Terms
            </button>
            <button 
              onClick={() => {
                setActiveModalTab('privacy');
                setShowTermsModal(true);
              }}
              className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <span>© 2026 VertexPath. All rights reserved.</span>
          </div>
        </div>
      </footer>

      <LegalModal open={showTermsModal} activeTab={activeModalTab} onTabChange={setActiveModalTab} onClose={() => setShowTermsModal(false)} />

    </div>
  );
};


