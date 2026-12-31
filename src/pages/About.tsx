import type { ReactNode } from 'react';
import { PageEnd, RuledList } from '../components/Blocks';
import { SITE, mailto } from '../data/site';

const HOLDERS: { title: string; note: string; items: string[]; icon: ReactNode }[] = [
  {
    title: 'Your company',
    note: 'Holds almost everything',
    items: ['Your business data', 'The AI accounts and passwords', 'The policy, and the final say'],
    icon: (
      <>
        <path d="M10 74V20h60v54M70 40h38v34M4 74h112" />
        <path className="accent" d="M24 34h10M46 34h10M24 48h10M46 48h10M84 54h10" />
        <path d="M34 74V60h12v14" />
      </>
    ),
  },
  {
    title: 'The AI tool you choose',
    note: 'Holds what your team types',
    items: [
      'Chats, for as long as your plan and settings allow',
      'No training on them by default, on the main business plans',
      'Anything staff paste in, so the policy matters',
    ],
    icon: (
      <>
        <path d="M10 10h76a5 5 0 0 1 5 5v32a5 5 0 0 1-5 5H42L26 66V52H10a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" />
        <path className="accent" d="M20 25h56M20 38h36" />
      </>
    ),
  },
  {
    title: 'Cortavia',
    note: 'Holds our own paperwork',
    items: ['Your report and policy drafts', 'Our emails with you', 'No copy of your business data'],
    icon: (
      <>
        <path d="M14 6h50l16 16v52H14z" />
        <path d="M64 6v16h16" />
        <path className="accent" d="M28 36h38M28 48h38M28 60h22" />
      </>
    ),
  },
];

const HOW = [
  { title: 'The simplest fix wins', text: 'Sometimes the right answer is a simple checklist and no AI at all. We will say so.' },
  { title: 'People decide about people', text: 'AI can help sort and draft. Anything that affects someone’s job, pay or record is decided by a person.' },
  { title: 'We look only at what we need', text: 'You choose what we can open, we agree it in writing, and our access ends when the work does.' },
  { title: 'You hear the bad news too', text: 'We tell you what is working, what isn’t, and what we would not do again.' },
];

export default function About() {
  return (
    <>
      <section className="top">
        <div className="container about-top">
          <div>
            <h1 className="top-title">We help owners stay in charge of AI</h1>
            <p className="top-lead">
              Cortavia does one thing. We put your team’s AI use under control, so the business gets
              the help without the mess.
            </p>
          </div>
          <div className="founder">
            <h2>Suresh Suthar</h2>
            <p className="muted">Founder and CEO</p>
            <p className="founder-text">
              Suresh has led Cortavia since 2022, and holds a master’s degree in data science and a
              bachelor’s honours degree in mathematics.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="holds-h">
        <div className="container">
          <h2 id="holds-h" className="h2">
            Who holds what when we work together
          </h2>
          <p className="home-intro">You should never have to wonder where your information went.</p>
          <div className="holders">
            {HOLDERS.map((h) => (
              <div key={h.title}>
                <svg viewBox="0 0 120 80" width="120" height="80" aria-hidden="true">
                  {h.icon}
                </svg>
                <h3>{h.title}</h3>
                <p className="muted">{h.note}</p>
                <ul>
                  {h.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-h">
        <div className="container home-two">
          <h2 id="how-h" className="h2">
            How we work with you
          </h2>
          <RuledList items={HOW} />
        </div>
      </section>

      <PageEnd
        title="Talk to us"
        text="We work fully online and reply by email within 24 hours."
        button={SITE.email}
        href={mailto('Enquiry from cortavia.in')}
      />
    </>
  );
}
