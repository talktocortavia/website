import { useRef, useState, type ReactNode } from 'react';
import { motion, useTransform } from 'motion/react';
import { useProgress } from './depth';
import { controls } from '../data/home';

/** What is drawn on top of each layer. */
const FACES: ReactNode[] = [
  <div key="a" className="face face-login"><i /><b /><b /><em /></div>,
  <div key="b" className="face face-time"><i /></div>,
  <div key="c" className="face face-policy"><b /><b /><b /><b /></div>,
  <div key="d" className="face face-who">{Array.from({ length: 12 }, (_, i) => <i key={i} className={[2, 5, 8, 11].includes(i) ? 'is-off' : ''} />)}</div>,
  <div key="e" className="face face-use">{[35, 60, 48, 82, 70, 96].map((h) => <i key={h} style={{ height: `${h}%` }} />)}</div>,
];

/** Five controls as five layers. The stack opens as it arrives, and the one you are reading slides out. */
export default function ControlLayers() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const p = useProgress(ref, ['start end', 'start 0.25']);
  const gap = useTransform(p, (v) => `${(10 + v * 58).toFixed(1)}px`);
  return (
    <div className="layers" ref={ref}>
      <div className="layers-view" aria-hidden="true">
        <motion.div className="layers-stack" style={{ '--gap': gap } as Record<string, unknown>}>
          {controls.map((c, i) => (
            <div key={c.title} className="layer-at" style={{ transform: `translateZ(calc(var(--gap) * ${2 - i}))` }}>
              <motion.div
                className={`layer${i === active ? ' is-on' : ''}`}
                animate={{ x: i === active ? 74 : 0, y: i === active ? 74 : 0 }}
                transition={{ type: 'spring', stiffness: 150, damping: 19 }}
              >
                {FACES[i]}
                <i className="side side-a" />
                <i className="side side-b" />
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
      <ul className="layers-list">
        {controls.map((c, i) => (
          <motion.li
            key={c.title}
            className={i === active ? 'is-on' : ''}
            viewport={{ margin: '-42% 0px -42% 0px' }}
            onViewportEnter={() => setActive(i)}
          >
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <p className="controls-note">
              <strong>Good to know:</strong> {c.note}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
