import { useEffect, useRef } from 'react';
import type { MotionValue } from 'motion/react';
import { useCalm } from './calm';

const NEAR = 0.35;
const FAR = 3.4;
const SPAN = FAR - NEAR;

/**
 * The network from the logo, as a space you move through. Points sit at real distances: near ones are
 * larger, brighter and move more. `travel` (0, 1, 2...) moves the viewer forward; the pointer looks around.
 */
export default function DeepField({
  travel,
  px,
  py,
  count = 74,
}: {
  travel: MotionValue<number>;
  px?: MotionValue<number>;
  py?: MotionValue<number>;
  count?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const calm = useCalm();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let drift = 0;
    let last = 0;

    const total = window.innerWidth < 700 ? Math.round(count * 0.6) : count;
    // A fixed spiral rather than chance, so points never clump and the field looks the same every visit.
    const pts = Array.from({ length: total }, (_, i) => {
      const a = i * 2.39996;
      const r = 0.34 + 1.25 * Math.sqrt(((i * 7) % total) / total);
      return { x: Math.cos(a) * r * 1.25, y: Math.sin(a) * r * 0.85, z: ((i * 0.618034) % 1) * SPAN };
    });
    const links: [number, number][] = [];
    pts.forEach((a, i) => {
      pts
        .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y, (a.z - b.z) * 0.8) }))
        .filter((o) => o.j > i && o.d < 0.95)
        .sort((p, q) => p.d - q.d)
        .slice(0, 2)
        .forEach((o) => links.push([i, o.j]));
    });

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const f = Math.max(w, h) * 0.62;
      const cam = drift + travel.get() * 1.25;
      const lookX = (px?.get() ?? 0) * 0.16;
      const lookY = (py?.get() ?? 0) * 0.1;
      const seen = pts.map((p) => {
        const z = ((((p.z - cam) % SPAN) + SPAN) % SPAN) + NEAR;
        const k = f / z;
        return {
          x: w / 2 + (p.x - lookX / z) * k,
          y: h / 2 + (p.y - lookY / z) * k,
          z,
          // fades in from the far fog, and out again just before it passes the viewer
          a: Math.min(1, (FAR - z) / 1.4) * Math.min(1, (z - NEAR) / 0.35),
        };
      });
      ctx.lineWidth = 1;
      for (const [i, j] of links) {
        const a = seen[i];
        const b = seen[j];
        if (Math.abs(a.z - b.z) > 1.1) continue; // one end has wrapped round to the far side
        ctx.strokeStyle = `rgba(166, 219, 166, ${0.3 * Math.min(a.a, b.a)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      for (const p of seen) {
        if (p.a <= 0) continue;
        ctx.fillStyle = `rgba(166, 219, 166, ${0.62 * p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.min(7, 2.7 / p.z), 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const frame = (t: number) => {
      const dt = last ? Math.min(50, t - last) : 16;
      last = t;
      drift += dt * 0.000035;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    size();
    draw();
    const io = new IntersectionObserver(([e]) => {
      stop();
      if (e.isIntersecting && !calm) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      size();
      draw();
    });
    ro.observe(canvas);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
    };
  }, [calm, count, travel, px, py]);

  return <canvas ref={ref} className="deep" aria-hidden="true" />;
}
