import { useRef, type CSSProperties } from 'react';
import { motion, useMotionValue, useTransform, type MotionValue } from 'motion/react';
import { useCalm } from './calm';
import { Piece, mixPose, seg, useMedia, usePointer, useProgress, type Pose } from './depth';

const STORY: { line: string; more?: string }[] = [
  { line: 'Your team is already using AI' },
  { line: 'Everyone has their own account, and nobody has rules' },
  { line: 'Client details slip out, and work gets done twice' },
  {
    line: 'Cortavia puts it in order',
    more: 'Company accounts, a one-page policy, a clear view for you, and a team that uses AI well.',
  },
];
const LAST = STORY.length - 1;

/** Holds on each step, then moves to the next: blends the two nearest poses. */
function along(poses: Pose[]) {
  return (p: number) => {
    const at = Math.min(LAST, Math.max(0, p * LAST));
    const i = Math.min(LAST - 1, Math.floor(at));
    return mixPose(poses[i], poses[i + 1], seg(at - i, 0.28, 0.78));
  };
}

// Six chats, four moments each: in use, in six different accounts, leaking, in order.
// x and y are hundredths of the scene's width, measured from its centre.
const COL = [-25, 0, 25];
const inOrder = (i: number): Pose => ({ x: COL[i % 3], y: i < 3 ? -7 : 13, z: 42 });
const CHATS: { who: string; team: string; text: string; account: string; poses: Pose[] }[] = [
  { who: 'Neha', team: 'Accounts', text: 'Find the mismatch in this register', account: 'Free account', poses: [{ x: -28, y: -19, z: -60, ry: 12 }, { x: -30, y: -26, z: 90, ry: 30, rz: -11 }, { x: -33, y: -23, z: -120, ry: 24, rz: -6 }, inOrder(0)] },
  { who: 'Farah', team: 'HR', text: 'Shortlist these CVs for me', account: 'Personal login', poses: [{ x: 1, y: -24, z: 40, ry: -4 }, { x: 8, y: -30, z: -230, ry: -28, rz: 9 }, { x: 4, y: -28, z: -200, ry: -14, rz: 5 }, inOrder(1)] },
  { who: 'Arjun', team: 'Sales', text: 'Write a reply to this buyer', account: 'Phone app', poses: [{ x: 29, y: -15, z: -40, ry: -14 }, { x: 36, y: -12, z: 130, ry: -34, rz: 13 }, { x: 30, y: -16, z: 20, ry: -20, rz: 6 }, inOrder(2)] },
  { who: 'Vikram', team: 'Accounts', text: 'Is this email genuine?', account: 'Free account', poses: [{ x: -26, y: 12, z: 50, ry: 10 }, { x: -24, y: 8, z: -260, ry: 38, rz: 14 }, { x: -31, y: 9, z: -60, ry: 18, rz: 7 }, inOrder(3)] },
  { who: 'Meena', team: 'HR', text: 'Draft the leave policy reply', account: 'Old trial', poses: [{ x: 3, y: 7, z: 110, ry: 2 }, { x: -3, y: 23, z: 170, ry: -18, rz: -12 }, { x: -2, y: 5, z: 60, ry: -4, rz: -4 }, inOrder(4)] },
  { who: 'Rohan', team: 'Sales', text: 'Write a reply to this buyer', account: 'Personal login', poses: [{ x: 30, y: 17, z: -20, ry: -12 }, { x: 31, y: 27, z: -130, ry: 26, rz: -14 }, { x: 34, y: -10, z: 90, ry: -20, rz: 10 }, inOrder(5)] },
];

const gone: Pose = { o: 0, s: 0.5 };
const LEAKS: { text: string; from: [number, number]; to: Pose }[] = [
  { text: 'Client list', from: [-30, 9], to: { x: -25, y: 26, z: 330, rz: -12, ry: 20 } },
  { text: 'Salary sheet', from: [0, 5], to: { x: 4, y: 27, z: 380, rz: 6, ry: -8 } },
  { text: 'Real cost price', from: [30, -14], to: { x: 32, y: 20, z: 300, rz: 12, ry: -24 } },
  { text: 'Bank details', from: [-33, -23], to: { x: -33, y: -4, z: 250, rz: 9, ry: 30 } },
];

function World({ p }: { p: MotionValue<number> }) {
  const { px, py } = usePointer();
  const turn = useTransform([p, px, py], ([v, x, y]: number[]) => {
    const order = seg(v, 0.76, 0.93);
    return `rotateX(${(order * 30 - y * 4).toFixed(2)}deg) rotateY(${((1 - order) * (v * 16 - 8) + x * 6).toFixed(2)}deg) rotateZ(${(-order * 9).toFixed(2)}deg)`;
  });
  return (
    <div className="world" role="img" aria-label="Six staff members' AI chats: first scattered, then in different personal accounts, then leaking client details, then lined up inside one company account with an AI policy">
      <motion.div className="world-in" style={{ transform: turn }} aria-hidden="true">
        <Piece p={p} unit="cqw" className="tray" at={along([{ z: -500, y: 30, o: 0 }, { z: -500, y: 30, o: 0 }, { z: -420, y: 24, o: 0 }, { y: 1, z: -30 }])}>
          <b>Company account</b>
        </Piece>
        <Piece p={p} unit="cqw" className="policy" at={along([{ x: -20, y: -60, z: 300, o: 0 }, { x: -20, y: -60, z: 300, o: 0 }, { x: -20, y: -52, z: 300, o: 0 }, { x: -25, y: -25, z: 96 }])}>
          <b>AI policy</b>
          <i />
          <i />
          <i />
        </Piece>
        <Piece p={p} unit="cqw" className="policy is-view" at={along([{ x: 30, y: -60, z: 300, o: 0 }, { x: 30, y: -60, z: 300, o: 0 }, { x: 30, y: -52, z: 300, o: 0 }, { x: 22, y: -25, z: 150 }])}>
          <b>Your view</b>
          <span>
            {[40, 70, 52, 88, 64].map((h) => (
              <i key={h} style={{ height: `${h}%` }} />
            ))}
          </span>
        </Piece>
        {CHATS.map((c, i) => (
          <Piece key={c.who} p={p} unit="cqw" className="chat-at" at={along(c.poses)}>
            <div className="chat" style={{ '--i': i } as CSSProperties}>
              <p>
                <i>{c.who[0]}</i>
                <b>{c.who}</b>
                <small>{c.team}</small>
              </p>
              <p className="chat-text">{c.text}</p>
              <Tag p={p}>{c.account}</Tag>
            </div>
          </Piece>
        ))}
        {LEAKS.map((l) => (
          <Piece
            key={l.text}
            p={p}
            unit="cqw"
            className="leak"
            at={along([
              { ...gone, x: l.from[0], y: l.from[1] },
              { ...gone, x: l.from[0], y: l.from[1] },
              l.to,
              { ...gone, x: l.from[0] * 0.8, y: l.from[1] * 0.5, z: 60 },
            ])}
          >
            {l.text}
          </Piece>
        ))}
      </motion.div>
    </div>
  );
}

function Tag({ p, children }: { p: MotionValue<number>; children: string }) {
  const own = useTransform(p, (v) => seg(v, 0.1, 0.26) * (1 - seg(v, 0.78, 0.9)));
  const company = useTransform(p, (v) => seg(v, 0.84, 0.95));
  return (
    <span className="chat-tag">
      <motion.em style={{ opacity: own }}>{children}</motion.em>
      <motion.em className="is-ours" style={{ opacity: company }}>
        Company login
      </motion.em>
    </span>
  );
}

function Line({ index, p }: { index: number; p: MotionValue<number> }) {
  const at = (v: number) => v * LAST - index;
  const opacity = useTransform(p, (v) => {
    const d = at(v);
    if ((index === 0 && d < 0) || (index === LAST && d > 0)) return 1;
    return 1 - seg(Math.abs(d), 0.3, 0.52);
  });
  const transform = useTransform(p, (v) => {
    const d = Math.max(-1, Math.min(1, at(v)));
    return `translateY(${(-d * 70).toFixed(1)}px) rotateX(${(d * 50).toFixed(1)}deg)`;
  });
  return (
    <motion.li className="scene-step" style={{ opacity, transform }}>
      <h2>{STORY[index].line}</h2>
      {STORY[index].more && <p>{STORY[index].more}</p>}
    </motion.li>
  );
}

function StillWorld({ step }: { step: number }) {
  return <World p={useMotionValue(step / LAST)} />;
}

const NOTE = 'How it usually goes in an owner-run business. A typical case, not a real client.';

/** One cast of messages, rearranged by scroll. Without animation, or in a very short window, a plain list. */
export default function StoryScene() {
  const ref = useRef<HTMLElement>(null);
  const calm = useCalm();
  const short = useMedia('(max-height: 559px)');
  const p = useProgress(ref, ['start start', 'end end']);
  if (calm || short)
    return (
      <section id="story" className="scene is-list" ref={ref} aria-label="How it usually goes">
        <div className="container">
          <p className="scene-note">{NOTE}</p>
          <ol>
            {STORY.map((s, i) => (
              <li key={s.line}>
                <StillWorld step={i} />
                <div>
                  <h2>{s.line}</h2>
                  {s.more && <p>{s.more}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  return (
    <section id="story" className="scene" ref={ref} aria-label="How it usually goes">
      <div className="scene-pin">
        <World p={p} />
        <div className="container scene-words">
          <p className="scene-note">{NOTE}</p>
          <ol>
            {STORY.map((s, i) => (
              <Line key={s.line} index={i} p={p} />
            ))}
          </ol>
          <div className="scene-bar" aria-hidden="true">
            <motion.i style={{ scaleX: p }} />
          </div>
        </div>
      </div>
    </section>
  );
}
