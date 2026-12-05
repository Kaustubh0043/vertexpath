import { useEffect, useRef } from 'react';
import { FileText, Map as MapIcon, Terminal, UserCheck, DollarSign } from 'lucide-react';

// Set VITE_CINEMATIC_FRAME_COUNT when replacing the numbered WebP sequence.
const configuredCount = Number(import.meta.env.VITE_CINEMATIC_FRAME_COUNT);
const count = Number.isSafeInteger(configuredCount) && configuredCount > 1 ? configuredCount : 188;
const easingTimeMs = 48;
const source = (frame: number) => '/hero-frames-24fps/frame-' + String(frame).padStart(3, '0') + '.webp';

export function CinematicCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const page = canvas?.closest<HTMLElement>('#home');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !page || !ctx) return;
    const compact = matchMedia('(max-width: 767px)').matches;
    const cacheLimit = compact ? 8 : 12;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & {connection?: EventTarget & {saveData?: boolean; effectiveType?: string}}).connection;
    const cache = new Map<number, HTMLImageElement>();
    const pending = new Map<number, HTMLImageElement>();
    const failed = new Set<number>();
    let wanted: number[] = [];
    let raf = 0, previousTime = 0, settleTimer = 0;
    let position = 1, target = 1, painted = 0, direction = 1;
    let distance = 1, width = 1, height = 1;
    let scrolling = false, disposed = false;
    let lastDesired = 0, lastTarget = 0, lastDirection = 0;

    const stillsOnly = () => motion.matches || !!connection?.saveData;

    function schedule() {
      if (!disposed && !raf && !document.hidden && !(stillsOnly() && scrolling)) {
        raf = requestAnimationFrame(render);
      }
    }
    function settled() {
      window.clearTimeout(settleTimer);
      scrolling = false;
      schedule();
    }
    function onScroll() {
      if (!stillsOnly()) { schedule(); return; }
      scrolling = true;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settled, 180);
    }
    function measure() {
      if (!canvas) return;
      distance = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      width = Math.max(1, Math.min(1920, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.5))));
      height = Math.max(1, Math.round(width * 9 / 16));
      schedule();
    }
    function fillCache() {
      if (disposed || document.hidden) return;
      for (const n of wanted) {
        if (pending.size >= 2) break;
        if (cache.has(n) || pending.has(n) || failed.has(n)) continue;
        const image = new Image();
        pending.set(n, image);
        image.decoding = 'async';
        image.src = source(n);
        image.decode().then(() => {
          if (disposed || !wanted.includes(n)) return;
          cache.set(n, image);
          if (cache.size > cacheLimit) {
            const stale = [...cache.keys()].find(key => !wanted.includes(key));
            if (stale !== undefined) cache.delete(stale);
          }
          if (painted !== lastDesired) schedule();
        }).catch(() => failed.add(n)).finally(() => {
          pending.delete(n);
          fillCache();
        });
      }
    }
    function preload(desired: number, destination: number) {
      if (desired === lastDesired && destination === lastTarget && direction === lastDirection) return;
      lastDesired = desired;
      lastTarget = destination;
      lastDirection = direction;
      const frames = new Set([desired]);
      if (!stillsOnly()) {
        const constrained = /^(slow-2g|2g)$/.test(connection?.effectiveType ?? '');
        const limit = constrained ? 3 : cacheLimit;
        frames.add(destination);
        for (const offset of [1,-1,2,-2,3,4,-3,5,6,-4,7,8,9,10,11]) {
          const n = desired + offset * direction;
          if (n >= 1 && n <= count) frames.add(n);
          if (frames.size >= limit) break;
        }
      }
      wanted = [...frames];
    }
    function render(now: number) {
      raf = 0;
      if (!canvas || !ctx || (stillsOnly() && scrolling)) { previousTime = 0; return; }
      const progress = Math.max(0, Math.min(1, scrollY / distance));
      const next = 1 + progress * (count - 1);
      if (next !== target) direction = Math.sign(next - target);
      target = next;

      const dt = previousTime ? Math.min(now - previousTime, 50) : 1000 / 60;
      previousTime = now;
      position += (target - position) * -Math.expm1(-dt / easingTimeMs);
      if (stillsOnly() || Math.abs(target - position) < 0.08) position = target;

      const finalAllowed = distance - scrollY < 0.5 ? count : count - 1;
      const desired = Math.min(finalAllowed, Math.round(position));
      preload(desired, Math.min(finalAllowed, Math.round(target)));
      fillCache();

      // Never clear or blend while decoding. Only paint a ready pose that moves
      // toward this display tick's eased position without overshooting it.
      let ready = desired;
      if (!cache.has(desired)) {
        ready = painted;
        if (!stillsOnly()) {
          for (const n of cache.keys()) {
            if (desired > ready && n > ready && n <= desired) ready = n;
            else if (desired < ready && n < ready && n >= desired) ready = n;
          }
        }
      }
      const frame = cache.get(ready);
      if (frame && (painted !== ready || canvas.width !== width || canvas.height !== height)) {
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        ctx.drawImage(frame, 0, 0, width, height);
        painted = ready;
        canvas.dataset.frame = String(ready);
      }
      if (position !== target) schedule();
      else previousTime = 0;
    }
    function preferences() {
      lastDesired = 0;
      settled();
    }
    const resize = new ResizeObserver(measure);
    measure();
    resize.observe(page);
    preferences();
    window.addEventListener('scroll',onScroll,{passive:true});
    document.addEventListener('scrollend', settled);
    window.addEventListener('resize',measure);
    document.addEventListener('visibilitychange',schedule);
    motion.addEventListener('change',preferences);
    connection?.addEventListener('change',preferences);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resize.disconnect();
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll',onScroll);
      document.removeEventListener('scrollend', settled);
      window.removeEventListener('resize',measure);
      document.removeEventListener('visibilitychange',schedule);
      motion.removeEventListener('change',preferences);
      connection?.removeEventListener('change',preferences);
      pending.forEach(image => image.removeAttribute('src'));
      pending.clear(); cache.clear();
    };
  }, []);
  return <div className="cinema-media" aria-hidden="true">
    <img src={source(1)} alt="" width="1920" height="1080" fetchPriority="high" />
    <canvas ref={ref} width="1920" height="1080" />
  </div>;
}

const levels = [
  { id: 'resume', label: 'ATS Scorer', metric: 'Resume review', icon: FileText },
  { id: 'roadmaps', label: 'Roadmaps', metric: 'Weekly syllabus', icon: MapIcon },
  { id: 'coding', label: 'Code IDE', metric: 'Complexity review', icon: Terminal },
  { id: 'interviews', label: 'Voice Mock', metric: 'Live AI', icon: UserCheck },
  { id: 'salary', label: 'Offer Lab', metric: 'Offer estimates', icon: DollarSign },
];

export function ModuleLinks({ onSelectNode }: { onSelectNode: (id: string) => void }) {
  return <div className="cinema-links">{levels.map(({id, label, metric, icon: Icon}) =>
    <button type="button" key={id} onClick={() => onSelectNode(id)}>
      <Icon size={18} aria-hidden="true" /><span><strong>{label}</strong><small>{metric}</small></span>
    </button>
  )}</div>;
}
