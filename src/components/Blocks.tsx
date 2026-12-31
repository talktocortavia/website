import type { ReactNode } from 'react';
import { Words } from './motion';

/** A list with a rule above each entry. */
export function RuledList({ items }: { items: { title: string; text: string }[] }) {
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

/** Page title and introduction. */
export function PageTop({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="top">
      <div className="container">
        <h1 className="top-title"><Words text={title} load /></h1>
        <p className="top-lead">{children}</p>
      </div>
    </section>
  );
}

/** Green closing band with one button. */
export function PageEnd({ title, text, button, href }: { title: string; text: string; button: string; href: string }) {
  return (
    <section className="home-end page-end" aria-labelledby="end-h">
      <div className="container">
        <h2 id="end-h">{title}</h2>
        <div className="home-end-row">
          <p>{text}</p>
          <a className="btn home-end-btn" href={href}>
            {button}
          </a>
        </div>
      </div>
    </section>
  );
}
