export interface Role {
  id: string;
  title: string;
  type: string;
  summary: string;
  doing: string[];
  looking: string[];
}

// Edit or add roles here and the page updates.
export const roles: Role[] = [
  {
    id: 'marketing-intern',
    title: 'Marketing Intern',
    type: 'Internship, remote (India or global)',
    summary: 'Help us explain, in plain language, how a business can use AI without losing control of it.',
    doing: [
      'Write posts and guides that help owners and their teams use AI safely.',
      'Help run our presence on LinkedIn, X and industry forums.',
      'Help us reach owners of small and mid-sized businesses.',
      'Find out how these businesses use AI today and what worries them.',
    ],
    looking: [
      'You are curious about AI and like telling stories.',
      'You write and edit English well.',
      'You know LinkedIn and basic design tools such as Canva or Figma.',
      'You start things yourself and want to learn.',
    ],
  },
];

export const perks = [
  { title: 'Remote and flexible', text: 'We are an online company and work with people wherever they are.' },
  { title: 'Feedback on real work', text: 'You work on things we use, and hear what is good and what isn’t.' },
  { title: 'A certificate', text: 'You receive a certificate when you complete the internship.' },
];
