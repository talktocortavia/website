import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lean } from './depth';
import { CHOICES, TEAMS, situations } from '../data/home';

/** "You're the boss": a deck of situations. Answer, and the next card comes up from the pile. */
export default function BossGame() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const now = situations[index];
  const go = (i: number) => {
    setIndex(i);
    setChoice(null);
  };
  const ours = CHOICES[now.answer].toLowerCase();

  return (
    <div className="boss">
      <div className="boss-teams" role="group" aria-label="Choose a team">
        {TEAMS.map((name, t) => (
          <button
            key={name}
            type="button"
            aria-pressed={t === now.team}
            onClick={() => go(situations.findIndex((s) => s.team === t))}
          >
            {name}
            {t === now.team && <motion.i layoutId="boss-team" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          </button>
        ))}
      </div>
      <Lean className="boss-deck" max={6}>
        <i className="boss-under is-third" />
        <i className="boss-under is-second" />
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="boss-scene"
            initial={{ opacity: 0, y: -26, scale: 0.94, z: -70 }}
            animate={{ opacity: 1, y: 0, scale: 1, z: 0, x: 0, rotate: 0, transition: { type: 'spring', stiffness: 240, damping: 25 } }}
            exit={{ x: 420, y: 50, rotate: 17, opacity: 0, zIndex: 3, transition: { duration: 0.42, ease: [0.5, 0, 0.85, 0.4] } }}
          >
            <p>{now.text}</p>
            <AnimatePresence>
              {choice !== null && (
                <motion.span
                  className="boss-stamp"
                  initial={{ scale: 2.3, opacity: 0, rotate: -22 }}
                  animate={{ scale: 1, opacity: 1, rotate: -7 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                  aria-hidden="true"
                >
                  {CHOICES[now.answer]}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </Lean>
      <div className="boss-choices" role="group" aria-label="Your decision">
        {CHOICES.map((name, c) => (
          <motion.button
            key={name}
            type="button"
            aria-pressed={c === choice}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96, y: 1 }}
            onClick={() => setChoice(c)}
          >
            {name}
          </motion.button>
        ))}
      </div>
      <div className="boss-answer" aria-live="polite">
        <motion.div key={`${index}-${choice}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <p className="boss-verdict">
            {choice === null ? 'Make the call.' : choice === now.answer ? `We’d say the same: ${ours}.` : `We’d say: ${ours}.`}
          </p>
          <p>{choice === null ? 'Pick an answer and see what we would do.' : now.why}</p>
        </motion.div>
      </div>
      <button type="button" className="boss-next" onClick={() => go((index + 1) % situations.length)}>
        Try the next one
      </button>
      <p className="boss-note">Made-up situations, not real people or clients.</p>
    </div>
  );
}
