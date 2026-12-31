/** The Use cases page: a risky message and a safer one for the same job. All examples are made up. */
export const TEAMS = ['Accounts', 'HR', 'Sales'] as const;

export interface Job {
  /** Index into TEAMS. */
  team: number;
  name: string;
  /** Words in [brackets] should stay out of the message. */
  risky: string;
  why: string;
  /** Words in [brackets] are gaps the person fills in. */
  safer: string;
  still: string;
}

export const jobs: Job[] = [
  {
    team: 0,
    name: 'Chase a late payment',
    risky: 'Write a strict reminder to [Mehta Traders]. They owe us [₹4,82,000] since [12 October]. Go easy, [the owner is getting divorced].',
    why: 'AI doesn’t need to know who owes you money to write a good reminder. And someone’s divorce never belongs in it.',
    safer: 'Write a polite but firm payment reminder to a long-standing customer. The invoice is 45 days late. Leave gaps for the [name], [amount] and [date]. Keep it under 80 words.',
    still: 'Fill in the gaps yourself and check them against the ledger before you send it.',
  },
  {
    team: 0,
    name: 'Understand a tax notice',
    risky: 'Here is the [full notice, with our PAN and address]. What should we reply?',
    why: 'The whole notice identifies your business. The question is also too big: AI can sound sure and still be wrong about tax.',
    safer: 'Explain in simple words what this paragraph of a tax notice asks for, and list the papers usually needed: [the paragraph, with names and numbers taken out]',
    still: 'Your accountant decides the reply. AI only helps you understand the question.',
  },
  {
    team: 0,
    name: 'Find where money is going',
    risky: 'This is our [full bank statement]. Which costs can we cut?',
    why: 'A bank statement shows customers, suppliers and salaries. Totals are enough to spot what is growing.',
    safer: 'These are our monthly totals by type of cost: [totals only]. Which three have grown fastest, and what should I ask about each one?',
    still: 'Check the totals against your books, then ask the questions yourself.',
  },
  {
    team: 1,
    name: 'Write a job ad',
    risky: 'Ad for a sales manager. We want a [young man with no family plans]. Pay is ₹9 lakh, but don’t say that [Priya already gets ₹11 lakh].',
    why: 'It asks AI to write an unfair ad, and it gives away a colleague’s salary in the same breath.',
    safer: 'Write a job ad for a sales manager in Pune. Must have: five years in field sales, and good Hindi and English. Don’t mention age, gender or family. Pay: [your range]',
    still: 'Read the ad as if you were the person it might put off. Then post it.',
  },
  {
    team: 1,
    name: 'Give hard feedback',
    risky: '[Sanjay] keeps missing deadlines. He has been [off sick with depression]. Write a warning letter.',
    why: 'Health details are among the most private things you hold. And a warning letter is the wrong first step.',
    safer: 'Help me plan a fair talk with someone who has missed three deadlines. Give me five open questions, and don’t guess at the reason.',
    still: 'Have the talk in person. Get proper advice before any formal warning.',
  },
  {
    team: 1,
    name: 'Answer a leave question',
    risky: '[Meena] needs [surgery next month]. How many days off do we have to give her?',
    why: 'AI hasn’t read your policy, so it will guess. It also didn’t need to hear about Meena’s surgery.',
    safer: 'Using only the leave policy below, explain how sick leave works and quote the line you used. If the policy doesn’t say, tell me: [your policy]',
    still: 'Check the line it quoted, then decide with Meena.',
  },
  {
    team: 2,
    name: 'Follow up after a meeting',
    risky: 'Here is the [recording of our call with Shah Foods]. Write the follow-up and [use the discount we discussed].',
    why: 'Did the client agree to be recorded, or to their words going into an AI tool? A few notes do the same job.',
    safer: 'Turn these notes into a short email with three next steps. Add nothing that isn’t in the notes: [your notes, without names or prices]',
    still: 'Check every promise in the email. If it’s written down, the client will hold you to it.',
  },
  {
    team: 2,
    name: 'Answer “you’re too expensive”',
    risky: 'Our buyer forwarded a [rival’s confidential quote]. Write something that beats it.',
    why: 'That quote wasn’t meant for you, and pasting it somewhere new makes the problem bigger.',
    safer: 'Write a reply to a buyer who says we cost 10% more. Make the case on delivery time and service. Don’t criticise the other company or offer a discount.',
    still: 'Only claim what you can prove. The discount is your decision, not the AI’s.',
  },
  {
    team: 2,
    name: 'Write a proposal',
    risky: 'Take the [proposal we made for Shah Foods, prices included] and change the name to the new client.',
    why: 'One missed name, and your new client is reading your old client’s prices.',
    safer: 'Draft an outline for a two-page proposal to a [type of business] that needs [your service]. Leave gaps for prices and client details.',
    still: 'Add the prices last, and have a second person read it for names.',
  },
];

export const rules = [
  {
    title: 'Go ahead',
    note: 'In your company account.',
    items: ['Drafts with no names in them', 'Explaining a rule or a term', 'Ideas, outlines and checklists', 'Anything already on your website'],
  },
  {
    title: 'Ask first',
    note: 'Someone should agree the rule.',
    items: ['Customer lists and ledgers', 'CVs and interview notes', 'Cost prices and discounts', 'Contracts you have signed'],
  },
  {
    title: 'Keep it out',
    note: 'Whatever account you use.',
    items: ['Passwords and OTPs', 'Aadhaar, PAN and bank details', 'Health or family matters', 'Staff private messages'],
  },
];

/** The 24 pages of the earlier use case library. Their addresses redirect to /use-cases/. */
export const oldUseCaseSlugs = [
  'support-knowledge-assistant',
  'ticket-triage-drafts',
  'branch-policy-qa',
  'invoice-capture',
  'contract-clause-review',
  'onboarding-document-checks',
  'claims-intake-routing',
  'administrative-summaries',
  'demand-forecasting',
  'predictive-maintenance',
  'supplier-risk-monitoring',
  'rubric-based-evaluation',
  'assessment-generation',
  'training-submission-review',
  'interview-notes-support',
  'explainable-shortlisting',
  'attrition-early-warning',
  'approval-workflow-automation',
  'citizen-request-routing',
  'reconciliation-matching',
  'sales-notes-to-crm',
  'catalogue-enrichment',
  'compliance-evidence-reporting',
  'it-helpdesk-self-service',
];
