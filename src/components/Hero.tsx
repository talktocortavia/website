import type { CSSProperties, ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import DeepField from './DeepField';
import { Words } from './motion';
import { useCalm } from './calm';
import { Piece, clamp, seg, useMedia, usePointer } from './depth';
import { SITE, mailto } from '../data/site';

/** A detail that gets inked over, a moment after the page opens. */
const Ink = ({ i, children }: { i: number; children: ReactNode }) => (
  <b className="ink" style={{ '--i': i } as CSSProperties}>
    {children}
  </b>
);

/** Messages people type into AI tools, hanging at different distances. Names and numbers are made up. */
const SLIPS: { id: string; who: string; text: ReactNode; x: number; y: number; z: number; ry: number; rz: number; m?: [number, number] }[] = [
  {
    id: 'a', who: 'Accounts, 11:04 pm', x: 6, y: 17, z: -330, ry: 16, rz: -3, m: [-10, 11],
    text: <>Write a strict reminder to <Ink i={0}>Mehta Traders</Ink>. They owe us <Ink i={1}>₹4,82,000</Ink>.</>,
  },
  {
    id: 'b', who: 'HR, 9:40 am', x: 68, y: 33, z: 130, ry: -15, rz: 3, m: [40, 19],
    text: <>Pick the best five from these <Ink i={2}>60 CVs</Ink> and reject the rest.</>,
  },
  {
    id: 'c', who: 'Sales, 6:15 pm', x: 38, y: 12, z: -760, ry: 6, rz: 2,
    text: <>Write a reply to <Ink i={3}>Arjun Steel</Ink>. Our real cost is <Ink i={4}>₹212</Ink>.</>,
  },
  {
    id: 'd', who: 'HR, 4:22 pm', x: 88, y: 8, z: -520, ry: -24, rz: -4,
    text: <>Draft an offer letter for <Ink i={5}>Priya N.</Ink> at <Ink i={6}>₹68,000</Ink> a month.</>,
  },
  {
    id: 'e', who: 'Sales, 7:51 pm', x: 33, y: 44, z: -110, ry: 10, rz: 4,
    text: <>Clean up this <Ink i={7}>client list</Ink> and add phone numbers.</>,
  },
];

/** The opening screen. Scrolling moves you through the messages and the headline, then the page slides over. */
export default function Hero() {
  const calm = useCalm();
  const small = useMedia('(max-width: 699px)');
  const { scrollY } = useScroll();
  const p = useTransform(scrollY, (y) => (calm || typeof window === 'undefined' ? 0 : y / window.innerHeight));
  const { px, py } = usePointer();
  const rotateY = useTransform(px, [-1, 1], [-5, 5]);
  const rotateX = useTransform(py, [-1, 1], [3.5, -3.5]);
  const filter = useTransform(p, (v) => `blur(${(seg(v, 0.3, 0.95) * 9).toFixed(1)}px)`);

  return (
    <section className="stage">
      <DeepField travel={p} px={px} py={py} />
      <div className="stage-view">
        <motion.div className="stage-world" style={{ rotateX, rotateY }}>
          {SLIPS.filter((s) => !small || s.m).map((s, i) => (
            <Piece
              key={s.id}
              p={p}
              className="slip-at"
              style={{ left: `${small ? s.m![0] : s.x}%`, top: `${small ? s.m![1] : s.y}%` }}
              at={(v) => {
                const z = (small ? s.z * 0.5 : s.z) + v * 1150;
                return { z, ry: s.ry * (1 - v * 0.5), rz: s.rz, o: clamp((760 - z) / 260) };
              }}
            >
              <div className="slip-in" style={{ '--i': i } as CSSProperties}>
                <div className={`slip${s.z < -300 ? ' is-far' : ''}`}>
                  <small>{s.who}</small>
                  <p>{s.text}</p>
                </div>
              </div>
            </Piece>
          ))}
          <div className="container stage-in">
            <Piece p={p} className="stage-head" at={(v) => ({ z: v * 520, y: -v * 430, o: 1 - seg(v, 0.3, 1) })}>
              <motion.h1 style={{ filter }}>
                <Words text={SITE.tagline} load />
              </motion.h1>
            </Piece>
            <Piece p={p} className="stage-row" at={(v) => ({ z: v * 180, y: -v * 90, o: 1 - seg(v, 0.1, 0.55) })}>
              <div>
                <p className="stage-what">We put your team’s AI use under control.</p>
                <p className="stage-how">
                  The right accounts, clear rules and regular checks for owner-run businesses, in the AI
                  tools you choose.
                </p>
              </div>
              <div className="actions">
                <a className="btn btn-light" href={mailto('AI Safety Check')}>
                  Book an AI Safety Check
                </a>
                <a className="btn btn-outline-light" href="#story">
                  See how it works
                </a>
              </div>
            </Piece>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
