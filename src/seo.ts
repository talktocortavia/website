import { SITE } from './data/site';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}

const HOME: PageMeta = {
  path: '/',
  title: `${SITE.name} — ${SITE.tagline}`,
  description:
    'Cortavia helps owner-run businesses in India use ChatGPT, Claude, Gemini and Copilot with the right accounts, clear rules and regular checks. Start with an AI Safety Check.',
};

const PAGES: PageMeta[] = [
  HOME,
  {
    path: '/use-cases/',
    title: `Use cases: safer ways to ask AI — ${SITE.name}`,
    description:
      'Nine everyday jobs from accounts, HR and sales. See a risky message to an AI tool, then a safer way to ask for the same thing.',
  },
  {
    path: '/services/',
    title: `Services — ${SITE.name}`,
    description:
      'An AI Safety Check, then only the help you need: company accounts and settings, training for each team, and monthly care.',
  },
  {
    path: '/careers/',
    title: `Careers — ${SITE.name}`,
    description:
      'Help business owners take charge of AI. See the open role at Cortavia, a fully online company, and how to apply.',
  },
  {
    path: '/about/',
    title: `About and contact — ${SITE.name}`,
    description:
      'Cortavia puts your team’s AI use under control. Meet the founder, see who holds which data, and write to contact@cortavia.in.',
  },
];

export const NOT_FOUND: PageMeta = {
  path: '/404',
  title: `Page not found — ${SITE.name}`,
  description: 'That page could not be found.',
  noindex: true,
};

export function allPages(): PageMeta[] {
  return PAGES;
}

function normalise(pathname: string): string {
  if (pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

export function metaFor(pathname: string): PageMeta {
  const p = normalise(pathname);
  return PAGES.find((m) => normalise(m.path) === p) ?? NOT_FOUND;
}
