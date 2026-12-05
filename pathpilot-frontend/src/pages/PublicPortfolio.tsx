import { Brand } from '../components/Brand';
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Map, 
  Cpu, 
  CheckCircle2, 
  Award, 
  Share2, 
  Copy, 
  Check, 
  ExternalLink, 
  Terminal, 
  Mail,
  ArrowRight
} from 'lucide-react';
import { Background3D } from '../components/Background3D';

export const PublicPortfolio: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [copied, setCopied] = useState(false);

  const displayName = username 
    ? username.charAt(0).toUpperCase() + username.slice(1).replace(/[-_.]/g, ' ')
    : 'Kaustubh Jadhav';

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="portfolio-page relative isolate min-h-screen bg-transparent text-ink py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <Background3D variant="app" />
      
      {/* Top Brand Navbar */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-wrap gap-3 items-center justify-between pb-8 border-b border-line">
        <Link to="/" className="flex items-center gap-2.5">
          <Brand showText />
          <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-[var(--brand-primary)]/15 text-[var(--brand-primary)] border border-[var(--brand-primary)]/30">
            PORTFOLIO PREVIEW
          </span>
        </Link>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-4 py-2 bg-sand hover:bg-sand text-ink text-xs font-bold rounded-xl border border-line transition-all cursor-pointer shadow-sm"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-positive" /> : <Share2 className="w-3.5 h-3.5 text-[var(--brand-primary)]" />}
          <span>{copied ? 'Link Copied!' : 'Share Portfolio'}</span>
        </button>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto pt-10 space-y-10">
        
        {/* Profile Hero Card */}
        <div className="relative overflow-hidden rounded-3xl bg-panel border border-line/80 p-8 sm:p-10 shadow-panel">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[var(--brand-primary)]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="shrink-0 h-16 w-16 sm:h-20 sm:w-20 rounded-lg bg-gradient-to-br from-sand to-sand border-2 border-[var(--brand-primary)]/40 flex items-center justify-center text-2xl font-extrabold font-display text-ink shadow-panel">
                {displayName.charAt(0)}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold font-display text-ink">{displayName}</h1>
                </div>
                <p className="text-sm font-semibold text-[var(--brand-primary)]">Full Stack & Systems Software Engineer</p>
                <p className="text-xs text-muted">Open to Software Engineering & Architecture Roles</p>
              </div>
            </div>

          </div>

          {/* Bio statement */}
          <div className="mt-6 pt-6 border-t border-line/80 text-xs text-muted leading-relaxed max-w-2xl">
            This public portfolio layout illustrates how to present a developer profile, project architecture and a learning plan.
          </div>

          {/* Core competencies */}
          <div className="mt-6 flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Node.js', 'FastAPI / Python', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker', 'System Architecture'].map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-lg text-xs font-semibold font-mono bg-sand border border-line text-muted">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Highlighted Project Blueprints */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-display text-ink flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[var(--brand-primary)]" />
              <span>Architectural Blueprints & Systems</span>
            </h3>
            <span className="text-xs text-muted font-mono">Example specs</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-panel border border-line/80 hover:border-[var(--brand-primary)]/40 rounded-2xl p-6 space-y-4 shadow-panel transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink">Real-Time Analytics & Ingestion Gateway</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--brand-primary)]/15 text-[var(--brand-primary)]">FastAPI + Redis</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                An example event ingestion service combines a FastAPI endpoint, Redis caching and distributed worker queues.
              </p>
              <div className="p-3 bg-sand rounded-xl border border-line text-[11px] font-mono text-muted space-y-1">
                <div>POST /api/v1/ingest/stream</div>
                <div>GET  /api/v1/analytics/realtime</div>
              </div>
            </div>

            <div className="bg-panel border border-line/80 hover:border-[var(--brand-primary)]/40 rounded-2xl p-6 space-y-4 shadow-panel transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink">Enterprise E-Commerce Microservices</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-positive/15 text-positive">Spring Boot + Postgres</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Multi-tenant catalog and order settlement pipeline with atomic database transactions, JWT security filters, and automated inventory reconciliation.
              </p>
              <div className="p-3 bg-sand rounded-xl border border-line text-[11px] font-mono text-muted space-y-1">
                <div>POST /api/v1/orders/checkout</div>
                <div>GET  /api/v1/inventory/reconcile</div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Curriculums */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold font-display text-ink flex items-center gap-2">
            <Map className="w-5 h-5 text-[var(--brand-primary)]" />
            <span>Learning Path Example</span>
          </h3>

          <div className="bg-panel border border-line/80 rounded-2xl p-6 space-y-4 shadow-panel">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="text-xs font-bold text-ink">Full Stack Cloud & Microservices Engineering</span>
              <span className="text-xs font-mono text-positive font-bold">Four-week syllabus</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl bg-sand border border-line">
                <span className="text-[10px] text-muted font-bold block mb-1">Week 1</span>
                <span className="font-semibold text-muted">Clean Architecture</span>
              </div>
              <div className="p-3 rounded-xl bg-sand border border-line">
                <span className="text-[10px] text-muted font-bold block mb-1">Week 2</span>
                <span className="font-semibold text-muted">Postgres & Indexing</span>
              </div>
              <div className="p-3 rounded-xl bg-sand border border-line">
                <span className="text-[10px] text-muted font-bold block mb-1">Week 3</span>
                <span className="font-semibold text-muted">Auth & API Security</span>
              </div>
              <div className="p-3 rounded-xl bg-sand border border-line">
                <span className="text-[10px] text-muted font-bold block mb-1">Week 4</span>
                <span className="font-semibold text-muted">Docker & Production</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Footer */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-paper via-panel to-sand border border-line flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-base font-bold font-display text-ink">Interested in hiring {displayName}?</h4>
            <p className="text-xs text-muted">Reach out directly or build your own verified candidate profile.</p>
          </div>

          <Link
            to="/auth"
            className="px-6 py-3 bg-[var(--brand-primary)] hover:bg-[var(--brand-hover)] text-white text-xs font-bold rounded-xl transition-all shadow-panel shadow-[var(--brand-primary)]/20 flex items-center gap-2 cursor-pointer"
          >
            <span>Create Your Verified Profile</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

    </div>
  );
};
