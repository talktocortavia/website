import { useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { RuledList } from '../components/Blocks';
import {
  AppWallScreen,
  FinanceScreen,
  InventoryScreen,
  Laptop,
  Phone,
  ReportScreen,
  SynapseScreen,
  Tablet,
} from '../components/Devices';
import NeuralBackground from '../components/NeuralBackground';
import { Reveal, Words } from '../components/motion';
import { DataSlipsOut, EveryoneUsesAi, InOrder, NoRules } from '../components/StoryPictures';
import { SITE, mailto } from '../data/site';
import {
  CHOICES,
  TEAMS,
  checkQuestions,
  controls,
  questions,
  situations,
} from '../data/home';

const BOOK = mailto('AI Safety Check');

function BossGame() {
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
          </button>
        ))}
      </div>
      <p className="boss-scene">{now.text}</p>
      <div className="boss-choices" role="group" aria-label="Your decision">
        {CHOICES.map((name, c) => (
          <button key={name} type="button" aria-pressed={c === choice} onClick={() => setChoice(c)}>
            {name}
          </button>
        ))}
      </div>
      <div className="boss-answer" aria-live="polite">
        <p className="boss-verdict">
          {choice === null
            ? 'Make the call.'
            : choice === now.answer
              ? `We’d say the same: ${ours}.`
              : `We’d say: ${ours}.`}
        </p>
        <p>{choice === null ? 'Pick an answer and see what we would do.' : now.why}</p>
      </div>
      <button type="button" className="boss-next" onClick={() => go((index + 1) % situations.length)}>
        Try the next one
      </button>
      <p className="boss-note">Made-up situations, not real people or clients.</p>
    </div>
  );
}

const STORY: { picture: ReactNode; line: string; more?: string }[] = [
  { picture: <EveryoneUsesAi />, line: 'Your team is already using AI' },
  { picture: <NoRules />, line: 'Everyone has their own account, and nobody has rules' },
  { picture: <DataSlipsOut />, line: 'Client details slip out, and work gets done twice' },
  {
    picture: <InOrder />,
    line: 'Cortavia puts it in order',
    more: 'Company accounts, a one-page policy, a clear view for you, and a team that uses AI well.',
  },
];

/** The first screen. It stays pinned while the page slides up over it, and its words sink away. */
function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const gone = useTransform(scrollY, (y) =>
    typeof window === 'undefined' ? 0 : Math.min(1, y / window.innerHeight),
  );
  const opacity = useTransform(gone, [0.15, 0.75], [1, 0]);
  const scale = useTransform(gone, [0, 1], [1, 0.88]);
  const y = useTransform(gone, [0, 1], [0, -90]);
  const filter = useTransform(gone, [0.1, 0.8], ['blur(0px)', 'blur(10px)']);
  return (
    <section className="stage">
      <NeuralBackground inside />
      <motion.div className="container stage-in" style={reduce ? undefined : { opacity, scale, y, filter }}>
        <h1>
          <Words text={SITE.tagline} load />
        </h1>
        <div className="stage-row">
          <div>
            <p className="stage-what">We put your team’s AI use under control.</p>
            <p className="stage-how">
              The right accounts, clear rules and regular checks for owner-run businesses, in the AI
              tools you choose.
            </p>
          </div>
          <div className="actions">
            <a className="btn btn-light" href={BOOK}>
              Book an AI Safety Check
            </a>
            <a className="btn btn-outline-light" href="#story">
              See how it works
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function SceneStep({ index, progress, children }: { index: number; progress: MotionValue<number>; children: ReactNode }) {
  const last = STORY.length - 1;
  const reduce = useReducedMotion();
  // Each step holds, then hands over to the next one.
  const at = (p: number) => p * last - index;
  const opacity = useTransform(progress, (p) => {
    const d = at(p);
    if ((index === 0 && d < 0) || (index === last && d > 0)) return 1;
    return Math.max(0, Math.min(1, 1 - (Math.abs(d) - 0.3) / 0.2));
  });
  const y = useTransform(progress, (p) => Math.max(-1, Math.min(1, at(p))) * -90);
  return (
    <motion.li className="scene-step" style={reduce ? undefined : { opacity, y }}>
      {children}
    </motion.li>
  );
}

/** The story, told in one pinned scene. With less motion, or a very short window, it is a plain list. */
function Scene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section id="story" className="scene" ref={ref} aria-label="How it usually goes">
      <div className="scene-pin">
        <div className="container">
          <p className="scene-note">
            How it usually goes in an owner-run business. A typical case, not a real client.
          </p>
          <ol>
            {STORY.map((s, i) => (
              <SceneStep key={s.line} index={i} progress={scrollYProgress}>
                <div>{s.picture}</div>
                <div>
                  <h2>{s.line}</h2>
                  {s.more && <p>{s.more}</p>}
                </div>
              </SceneStep>
            ))}
          </ol>
          <div className="scene-bar" aria-hidden="true">
            <motion.i style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckLaptop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0.1, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0.1, 1], [0.78, 1]);
  return (
    <div className="laptop-stage" ref={ref}>
      <motion.div style={reduce ? undefined : { rotateX, scale }}>
        <Laptop label="Sample Safety Check report on a laptop, listing what to fix first">
          <ReportScreen />
        </Laptop>
      </motion.div>
    </div>
  );
}

const PRODUCTS: { slug: string; name: string; line: string; text: string; look: string; device: ReactNode }[] = [
  {
    slug: 'financetrail',
    name: 'Finance Trail',
    line: 'See where the money went',
    text: 'Turns your bank, card and UPI messages into a private record of income, spending and upcoming EMIs.',
    look: 'sage',
    device: (
      <Phone label="Illustration of Finance Trail on a phone, showing this month's spending">
        <FinanceScreen />
      </Phone>
    ),
  },
  {
    slug: 'inventory',
    name: 'Inventory Management',
    line: 'Know what’s in the warehouse',
    text: 'Stock for tile businesses: sizes, finishes, photos, and every sale and purchase. It works offline, with no account.',
    look: 'green',
    device: (
      <Tablet label="Illustration of Inventory Management on a tablet, showing tile stock">
        <InventoryScreen />
      </Tablet>
    ),
  },
  {
    slug: 'appwall',
    name: 'App Wall',
    line: 'Choose which apps get online',
    text: 'A firewall that runs on your phone. Block the internet for any app you pick. Your traffic never passes through our servers.',
    look: 'ink',
    device: (
      <Phone label="Illustration of App Wall on a phone, showing which apps are blocked">
        <AppWallScreen />
      </Phone>
    ),
  },
  {
    slug: 'synapse',
    name: 'Synapse',
    line: 'Clear the clutter from your SMS',
    text: 'Groups your messages, helps you find the one you need, and clears the ones you don’t.',
    look: 'paper',
    device: (
      <Phone label="Illustration of Synapse on a phone, showing grouped messages">
        <SynapseScreen />
      </Phone>
    ),
  },
];

function Products() {
  return (
    <section id="products" className="products" aria-labelledby="products-h">
      <div className="container products-top">
        <h2 id="products-h" className="big">
          <Words text="Our apps keep your data on your phone" />
        </h2>
        <p className="home-intro">
          We build the way we advise. Four apps, and none of them sends your personal data to us.
        </p>
      </div>
      {PRODUCTS.map((p) => (
        <article key={p.slug} className={`product product-${p.look}`}>
          <div className="container">
            <div>
              <p className="product-name">{p.name}</p>
              <h3>
                <Words text={p.line} />
              </h3>
              <p className="product-text">{p.text}</p>
              <Link to={`/${p.slug}/privacy`}>Read its privacy policy</Link>
            </div>
            <Reveal y={90} className="product-device">
              {p.device}
              <p className="product-note">Illustration, not a real screen</p>
            </Reveal>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="cover">
        <Scene />
      <section id="check" className="check home-anchor" aria-labelledby="check-h">
        <div className="container">
          <h2 id="check-h" className="big">
            <Words text="Start with the AI Safety Check" />
          </h2>
          <p className="home-intro">
            We talk to your teams, look at the tools they use, and show you what to fix, in order.
          </p>
          <CheckLaptop />
          <p className="product-note">Made-up sample report</p>
          <ul className="check-asks">
            {checkQuestions.map((q) => (
              <li key={q.title}>
                <h3>{q.title}</h3>
                <p>{q.text}</p>
              </li>
            ))}
          </ul>
          <div className="check-end">
            <p>
              You get a written report and a call to go through it. We agree the price and dates with
              you before we start.
            </p>
            <a className="btn btn-light" href={BOOK}>
              Book an AI Safety Check
            </a>
          </div>
        </div>
      </section>

      <Products />

      <section className="section" aria-labelledby="boss-h">
        <div className="container home-two home-two-mid">
          <div>
            <h2 id="boss-h" className="h2">
              <Words text="You’re the boss. Would you allow this?" />
            </h2>
            <p className="home-intro">
              Six situations from accounts, HR and sales. Make the call, then see what we would do.
            </p>
          </div>
          <BossGame />
        </div>
      </section>

      <section id="control" className="section section-tint home-anchor" aria-labelledby="control-h">
        <div className="container">
          <h2 id="control-h" className="h2">
            <Words text="What “under control” means" />
          </h2>
          <p className="home-intro">
            Five things we set up in the tools you choose, including what each one can’t do.
          </p>
          <ul className="controls">
            {controls.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <p className="controls-note">
                  <strong>Good to know:</strong> {c.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="questions-h">
        <div className="container home-two">
          <h2 id="questions-h" className="h2">
            <Words text="Questions owners ask" />
          </h2>
          <RuledList items={questions} />
        </div>
      </section>

      <section id="who" className="section section-tint home-anchor" aria-labelledby="who-h">
        <div className="container home-two">
          <h2 id="who-h" className="h2">
            <Words text="Who you’ll work with" />
          </h2>
          <div>
            <h3 className="who-name">Suresh Suthar</h3>
            <p className="muted">Founder and CEO</p>
            <p className="home-intro">
              Suresh has led Cortavia since 2022, and holds a master’s degree in data science and a
              bachelor’s honours degree in mathematics.
            </p>
            <p className="who-contact">
              We work fully online. You can write to us at <a href={mailto()}>{SITE.email}</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="home-end" aria-labelledby="end-h">
        <div className="container">
          <h2 id="end-h">{SITE.tagline}</h2>
          <div className="home-end-row">
            <p>
              Tell us how many people you have and which AI tools you think they use. We will reply
              by email with what a check would look like.
            </p>
            <a className="btn home-end-btn" href={BOOK}>
              Book an AI Safety Check
            </a>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
