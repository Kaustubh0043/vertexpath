import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Brand } from './Brand';

const links = [['Home', '#home'], ['Features', '#features'], ['How It Works', '#journey'], ['About Us', '/about'], ['FAQ', '#faq'], ['Contact', '#contact']];

export function PublicNav({ active = '/about' }: { active?: string }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const desktop = matchMedia('(min-width: 900px)');
    const close = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener('keydown', escape);
    desktop.addEventListener('change', close);
    return () => { window.removeEventListener('keydown', escape); desktop.removeEventListener('change', close); };
  }, [open]);
  function items() {
    return links.map(([label, target]) => {
      const current = active === target ? (target === '/about' ? 'page' : 'location') : undefined;
      if (target.startsWith('#') && pathname === '/') {
        return <a key={target} href={target} aria-current={current} onClick={() => setOpen(false)}>{label}</a>;
      }
      return <Link key={target} to={target.startsWith('#') ? '/' + target : target} aria-current={current} onClick={() => setOpen(false)}>{label}</Link>;
    });
  }
  return <header className="public-nav landing-masthead">
    {pathname === '/' ? <a href="#home" className="public-brand" aria-label="VertexPath home" onClick={() => setOpen(false)}><Brand showText /></a>
      : <Link to="/#home" className="public-brand" aria-label="VertexPath home"><Brand showText /></Link>}
    <nav className="landing-section-nav" aria-label="Main navigation">{items()}</nav>
    <div className="public-actions">
      {user ? <Link to="/dashboard" className="public-cta">Dashboard</Link> : <>
        <Link to="/auth" className="landing-sign-in">Sign In</Link>
        <Link to="/auth?mode=signup" className="public-cta">Get Started <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </>}
      <button ref={toggle} type="button" className="landing-mobile-menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-section-nav" onClick={() => setOpen(!open)}>{open ? <X size={18}/> : <Menu size={18}/>}</button>
    </div>
    {open && <nav id="mobile-section-nav" aria-label="Mobile navigation">{items()}</nav>}
  </header>;
}
