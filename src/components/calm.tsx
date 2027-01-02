import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

/**
 * Animations follow the visitor's system setting until they choose for themselves.
 * `calm` means no animation: every scene is drawn in its finished state.
 */
const KEY = 'cortavia-motion';
const QUERY = '(prefers-reduced-motion: reduce)';
const listeners = new Set<() => void>();
let choice: string | null | undefined;

function saved() {
  if (choice === undefined) {
    try {
      choice = window.localStorage.getItem(KEY);
    } catch {
      choice = null;
    }
  }
  return choice;
}
function choose(value: 'on' | 'off') {
  choice = value;
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* private window: the choice lasts for this visit */
  }
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  const mq = window.matchMedia(QUERY);
  listeners.add(l);
  mq.addEventListener('change', l);
  return () => {
    listeners.delete(l);
    mq.removeEventListener('change', l);
  };
}
const isCalm = () => (saved() ? saved() === 'off' : window.matchMedia(QUERY).matches);
const isUnasked = () => !saved() && window.matchMedia(QUERY).matches;

const Calm = createContext(false);
export const useCalm = () => useContext(Calm);

export function CalmProvider({ children }: { children: ReactNode }) {
  const calm = useSyncExternalStore(subscribe, isCalm, () => false);
  useEffect(() => {
    document.documentElement.classList.toggle('calm', calm);
  }, [calm]);
  return (
    <Calm.Provider value={calm}>
      <MotionConfig reducedMotion={calm ? 'always' : 'never'}>{children}</MotionConfig>
    </Calm.Provider>
  );
}

/** Shown only when the visitor's system has turned animations off, so the page explains why it is still. */
export function MotionNotice() {
  const show = useSyncExternalStore(subscribe, isUnasked, () => false);
  const [closed, setClosed] = useState(false);
  if (!show || closed) return null;
  return (
    <div className="motion-notice" role="region" aria-label="Animations">
      <p>Your device asks websites to turn animations off, so this page is still.</p>
      <button type="button" onClick={() => choose('on')}>
        Play animations
      </button>
      <button type="button" className="is-quiet" onClick={() => setClosed(true)}>
        Keep them off
      </button>
    </div>
  );
}

export function MotionSwitch() {
  const calm = useCalm();
  return (
    <button type="button" className="motion-switch" onClick={() => choose(calm ? 'on' : 'off')}>
      {calm ? 'Turn animations on' : 'Turn animations off'}
    </button>
  );
}
