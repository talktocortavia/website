import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from 'motion/react';
import { useCalm } from './calm';

/** Where a piece sits in a 3D scene. x and y are in `unit`, z in pixels (towards the viewer). */
export interface Pose {
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  s?: number;
  o?: number;
}
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
/** 0 before `a`, 1 after `b`, eased in between. */
export const seg = (p: number, a: number, b: number) => smooth(clamp((p - a) / (b - a)));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const REST: Required<Pose> = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, o: 1 };
export function mixPose(a: Pose, b: Pose, t: number): Pose {
  const out: Pose = {};
  for (const k of Object.keys(REST) as (keyof Pose)[]) out[k] = mix(a[k] ?? REST[k], b[k] ?? REST[k], t);
  return out;
}
const n = (v: number) => Math.round(v * 100) / 100;
export const place = (p: Pose, unit = 'px') =>
  `translate3d(${n(p.x ?? 0)}${unit}, ${n(p.y ?? 0)}${unit}, ${n(p.z ?? 0)}px) rotateX(${n(p.rx ?? 0)}deg) rotateY(${n(p.ry ?? 0)}deg) rotateZ(${n(p.rz ?? 0)}deg) scale(${n(p.s ?? 1)})`;

/** A piece whose place in the scene is a function of scroll progress. */
export function Piece({
  p,
  at,
  unit = 'px',
  className = '',
  style,
  children,
}: {
  p: MotionValue<number>;
  at: (p: number) => Pose;
  unit?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const transform = useTransform(p, (v) => place(at(v), unit));
  const opacity = useTransform(p, (v) => n(at(v).o ?? 1));
  const visibility = useTransform(p, (v) => ((at(v).o ?? 1) < 0.01 ? 'hidden' : 'visible'));
  return (
    <motion.div className={`piece ${className}`} style={{ ...style, transform, opacity, visibility }}>
      {children}
    </motion.div>
  );
}

/** Scroll progress through an element, softened a little. Without animation it stays at `still`. */
export function useProgress(
  ref: RefObject<HTMLElement>,
  offset: UseScrollOptions['offset'],
  still = 1,
): MotionValue<number> {
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const soft = useSpring(scrollYProgress, { stiffness: 130, damping: 26, mass: 0.35, restDelta: 0.0005 });
  const fixed = useMotionValue(still);
  return calm ? fixed : soft;
}

/** The pointer's place in the window, from -1 to 1 each way, softened. Stays at 0 on touch screens. */
export function usePointer() {
  const calm = useCalm();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  useEffect(() => {
    if (calm) {
      x.set(0);
      y.set(0);
      return;
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [calm, x, y]);
  const spring = { stiffness: 60, damping: 18, mass: 0.6 };
  return { px: useSpring(x, spring), py: useSpring(y, spring) };
}

/** True while the media query matches. False on the server and for the first paint. */
export function useMedia(query: string) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setOn(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return on;
}

/** True while the element is on screen; loops run only then. */
export function useOnScreen(ref: RefObject<HTMLElement>) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

/** Gives a device real thickness: a stack of edges behind its face, and a shadow on the wall behind it. */
export function Slab({ children, radius, depth = 9 }: { children: ReactNode; radius: string; depth?: number }) {
  return (
    <div className="slab" style={{ '--r': radius } as CSSProperties}>
      <i className="slab-shadow" />
      {Array.from({ length: depth }, (_, i) => (
        <i key={i} className="slab-edge" style={{ transform: `translateZ(${-1.6 * (depth - i)}px)` }} />
      ))}
      {children}
      <i className="slab-glare" />
    </div>
  );
}

/** A card that leans towards the pointer. */
export function Lean({ children, className = '', max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const spring = { stiffness: 170, damping: 20, mass: 0.5 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  return (
    <motion.div
      ref={ref}
      className={`lean ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (calm || e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
        rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 2 * max);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
