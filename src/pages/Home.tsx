import { useState } from 'react';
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
      <h2 className="boss-title">You’re the boss. Would you allow this?</h2>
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

function RuledList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="ruled">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-two home-two-mid">
          <div>
            <h1 className="home-title">We put your team’s AI use under control</h1>
            <p className="lead">
              ChatGPT, Claude, Gemini and Copilot are already good tools. Cortavia helps owner-run
              businesses in India use them with the right accounts, clear rules and regular checks.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={BOOK}>
                Book an AI Safety Check
              </a>
              <a className="btn btn-ghost" href="#control">
                See what we control
              </a>
            </div>
          </div>
          <BossGame />
        </div>
      </section>

      <section id="check" className="section section-tint home-anchor" aria-labelledby="check-h">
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

      <section id="control" className="section home-anchor" aria-labelledby="control-h">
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

      <section className="section section-tint" aria-labelledby="after-h">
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

      <section id="data" className="section home-anchor" aria-labelledby="data-h">
        <div className="container home-two">
          <h2 id="data-h" className="h2">
            What we see, and what we don’t keep
          </h2>
          <RuledList items={dataPromises} />
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="questions-h">
        <div className="container home-two">
          <h2 id="questions-h" className="h2">
            Questions owners ask
          </h2>
          <RuledList items={questions} />
        </div>
      </section>

      <section id="who" className="section home-anchor" aria-labelledby="who-h">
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
