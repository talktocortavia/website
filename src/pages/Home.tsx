import BossGame from '../components/BossGame';
import CheckScene from '../components/CheckScene';
import ControlLayers from '../components/ControlLayers';
import EndBand from '../components/EndBand';
import Hero from '../components/Hero';
import Products from '../components/Products';
import Questions from '../components/Questions';
import StoryScene from '../components/StoryScene';
import { Words } from '../components/motion';
import { SITE, mailto } from '../data/site';
import { checkQuestions } from '../data/home';

const BOOK = mailto('AI Safety Check');

export default function Home() {
  return (
    <>
      <Hero />
      <div className="cover" id="cover">
        <StoryScene />
      <section id="check" className="check home-anchor" aria-labelledby="check-h">
        <div className="container">
          <h2 id="check-h" className="big">
            <Words text="Start with the AI Safety Check" />
          </h2>
          <p className="home-intro">
            We talk to your teams, look at the tools they use, and show you what to fix, in order.
          </p>
          <CheckScene />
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
          <ControlLayers />
        </div>
      </section>

      <section className="section" aria-labelledby="questions-h">
        <div className="container home-two">
          <h2 id="questions-h" className="h2">
            <Words text="Questions owners ask" />
          </h2>
          <Questions />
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

      <EndBand>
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
      </EndBand>
      </div>
    </>
  );
}
