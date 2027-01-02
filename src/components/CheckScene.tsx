import { useRef } from 'react';
import { motion, useTransform } from 'motion/react';
import { ReportScreen } from './Devices';
import { Piece, seg, useMedia, usePointer, useProgress } from './depth';

/** The sample report: the laptop opens as it arrives, then its two worst findings lift off the screen. */
export default function CheckScene() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useProgress(ref, ['start end', 'end end']);
  const { px, py } = usePointer();
  const k = useMedia('(max-width: 699px)') ? 0.12 : 1;
  const body = useTransform([p, px, py], ([v, x, y]: number[]) => {
    const open = seg(v, 0.1, 0.9);
    return `translateY(${((1 - open) * 60).toFixed(1)}px) rotateX(${(24 - open * 14 - y * 3).toFixed(2)}deg) rotateY(${((1 - open) * -24 + x * 6).toFixed(2)}deg) scale(${(0.82 + open * 0.18).toFixed(3)})`;
  });
  const lid = useTransform(p, (v) => `rotateX(${(-96 + seg(v, 0.12, 0.72) * 92).toFixed(2)}deg)`);
  const glow = useTransform(p, (v) => seg(v, 0.35, 0.85));
  return (
    <div className="laptop-stage" ref={ref}>
      <motion.div
        className="laptop"
        style={{ transform: body }}
        role="img"
        aria-label="Sample Safety Check report on a laptop, listing what to fix first"
      >
        <motion.i className="laptop-glow" style={{ opacity: glow }} />
        <motion.div className="laptop-lid" style={{ transform: lid }} aria-hidden="true">
          <i className="laptop-back" />
          <div className="laptop-screen">
            <div className="window-bar">
              <i />
              <i />
              <i />
            </div>
            <ReportScreen />
          </div>
          <Piece
            p={p}
            className="finding is-first"
            at={(v) => {
              const t = seg(v, 0.68, 0.94);
              return { z: 4 + t * 120, x: t * -150 * k, y: t * -6, rz: t * -2, o: seg(v, 0.64, 0.74) };
            }}
          >
            <b>Client list pasted into a free app</b>
            <em>Fix first</em>
          </Piece>
          <Piece
            p={p}
            className="finding is-second"
            at={(v) => {
              const t = seg(v, 0.76, 1);
              return { z: 4 + t * 190, x: t * 90 * k, y: t * 40, rz: t * 2, o: seg(v, 0.72, 0.82) };
            }}
          >
            <b>Nine people using personal accounts</b>
            <em>Fix first</em>
          </Piece>
        </motion.div>
        <div className="laptop-deck" aria-hidden="true">
          <i className="laptop-keys" />
          <i className="laptop-pad" />
          <i className="laptop-lip" />
        </div>
      </motion.div>
    </div>
  );
}
