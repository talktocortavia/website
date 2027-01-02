import { useState } from 'react';
import { motion } from 'motion/react';
import { questions } from '../data/home';

/** Questions owners ask. One opens at a time; the answers stay in the page for search engines. */
export default function Questions() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="asked">
      {questions.map((q, i) => (
        <li key={q.title} className={i === open ? 'is-open' : ''}>
          <h3>
            <button type="button" aria-expanded={i === open} aria-controls={`q-${i}`} onClick={() => setOpen(i === open ? -1 : i)}>
              {q.title}
              <motion.i animate={{ rotate: i === open ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} />
            </button>
          </h3>
          <motion.div
            id={`q-${i}`}
            className="asked-body"
            initial={false}
            animate={{ height: i === open ? 'auto' : 0, opacity: i === open ? 1 : 0, visibility: i === open ? 'visible' : 'hidden' }}
            transition={{ duration: 0.38, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <p>{q.text}</p>
          </motion.div>
        </li>
      ))}
    </ul>
  );
}
