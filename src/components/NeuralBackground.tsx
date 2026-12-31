import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  depth: number; // 0.4 (far) to 1 (near): drives size and strength
  show: number; // 0 near words and pictures, 1 in open space; eased so nodes never blink
}

interface Pulse {
  a: number;
  b: number;
  t: number;
}

interface Box {
  left: number;
  right: number;
  top: number; // in page coordinates, like the canvas
  bottom: number;
}

const AREA = 27000; // one node for about this many square pixels
const LINK = 230; // max distance for a connection, in CSS pixels
const LINKS_EACH = 2; // a node connects only to its nearest few
const SPEED = 0.07; // drift, in pixels per frame
const CLEAR = 20; // nothing is drawn this close to words or pictures
const FADE = 70; // and it is back to full strength this much further out
const MAX_PULSES = 2;
/** The top section ends here: where the homepage story starts, or at the end of the page's title block. */
const heroEnd = () => {
  const story = document.querySelector('#main .story');
  if (story) return story.getBoundingClientRect().top + window.scrollY;
  const top = document.querySelector('#main .top, #main .page-head');
  return top ? top.getBoundingClientRect().bottom + window.scrollY : 0;
};
const CONTENT = '#main :is(h1, h2, h3, p, svg, button, .btn, li, .sheet, .boss, .ask-panel)';

/**
 * A quiet network of slowly drifting nodes behind the top section of a page; everything below
 * is plain. It stays in the open space: nodes and links fade out near words and pictures. It
 * pauses when out of sight. With `inside`, it fills its parent (the dark homepage hero) instead,
 * in light green. It draws a still frame when the visitor prefers reduced motion.
 */
export default function NeuralBackground({ inside = false }: { inside?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let boxes: Box[] = [];
    let measured = -Infinity;
    let raf = 0;
    let last = 0;

    const rgb = inside ? '166, 219, 166' : '26, 106, 26';
    const height = () => Math.round(inside ? canvas.parentElement!.offsetHeight : heroEnd());

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = height();
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // One node per cell of a loose grid, so they spread evenly instead of clumping.
      const cols = Math.max(2, Math.round(w / Math.sqrt(AREA)));
      const rows = Math.max(3, Math.round(h / Math.sqrt(AREA)));
      nodes = Array.from({ length: cols * rows }, (_, i) => {
        const depth = 0.4 + Math.random() * 0.6;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: (((i % cols) + 0.15 + Math.random() * 0.7) / cols) * w,
          y: ((Math.floor(i / cols) + 0.15 + Math.random() * 0.7) / rows) * h,
          vx: Math.cos(angle) * SPEED,
          vy: Math.sin(angle) * SPEED,
          r: Math.random() < 0.2 ? 4.5 : 1.8 + depth * 1.5,
          depth,
          show: 0,
        };
      });
      pulses = [];
    };

    const measure = () => {
      const range = document.createRange();
      const top = -canvas.getBoundingClientRect().top;
      boxes = [];
      document.querySelectorAll(CONTENT).forEach((el) => {
        // For text, the words themselves rather than the full width of the block.
        range.selectNodeContents(el);
        const r = el.matches('h1, h2, h3, p') ? range.getBoundingClientRect() : el.getBoundingClientRect();
        if (r.width && r.height)
          boxes.push({ left: r.left, right: r.right, top: r.top + top, bottom: r.bottom + top });
      });
    };

    /** 0 on or beside content, rising to 1 in open space. */
    const open = (x: number, y: number, near: Box[]) => {
      let d = CLEAR + FADE;
      for (const b of near) {
        const dx = Math.max(b.left - x, 0, x - b.right);
        const dy = Math.max(b.top - y, 0, y - b.bottom);
        d = Math.min(d, Math.hypot(dx, dy));
      }
      return Math.max(0, (d - CLEAR) / FADE);
    };

    const draw = (time: number, dt: number) => {
      if (time - measured > 400 || dt === 0) {
        // The page may have changed under us: another route, or a new layout.
        if (Math.abs(height() - h) > 1) build();
        measure();
        measured = time;
      }
      if (!h || window.scrollY > h) return;
      const near = boxes.filter((b) => b.top < h + 100);

      ctx.clearRect(0, 0, w, h);
      const pos = nodes.map((n) => {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -20) n.x = w + 20;
        else if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        else if (n.y > h + 20) n.y = -20;
        const y = n.y;
        const target = open(n.x, y, near) * Math.max(0, Math.min(1, y / 60, (h - y) / 60));
        n.show = dt ? n.show + (target - n.show) * Math.min(1, 0.12 * dt) : target;
        return { x: n.x, y };
      });

      // links: each node to its nearest few, faded wherever the line would cross content
      const links = new Map<string, { a: number; b: number; alpha: number }>();
      nodes.forEach((n, i) => {
        if (n.show < 0.02) return;
        nodes
          .map((m, j) => ({ j, d: j === i || m.show < 0.02 ? Infinity : Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y) }))
          .filter((o) => o.d < LINK)
          .sort((p, q) => p.d - q.d)
          .slice(0, LINKS_EACH)
          .forEach(({ j, d }) => {
            const [a, b] = i < j ? [i, j] : [j, i];
            let clear = Math.min(n.show, nodes[j].show);
            for (const t of [0.2, 0.35, 0.5, 0.65, 0.8]) {
              const x = pos[a].x + (pos[b].x - pos[a].x) * t;
              const y = pos[a].y + (pos[b].y - pos[a].y) * t;
              clear = Math.min(clear, open(x, y, near));
            }
            links.set(`${a}-${b}`, { a, b, alpha: clear * Math.min(1, (1 - d / LINK) * 2.5) });
          });
      });
      ctx.lineWidth = 1;
      links.forEach(({ a, b, alpha }) => {
        ctx.strokeStyle = `rgba(${rgb}, ${alpha * 0.32})`;
        ctx.beginPath();
        ctx.moveTo(pos[a].x, pos[a].y);
        ctx.lineTo(pos[b].x, pos[b].y);
        ctx.stroke();
        if (dt && alpha > 0.7 && pulses.length < MAX_PULSES && Math.random() < 0.0004 * dt)
          pulses.push({ a, b, t: 0 });
      });

      // now and then, a signal travels along a link
      pulses = pulses.filter((p) => {
        const link = links.get(`${p.a}-${p.b}`);
        p.t += 0.006 * dt;
        if (!link || p.t >= 1) return false;
        const x = pos[p.a].x + (pos[p.b].x - pos[p.a].x) * p.t;
        const y = pos[p.a].y + (pos[p.b].y - pos[p.a].y) * p.t;
        ctx.fillStyle = `rgba(${rgb}, ${Math.sin(p.t * Math.PI) * link.alpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      nodes.forEach((n, i) => {
        ctx.fillStyle = `rgba(${rgb}, ${n.show * (0.35 + n.depth * 0.25)})`;
        ctx.beginPath();
        ctx.arc(pos[i].x, pos[i].y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const frame = (t: number) => {
      const dt = last ? Math.min((t - last) / 16.67, 3) : 1;
      last = t;
      draw(t, dt);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (reduce || raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    build();
    if (reduce) draw(0, 0);
    else start();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        // Phones resize when the address bar hides: keep the same nodes unless the width changed.
        if (window.innerWidth !== w) build();
        if (reduce) draw(0, 0);
      }, 150);
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    // With reduced motion there is no loop, so redraw when a page change alters the layout.
    const layout = new ResizeObserver(() => reduce && draw(0, 0));
    layout.observe(document.body);

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      layout.disconnect();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduce, inside]);

  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}
