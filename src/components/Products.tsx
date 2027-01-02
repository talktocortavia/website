import { useRef, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import { motion, useTransform, type MotionValue } from 'motion/react';
import shield from '../assets/app-wall.png';
import { AppWallScreen, FinanceScreen, InventoryScreen, Phone, SynapseScreen, Tablet } from './Devices';
import { Words } from './motion';
import { useCalm } from './calm';
import { Piece, Slab, mixPose, seg, useMedia, useOnScreen, usePointer, useProgress, type Pose } from './depth';

/** Each scene gets `a`: 0 as its panel arrives, 1 when its animation is done. */
type Scene = ComponentType<{ a: MotionValue<number> }>;

const Device = ({ a, at, children }: { a: MotionValue<number>; at: (v: number) => Pose; children: ReactNode }) => (
  <Piece p={a} at={at} className="device-at">
    {children}
  </Piece>
);
const PHONE = '44px';

// Bank messages fly into the phone and become one clear number.
const BANK = [
  ['My bank', '₹2,310 paid by card XX0917', -215, -200, 210],
  ['UPI', '₹7,840 sent from XX4821', -190, 70, 260],
  ['My bank', '₹12,500 debited from XX4821', 250, -230, 160],
  ['My bank', '₹82,000 credited to XX4821', 260, 150, 240],
] as const;
const Finance: Scene = ({ a }) => {
  const spent = useTransform(a, (v) => `₹${Math.round(38450 * seg(v, 0.35, 0.9)).toLocaleString('en-IN')}`);
  return (
    <>
      <Device a={a} at={(v) => ({ ry: -42 + v * 24, rx: 14 - v * 8, rz: 3 - v * 2, y: (1 - v) * 120 })}>
        <Slab radius={PHONE}>
          <Phone label="Illustration of Finance Trail on a phone, showing this month's income and spending">
            <FinanceScreen />
          </Phone>
        </Slab>
        {BANK.map(([from, text, x, y, z], i) => (
          <Piece
            key={text}
            p={a}
            className="bubble"
            at={(v) => {
              const t = seg(v, 0.16 + i * 0.11, 0.5 + i * 0.12);
              return mixPose({ x, y, z, rz: x > 0 ? 6 : -6, ry: x > 0 ? -18 : 18 }, { x: 0, y: -60, z: 12, s: 0.35, o: 0 }, t);
            }}
          >
            <small>{from}</small>
            {text}
          </Piece>
        ))}
        <Piece p={a} className="pop pop-spent" at={(v) => ({ x: 130, y: 130, z: 10 + seg(v, 0.5, 0.95) * 130, s: 0.8 + seg(v, 0.5, 0.95) * 0.2, o: seg(v, 0.45, 0.62) })}>
          <small>Spent this month</small>
          <motion.b>{spent}</motion.b>
        </Piece>
      </Device>
    </>
  );
};

// A real pile of tiles builds up, and the count with it.
const PILE = ['ivory', 'slate', 'mint', 'grey', 'forest', 'clay', 'ivory', 'mint'];
const Inventory: Scene = ({ a }) => {
  const boxes = useTransform(a, (v) => `${Math.round(210 * seg(v, 0.25, 0.95))} boxes`);
  return (
    <>
      <Device a={a} at={(v) => ({ ry: 34 - v * 18, rx: 16 - v * 9, x: 20, y: (1 - v) * 130 - 40, rz: -2 + v })}>
        <Slab radius="28px">
          <Tablet label="Illustration of Inventory Management on a tablet, showing tile stock">
            <InventoryScreen />
          </Tablet>
        </Slab>
      </Device>
      <div className="pile" aria-hidden="true">
        {PILE.map((look, i) => (
          <Piece
            key={i}
            p={a}
            className="pile-tile"
            at={(v) => {
              const t = seg(v, 0.2 + i * 0.07, 0.42 + i * 0.07);
              return { z: i * 19 + (1 - t) * 520, rz: (1 - t) * 50 + (i % 3) * 3 - 3, o: t < 0.02 ? 0 : 1 };
            }}
          >
            <i className={`tile tile-${look}`} />
            <i className="side side-a" />
            <i className="side side-b" />
          </Piece>
        ))}
      </div>
      <Piece p={a} className="pop pop-boxes" at={(v) => ({ z: 190, x: 0, y: (1 - seg(v, 0.3, 0.7)) * 40, o: seg(v, 0.3, 0.5) })}>
        <small>Mint Fleck</small>
        <motion.b>{boxes}</motion.b>
      </Piece>
    </>
  );
};

// Apps try to get online. The wall stops the blocked ones.
const TRAFFIC = [
  { name: 'Torch', ok: false, y: -150, delay: 0 },
  { name: 'Maps', ok: true, y: -60, delay: 1.1 },
  { name: 'Photo editor', ok: false, y: 40, delay: 2.1 },
  { name: 'Email', ok: true, y: 130, delay: 3.1 },
];
const AppWall: Scene = ({ a }) => {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const on = useOnScreen(ref) && !calm;
  return (
    <>
      <Device a={a} at={(v) => ({ x: -150, ry: 44 - v * 20, rx: 10 - v * 5, y: (1 - v) * 120 })}>
        <Slab radius={PHONE}>
          <Phone label="Illustration of App Wall on a phone, showing which apps are blocked">
            <AppWallScreen />
          </Phone>
        </Slab>
      </Device>
      <div ref={ref} className="traffic" aria-hidden="true">
        {TRAFFIC.map((t) => (
          <motion.span
            key={t.name}
            className={`packet${t.ok ? ' is-ok' : ''}`}
            style={{ top: `calc(50% + ${t.y}px)`, z: 60 }}
            initial={false}
            animate={
              on
                ? t.ok
                  ? { x: [0, 190, 430], opacity: [0, 1, 1, 0], scale: [0.7, 1, 1] }
                  : { x: [0, 158, 128, 134], y: [0, 0, 0, 90], opacity: [0, 1, 1, 0], rotate: [0, 0, -9, -24], scale: [0.7, 1, 1, 0.9] }
                : { x: t.ok ? 330 : 132, opacity: 1 }
            }
            transition={on ? { duration: 3.2, delay: t.delay, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' } : { duration: 0 }}
          >
            {t.name}
            <small>{t.ok ? 'Allowed' : 'Blocked'}</small>
          </motion.span>
        ))}
      </div>
      <Piece p={a} className="wall-pane" at={(v) => ({ x: 130, ry: -62 + (1 - v) * 30, y: (1 - seg(v, 0.1, 0.7)) * 320, z: 40, o: seg(v, 0.1, 0.4) })}>
        <img src={shield} alt="" width={72} height={72} />
      </Piece>
    </>
  );
};

// A messy pile of messages sorts itself into groups, and the offers clear away.
const MAIL: [string, number, number, number][] = [
  // text, group, x, y of the mess
  ['Flat 40% off this weekend', 2, -215, -215],
  ['Your parcel is out for delivery', 1, 250, -250],
  ['Your account XX4821 was credited', 0, -200, 20],
  ['Last chance: sale ends tonight', 2, 300, 20],
  ['Delivery tomorrow before noon', 1, -190, 210],
  ['Your card bill is ready', 0, 280, 220],
  ['You have won a voucher', 2, 20, -320],
  ['Parcel reached your city', 1, -60, 300],
  ['₹900 paid by UPI', 0, 150, -170],
];
const GROUPS = ['Bank', 'Delivery', 'Offers'];
const Synapse: Scene = ({ a }) => (
  <>
    <Device a={a} at={(v) => ({ x: 140, ry: -40 + v * 18, rx: 12 - v * 6, y: (1 - v) * 120 })}>
      <Slab radius={PHONE}>
        <Phone label="Illustration of Synapse on a phone, showing a list of messages">
          <SynapseScreen />
        </Phone>
      </Slab>
    </Device>
    <div className="sorted" aria-hidden="true">
      {GROUPS.map((g, i) => (
        <Piece key={g} p={a} className="sorted-name" at={(v) => ({ x: -205, y: -172 + i * 150, z: 130, o: seg(v, 0.55, 0.75) * (i === 2 ? 1 - 0.55 * seg(v, 0.86, 1) : 1) })}>
          {g}
        </Piece>
      ))}
      {MAIL.map(([text, g, x, y], i) => {
        const level = MAIL.slice(0, i).filter((m) => m[1] === g).length;
        const mess: Pose = { x, y, z: ((i * 83) % 260) - 60, rz: ((i * 47) % 40) - 20, ry: x > 0 ? -22 : 22 };
        const neat: Pose = { x: -170 + level * 14, y: -126 + g * 150 + level * 19, z: 90 + level * 26, rz: 0, ry: 8 };
        return (
          <Piece
            key={text}
            p={a}
            className="bubble"
            at={(v) => {
              const pose = mixPose(mess, neat, seg(v, 0.14 + i * 0.03, 0.5 + i * 0.03));
              if (g !== 2) return pose;
              const away = seg(v, 0.84, 1);
              return { ...pose, x: pose.x! - away * 330, rz: -away * 14, o: 1 - away };
            }}
          >
            {text}
          </Piece>
        );
      })}
    </div>
  </>
);

const PRODUCTS: { name: string; line: string; text: string; look: string; scene: Scene }[] = [
  {
    name: 'Finance Trail',
    line: 'See where the money went',
    text: 'Turns your bank, card and UPI messages into a private record of income, spending and upcoming EMIs.',
    look: 'sage',
    scene: Finance,
  },
  {
    name: 'Inventory Management',
    line: 'Know what’s in the warehouse',
    text: 'Stock for tile businesses: sizes, finishes, photos, and every sale and purchase. It works offline, with no account.',
    look: 'green',
    scene: Inventory,
  },
  {
    name: 'App Wall',
    line: 'Choose which apps get online',
    text: 'A firewall that runs on your phone. Block the internet for any app you pick. Your traffic never passes through our servers.',
    look: 'ink',
    scene: AppWall,
  },
  {
    name: 'Synapse',
    line: 'Clear the clutter from your SMS',
    text: 'Groups your messages, helps you find the one you need, and clears the ones you don’t.',
    look: 'paper',
    scene: Synapse,
  },
];

function Panel({ product, index }: { product: (typeof PRODUCTS)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const wide = useMedia('(min-width: 960px) and (min-height: 640px)');
  const calm = useCalm();
  // From the panel's first pixel on screen until the next panel has covered it.
  const p = useProgress(ref, ['start end', 'end end'], 0.6);
  const last = index === PRODUCTS.length - 1;
  const a = useTransform(p, (v) => (calm ? 1 : wide ? (last ? seg(v, 0.2, 0.95) : seg(v, 0.14, 0.58)) : seg(v, 0.3, 0.98)));
  const { px, py } = usePointer();
  const look = useTransform([px, py], ([x, y]: number[]) => `rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`);
  const words = useTransform(a, (v) => (calm || !wide ? 'none' : `translateY(${((1 - v) * 130).toFixed(1)}px)`));
  // Sinks back while the next panel slides over it.
  const sink = useTransform(p, (v) => {
    const t = wide && !calm && !last ? seg(v, 0.64, 1) : 0;
    return `scale(${(1 - t * 0.09).toFixed(4)}) translateY(${(-t * 30).toFixed(1)}px)`;
  });
  const shade = useTransform(p, (v) => (wide && !calm && !last ? seg(v, 0.64, 1) * 0.55 : 0));
  const SceneView = product.scene;
  return (
    <article className="product-track" ref={ref} style={{ '--n': index } as CSSProperties}>
      <motion.div className={`product product-${product.look}`} style={{ transform: sink }}>
        <div className="container">
          <motion.div className="product-words" style={{ transform: words }}>
            <p className="product-name">{product.name}</p>
            <h3>
              <Words text={product.line} />
            </h3>
            <p className="product-text">{product.text}</p>
            <p className="product-note">Drawn from the app’s design, with made-up data</p>
          </motion.div>
          <div className="pd">
            <i className="pd-floor" />
            <motion.div className="pd-world" style={{ transform: look }}>
              <SceneView a={a} />
            </motion.div>
          </div>
        </div>
        <motion.i className="product-shade" style={{ opacity: shade }} />
      </motion.div>
    </article>
  );
}

export default function Products() {
  return (
    <section id="products" className="products" aria-labelledby="products-h">
      <div className="products-top">
        <div className="container">
        <h2 id="products-h" className="big">
          <Words text="Our apps keep your data on your phone" />
        </h2>
        <p className="home-intro">
          We build the way we advise. Four apps, and none of them sends your personal data to us.
        </p>
        </div>
      </div>
      {PRODUCTS.map((p, i) => (
        <Panel key={p.name} product={p} index={i} />
      ))}
    </section>
  );
}
