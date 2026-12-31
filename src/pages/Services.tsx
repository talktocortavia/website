import type { ReactNode } from 'react';
import { PageEnd, PageTop, RuledList } from '../components/Blocks';
import { mailto } from '../data/site';

const BOOK = mailto('AI Safety Check');

type Tone = 'dark' | 'line' | 'sage';

function Sheet({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="sheet">
      <p className="sheet-title">{title}</p>
      {children}
      <p className="sheet-note">Made-up sample</p>
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone: Tone }) {
  return (
    <div className="sheet-row">
      <span>{label}</span>
      <span className={`chip chip-${tone}`}>{value}</span>
    </div>
  );
}

function Setting({ label, on }: { label: string; on: boolean }) {
  return (
    <div className="sheet-row">
      <span>{label}</span>
      <span className={`setting${on ? ' is-on' : ''}`}>{on ? 'On' : 'Off'}</span>
    </div>
  );
}

function Part({
  title,
  text,
  get,
  sheet,
  tint,
  children,
}: {
  title: string;
  text: string;
  get: string;
  sheet: ReactNode;
  tint?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`section${tint ? ' section-tint' : ''}`}>
      <div className="container home-two home-two-mid">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="home-intro">{text}</p>
          <p className="part-get">
            <strong>You get:</strong> {get}
          </p>
          {children}
        </div>
        {sheet}
      </div>
    </section>
  );
}

const DONT = [
  { title: 'Sell you our own AI', text: 'You use tools you may already know. If you don’t need a paid plan, we will say so.' },
  { title: 'Keep your business data', text: 'It stays in your systems and in the AI tools you choose. We may see some of it while we work, and we agree that in writing first.' },
  { title: 'Watch your staff in secret', text: 'If you want usage checks, your people are told what is checked and why.' },
  { title: 'Deep security testing or legal sign-off', text: 'We cover how your business uses AI. If you need a security firm or a lawyer, we will tell you.' },
];

export default function Services() {
  return (
    <>
      <PageTop title="Start with one check. Add only what you need.">
        We do one thing: put your team’s AI use under control. It comes in four parts, in this
        order, and you can stop after any of them.
      </PageTop>

      <Part
        tint
        title="AI Safety Check"
        text="We talk to your teams, look at the AI tools they use, and tell you in plain language where you stand."
        get="a written report with the risks in order, and a call to go through it. We agree the price and dates with you before we start."
        sheet={
          <Sheet title="Your report, page one">
            <Row label="Client list pasted into a free app" value="Fix first" tone="dark" />
            <Row label="Nine people using personal accounts" value="Fix first" tone="dark" />
            <Row label="Sales replies sent without a check" value="Add a rule" tone="line" />
            <Row label="Job ads drafted with AI" value="Fine" tone="sage" />
          </Sheet>
        }
      >
        <a className="btn btn-primary part-btn" href={BOOK}>
          Book an AI Safety Check
        </a>
      </Part>

      <Part
        title="Setup"
        text="We help you choose the right business plan, move people off personal logins, and switch on the settings that protect you."
        get="company accounts in your company’s name, sensible settings, and a one-page AI policy."
        sheet={
          <Sheet title="Your company account">
            <Setting label="Company logins for everyone" on />
            <Setting label="Our content used to train AI" on={false} />
            <Setting label="Access ends when someone leaves" on />
            <Row label="How long chats are kept" value="Shortest allowed" tone="sage" />
          </Sheet>
        }
      />

      <Part
        tint
        title="Training by team"
        text="Accounts, HR and sales each practise on their own kind of work, including when not to use AI."
        get="a session for each team, and simple examples they can keep using."
        sheet={
          <Sheet title="Practice for accounts">
            <p className="sheet-task">
              A customer is 45 days late. Write the reminder with AI, without telling it who the
              customer is or what they owe.
            </p>
            <p className="sheet-tip">
              Then fill in the name, amount and date yourself, and check them against the ledger
              before you send it.
            </p>
          </Sheet>
        }
      />

      <Part
        title="Monthly care"
        text="AI tools and teams both change. We check how the tools are used and fix what has slipped."
        get="a short note each month: what we found, what we fixed, and what needs your decision."
        sheet={
          <Sheet title="Your monthly note">
            <Row label="Paid seats nobody used" value="4" tone="line" />
            <Row label="People who left and still had access" value="1, now closed" tone="sage" />
            <Row label="New tool sales asked for" value="Allowed, with a rule" tone="sage" />
            <Row label="A tool changed its terms" value="What it means for you" tone="line" />
          </Sheet>
        }
      />

      <section className="section section-tint" aria-labelledby="dont-h">
        <div className="container home-two">
          <h2 id="dont-h" className="h2">
            What we don’t do
          </h2>
          <RuledList items={DONT} />
        </div>
      </section>

      <PageEnd
        title="Not sure you need any of this?"
        text="Tell us how many people you have and which AI tools you think they use. We will tell you honestly whether a check is worth it."
        button="Email us"
        href={BOOK}
      />
    </>
  );
}
