import { useRef, type ReactNode } from 'react';
import DeepField from './DeepField';
import { Piece, seg, usePointer, useProgress } from './depth';

/** The last band: the same space as the opening screen, and the words arrive from deep inside it. */
export default function EndBand({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const p = useProgress(ref, ['start end', 'end end']);
  const { px, py } = usePointer();
  return (
    <section className="home-end" aria-labelledby="end-h" ref={ref}>
      <DeepField travel={p} px={px} py={py} count={60} />
      <Piece p={p} className="container" at={(v) => ({ z: -700 * (1 - seg(v, 0.1, 1)), rx: 22 * (1 - seg(v, 0.1, 1)), o: seg(v, 0.05, 0.6) })}>
        {children}
      </Piece>
    </section>
  );
}
