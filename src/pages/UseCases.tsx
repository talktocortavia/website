import { useRef, useState } from 'react';
import { PageEnd, PageTop } from '../components/Blocks';
import { mailto } from '../data/site';
import { TEAMS, jobs, rules } from '../data/useCases';

/** Shows a message with its [bracketed] words marked. */
function Message({ text, safer }: { text: string; safer: boolean }) {
  return (
    <p className="ask-message">
      {text
        .split(/(\[[^\]]+\])/)
        .filter(Boolean)
        .map((part, i) =>
          part.startsWith('[') ? (
            <mark key={i} className={safer ? 'gap' : 'secret'}>
              {part.slice(1, -1)}
            </mark>
          ) : (
            part
          ),
        )}
    </p>
  );
}

function Asks() {
  const [index, setIndex] = useState(0);
  const [safer, setSafer] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const job = jobs[index];

  const pick = (i: number) => {
    setIndex(i);
    setSafer(false);
    // On a phone the message sits below the list, so bring it into view.
    if (window.matchMedia('(max-width: 860px)').matches) panel.current?.scrollIntoView();
  };

  return (
    <div className="container asks">
      <div className="ask-jobs" role="group" aria-label="Choose a job">
        {TEAMS.map((team, t) => (
          <div key={team}>
            <h2>{team}</h2>
            {jobs.map((j, i) =>
              j.team === t ? (
                <button key={j.name} type="button" aria-pressed={i === index} onClick={() => pick(i)}>
                  {j.name}
                </button>
              ) : null,
            )}
          </div>
        ))}
      </div>
      <div className="ask-panel" ref={panel}>
        <div className="ask-modes" role="group" aria-label="Which message to show">
          <button type="button" aria-pressed={!safer} onClick={() => setSafer(false)}>
            What people type
          </button>
          <button type="button" aria-pressed={safer} onClick={() => setSafer(true)}>
            A safer way to ask
          </button>
        </div>
        <div aria-live="polite">
          <Message text={safer ? job.safer : job.risky} safer={safer} />
          <div className="ask-note">
            <p className="ask-note-title">{safer ? 'Still your job' : 'What is wrong here'}</p>
            <p>{safer ? job.still : job.why}</p>
          </div>
        </div>
        <p className="ask-key">
          Dark words should stay out. Green words are gaps you fill in yourself. All made up, not
          real people or clients.
        </p>
      </div>
    </div>
  );
}

export default function UseCases() {
  return (
    <>
      <PageTop title="Same work. Safer message.">
        AI trouble often starts with what someone types. Pick a job, see a risky message, then see a
        safer way to ask for the same thing.
      </PageTop>

      <section className="asks-section" aria-label="Examples">
        <Asks />
      </section>

      <section className="section section-tint" aria-labelledby="rule-h">
        <div className="container">
          <h2 id="rule-h" className="h2">
            A simple rule for any other job
          </h2>
          <p className="home-intro">
            Not sure if something can go into AI? Find it here. We write your own version of this
            list as part of setup.
          </p>
          <div className="rules">
            {rules.map((r) => (
              <div key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.note}</p>
                <ul>
                  {r.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageEnd
        title="Which jobs does your team give to AI?"
        text="The AI Safety Check finds out. Then we build examples like these around your own work."
        button="Book an AI Safety Check"
        href={mailto('AI Safety Check')}
      />
    </>
  );
}
