import { useState, type ReactNode } from 'react';
import { RuledList } from '../components/Blocks';
import { DataSlipsOut, EveryoneUsesAi, InOrder, NoRules } from '../components/StoryPictures';
import { SITE, mailto } from '../data/site';
import {
  CHOICES,
  TEAMS,
  afterCheck,
  checkQuestions,
  controls,
  dataPromises,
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

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container">
          <h1 className="home-title">We put your team’s AI use under control</h1>
          <p className="top-lead">
            Here is how it usually goes in an owner-run business. This is a typical case, not a real
            client.
          </p>
          <ol className="story">
            {STORY.map((s) => (
              <li key={s.line}>
                <div className="story-step">{s.picture}</div>
                <div className="story-step">
                  <h2>{s.line}</h2>
                  {s.more && <p>{s.more}</p>}
                </div>
              </li>
            ))}
          </ol>
          <div className="actions">
            <a className="btn btn-primary" href={BOOK}>
              Book an AI Safety Check
            </a>
            <a className="btn btn-ghost" href="#control">
              See what we control
            </a>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="boss-h">
        <div className="container home-two home-two-mid">
          <div>
            <h2 id="boss-h" className="h2">
              You’re the boss. Would you allow this?
            </h2>
            <p className="home-intro">
              Six situations from accounts, HR and sales. Make the call, then see what we would do.
            </p>
          </div>
          <BossGame />
        </div>
      </section>

      <section id="check" className="section home-anchor" aria-labelledby="check-h">
        <div className="container home-two">
          <div>
            <h2 id="check-h" className="h2">
              Start with the AI Safety Check
            </h2>
            <p className="home-intro">
              A short review of how your business uses AI today. We talk to your teams, look at the
              tools they use, and tell you in plain language where you stand.
            </p>
            <p className="home-get">
              You get a written report and a call to go through it. We agree the price and dates
              with you before we start.
            </p>
            <a className="btn btn-primary" href={BOOK}>
              Book an AI Safety Check
            </a>
          </div>
          <RuledList items={checkQuestions} />
        </div>
      </section>

      <section id="control" className="section section-tint home-anchor" aria-labelledby="control-h">
        <div className="container">
          <h2 id="control-h" className="h2">
            What “under control” means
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

      <section className="section" aria-labelledby="after-h">
        <div className="container home-two">
          <div>
            <h2 id="after-h" className="h2">
              What happens after the check
            </h2>
            <p className="home-intro">
              You can stop after the report and fix things yourself. If you want us to carry on,
              this is the order we work in.
            </p>
          </div>
          <ol className="trace">
            {afterCheck.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="data" className="section section-tint home-anchor" aria-labelledby="data-h">
        <div className="container home-two">
          <h2 id="data-h" className="h2">
            What we see, and what we don’t keep
          </h2>
          <RuledList items={dataPromises} />
        </div>
      </section>

      <section className="section" aria-labelledby="questions-h">
        <div className="container home-two">
          <h2 id="questions-h" className="h2">
            Questions owners ask
          </h2>
          <RuledList items={questions} />
        </div>
      </section>

      <section id="who" className="section section-tint home-anchor" aria-labelledby="who-h">
        <div className="container home-two">
          <h2 id="who-h" className="h2">
            Who you’ll work with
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
    </>
  );
}
