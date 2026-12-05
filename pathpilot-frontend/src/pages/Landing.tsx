import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LegalModal } from '../components/LegalModal';
import { CinematicCanvas, ModuleLinks } from '../components/CinematicHero';
import { Link, useNavigate } from 'react-router-dom';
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
  ChevronDown, 
  Check
} from 'lucide-react';
import { PublicNav } from '../components/PublicNav';
import { Brand } from '../components/Brand';

gsap.registerPlugin(ScrollTrigger);

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const landingRef = useRef<HTMLDivElement>(null);

  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = Array.from(landingRef.current?.querySelectorAll<HTMLElement>('section[id]') ?? []);
    const updateSection = () => {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        setActiveSection('contact');
        return;
      }
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * .35).pop();
      setActiveSection(current?.id ?? 'home');
    };
    const trigger = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: updateSection, onRefresh: updateSection });
    return () => { trigger.kill(); };
  }, []);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('#home section:not(.landing-hero) > .scroll-from-left, #home section:not(.landing-hero) > .scroll-from-right').forEach((section) => {
        gsap.from(section, {
          y: 12, duration: 0.5, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 96%', once: true },
        });
      });
    }, landingRef);
    return () => motion.revert();
  }, []);

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
  }, []);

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
          desc: 'Request a role-specific resume review, inspect suggested skills and rewrite a bullet to explain the result you delivered.',
          icon: FileText,
          link: '/dashboard/resume'
        },
        {
          title: 'Learning Paths & Syllabi',
          desc: 'Choose a learning goal, work through a weekly syllabus and print your plan or export it as Markdown.',
          icon: Map,
          link: '/dashboard/roadmaps'
        },
        {
          title: 'Project Architect',
          desc: 'Describe a project and explore a proposed folder structure, data model and API endpoints before writing the implementation.',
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
          desc: 'Write a solution in the browser and request feedback on its time complexity, space usage and edge cases.',
          icon: Terminal,
          link: '/dashboard/coding'
        },
        {
          title: 'Mock Voice Interviews',
          desc: 'Practice technical screenings with Web Speech audio reading, live voice dictation, and feedback on the substance of your answer.',
          icon: UserCheck,
          link: '/dashboard/interviews'
        },
        {
          title: 'Daily Technical Drills',
          desc: 'Answer a short technical scenario on the dashboard, then review the explanation to see how the design decision works.',
          icon: Zap,
          link: '/dashboard#daily-drill'
        },
        {
          title: 'Career Coach',
          desc: 'Start a conversation about a role or technical topic. Reopen the conversation to ask follow-up questions as your preparation develops.',
          icon: Compass,
          link: '/dashboard/chat'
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
          desc: 'Draft distinct messages for a recruiter, engineering manager or founder using a target role, company and tone.',
          icon: Mail,
          link: '/dashboard/outreach'
        },
        {
          title: 'Public Developer Portfolio',
          desc: 'Open a public developer page by username and copy its shareable link. Visitors can view the page without signing in.',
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
          desc: 'Explore estimated compensation ranges by role and location. Use your offer details to draft a negotiation email.',
          icon: DollarSign,
          link: '/dashboard/compensation'
        },
        {
          title: 'Verified Career Badge',
          desc: 'Open the career badge from your dashboard and copy the Markdown for a README.',
          icon: Award,
          link: '/dashboard'
        },
        {
          title: 'Career Profile',
          desc: 'Set your experience level, target role and skill gaps. Return here to update the focus of your preparation as your goals change.',
          icon: UserCheck,
          link: '/dashboard/profile'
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
      a: 'It suggests ways to describe what you accomplished, how you measured it and what you did. Check the wording against your own work and keep only numbers you can support.'
    },
    {
      q: 'How should I use an AI assessment?',
      a: 'Use feedback to choose what to practise or revise. A resume score is a coaching estimate. Each hiring team makes its own evaluation.'
    },
    {
      q: 'Can I share my public portfolio without forcing viewers to log in?',
      a: 'Yes. Copy the public portfolio link and send it to a reader. The public page opens without a VertexPath account.'
    }
  ];

  return (
    <div id="home" ref={landingRef} className="relative min-h-screen text-[var(--text-primary)] flex flex-col transition-colors duration-200">
      <CinematicCanvas />

      <PublicNav active={"#" + activeSection} />

      <section className="cinema-intro">
        <div className="hero-copy">
          <div className="hero-kicker"><span aria-hidden="true" />VertexPath Career Operating System</div>
          <h1>Your future. <em>Engineered.</em></h1>
          <p>One intelligent workspace to learn, build, prepare and advance your career.</p>
          <div className="hero-actions flex flex-wrap gap-3">
            <button
              onClick={() => navigate(user ? '/dashboard' : '/auth?mode=signup')}
              className="btn-primary text-xs sm:text-sm py-3 px-6"
            >
              <span>Launch Career OS</span><ArrowRight size={16} aria-hidden="true" />
            </button>
            <a
              href="#features"
              className="btn-secondary text-xs sm:text-sm py-3 px-6"
            >
              <span>Explore Modules</span>
            </a>
          </div>

        </div>
      </section>
      <div className="module-dock">
          <ModuleLinks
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

      
      <section className="tagline-reveal-section audience-intro">
        <p className="eyebrow-text">Why VertexPath</p>
        <h2>Give your preparation a direction.</h2>
        <p>A job description lists requirements. It rarely tells you what to do on Monday. Start with the role you want, identify a gap, then choose a lesson, a project or a practice question that lets you work on it.</p>
        <dl>
          <div><dt>For students</dt><dd>Turn a broad subject into a weekly syllabus and build a project you can discuss at your first interview.</dd></div>
          <div><dt>For working developers</dt><dd>Choose a target role, practise its technical questions and explain the trade-offs in your code.</dd></div>
          <div><dt>For job seekers</dt><dd>Compare your experience with a vacancy, revise a resume bullet and draft a message to the hiring team.</dd></div>
        </dl>
      </section>

      {/* 2.6 Scroll-driven Career Journey */}
      <section id="journey" className="career-journey-section relative z-10 w-full max-w-6xl mx-auto px-6 py-12 sm:py-16 space-y-10 sm:space-y-12 overflow-hidden">

        <div className="relative z-10 text-center space-y-3 max-w-2xl mx-auto scroll-from-left">
          <p className="eyebrow-text">Career Progression Lifecycle</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight font-display">
            From a target role to an interview
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Use the profile and dashboard to keep your goal in view. The following steps are a way to move through the tools, at your own pace.
          </p>
        </div>

        <ol className="journey-sequence">
          {[
            { step: '01', title: 'Audit & Benchmark', desc: 'Review the resume assessment for your target role. Rewrite a bullet around the work, its outcome and how you measured it.', tag: 'Foundation' },
            { step: '02', title: 'Architect & Build', desc: 'Synthesize production folder trees, relational schemas, and microservice blueprints.', tag: 'Architecture' },
            { step: '03', title: 'Voice & Code Drills', desc: 'Rehearse an interview answer aloud, then explain the time and memory costs of a solution in the code editor.', tag: 'Screening' },
            { step: '04', title: 'Targeted Placement', desc: 'Paste a vacancy to find topics worth preparing. Draft outreach for its hiring team and rehearse a counter-offer.', tag: 'Applications' }
          ].map(item => (
            <li key={item.step}>
              <span className="journey-index">Stage {item.step} · {item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Structured Feature Sections */}
      <section id="features" className="relative z-10 w-full max-w-6xl mx-auto px-6 py-12 sm:py-16 space-y-12 sm:space-y-16">
        
        <div className="space-y-2 text-center max-w-2xl mx-auto scroll-from-right">
          <p className="eyebrow-text">Modular Suite</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Everything you need in one unified workspace.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Choose a tool by the decision you need to make next.
          </p>
        </div>

        <div className="feature-directory">
          {featureSections.map(group => (
            <div className="feature-group" key={group.category}>
              <div className="feature-group-intro">
                <h3>{group.category}</h3>
                <p>{group.tagline}</p>
              </div>
              <ul>
                {group.features.map(({ title, desc, icon: Icon, link }) => (
                  <li key={title}>
                    <Link className="feature-entry" to={user ? link : '/auth?mode=signup'} aria-label={`View module: ${title}`}>
                      <Icon aria-hidden="true" size={18} />
                      <div><h4>{title}</h4><p>{desc}</p>
                        <span className="feature-link-label">View module <ArrowRight size={13} aria-hidden="true" /></span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="tagline-reveal-section platform-notes">
        <p className="eyebrow-text">Inside the workspace</p><h2>Keep the thread of your work.</h2>
        <p>Your career profile records the target role and skills you want to develop. The dashboard brings your checklist, skill coverage and activity together. Use the command palette to jump to a tool, or return to a coaching conversation to ask a follow-up question.</p>
        <p>The React and TypeScript interface connects to career services through an API. The Cloudflare implementation stores account and learning records in D1. Generative tools return drafts and assessments you can review, while voice practice uses the browser’s speech capabilities where available.</p>
        <Link to="/about" className="about-link">Meet the creator <ArrowRight size={15} /></Link>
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
            <label htmlFor="contact-name" className="text-xs font-medium text-[var(--text-secondary)]">Your Name</label>
            <input id="contact-name"
              type="text"
              placeholder="Alex Smith"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="w-full text-xs mt-1"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="text-xs font-medium text-[var(--text-secondary)]">Email Address</label>
            <input id="contact-email"
              type="email"
              required
              placeholder="alex@example.com"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full text-xs mt-1"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="text-xs font-medium text-[var(--text-secondary)]">Message</label>
            <textarea id="contact-message"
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
            <div className="p-2.5 bg-positive/10 border border-positive/30 rounded text-xs text-positive flex items-center gap-2">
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
              <Brand showText size={28} />
            </div>
            <p className="text-[11px] text-[var(--text-muted)] font-medium">
              • Career Operating System for Developers
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/about">About Us</Link>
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


