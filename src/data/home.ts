/** The homepage game: "You're the boss. Would you allow this?" All situations are made up. */
export const TEAMS = ['Accounts', 'HR', 'Sales'] as const;
export const CHOICES = ['Allow it', 'Allow with a rule', 'Stop it'] as const;

export interface Situation {
  team: number;
  /** Index into CHOICES: what Cortavia would do. */
  answer: number;
  text: string;
  why: string;
}

export const situations: Situation[] = [
  {
    team: 0,
    answer: 1,
    text: 'It’s 11 pm, the night before GST filing. Neha pastes your full sales register into her own free AI account to hunt down a ₹1,200 mismatch.',
    why: 'Good idea, wrong account. She does it in the company account, with training off and customer names swapped for codes. She checks the answer before anything is filed.',
  },
  {
    team: 0,
    answer: 2,
    text: '“Urgent. Send ₹3.5 lakh to this new account. I’m in a meeting.” The email has your name on it. Vikram asks AI if it’s genuine. AI says it looks fine.',
    why: 'AI can’t tell who really sent an email. New bank details always get a phone call, to a number you already have.',
  },
  {
    team: 1,
    answer: 1,
    text: 'One opening, 60 CVs. Farah asks AI to pick the best five and reject the rest before lunch.',
    why: 'AI can sort CVs against your must-haves and give reasons. It can’t reject anyone. AI models have been found to favour whoever is listed first, so Farah reads the low-ranked ones too.',
  },
  {
    team: 1,
    answer: 2,
    text: 'Your best engineer resigns. The manager wants to paste six months of their private messages into AI and ask, “Why are they really leaving?”',
    why: 'Private messages stay out, even in a company account. AI would only be guessing. Ask the engineer.',
  },
  {
    team: 2,
    answer: 1,
    text: 'A big buyer wants 40% off. Arjun tells AI your real cost price and asks it to write a clever reply.',
    why: 'In a company account, sharing the cost is a small risk. The bigger one is the reply. Arjun checks that your cost price isn’t sitting in it before he hits send.',
  },
  {
    team: 2,
    answer: 1,
    text: 'Your new website chatbot is a hit. Last night it promised a customer free delivery to Guwahati. You don’t offer free delivery.',
    why: 'It answers only from your approved price and delivery list, and passes the rest to a person. In 2024 a Canadian tribunal made Air Canada pay a passenger after its chatbot gave wrong advice.',
  },
];

export const checkQuestions = [
  { title: 'Which AI tools are your people using?', text: 'Including the free accounts and phone apps nobody told you about.' },
  { title: 'What company data goes into them?', text: 'Client details, salaries, contracts, accounts, and who is sharing what.' },
  { title: 'What should you fix first?', text: 'A short list in order of risk, with the simple fixes at the top.' },
];

/** Vendor facts below were checked on 31 December 2026. Recheck them when plans change. */
export const controls = [
  {
    title: 'Company accounts',
    text: 'We move staff from personal logins to business plans. By default, the business plans of ChatGPT, Claude, Gemini and Microsoft 365 Copilot don’t use your content to train their AI models.',
    note: 'Feedback buttons can be an exception in some tools, so we switch them off where we can and cover them in your policy.',
  },
  {
    title: 'How long chats are kept',
    text: 'We set the shortest period your plan allows and show staff how to delete what they no longer need.',
    note: 'Zero data retention is not a switch in the everyday chat apps. OpenAI and Anthropic offer it mainly to approved customers using their developer services. If you need it, we help you find out whether you qualify.',
  },
  {
    title: 'A one-page AI policy',
    text: 'Plain rules for your business: what is fine, what needs a check, and what never goes into an AI tool.',
    note: 'A policy nobody reads is useless, so we go through it with every team.',
  },
  {
    title: 'Who can use what',
    text: 'The right tools for each person, and access that ends when someone leaves.',
    note: 'How finely you can control access depends on the plan you buy. We tell you before you pay for it.',
  },
  {
    title: 'How well it is used',
    text: 'A regular look at who uses the tools, for what, and which paid seats sit idle.',
    note: 'Some plans let admins read staff chats. We agree the limits with you, and your staff are told.',
  },
];

export const afterCheck = [
  { title: 'Setup', text: 'We put the accounts, settings, access and policy in place, in your company’s name.' },
  { title: 'Training by team', text: 'Accounts, HR and sales each practise on their own kind of work, including when not to use AI.' },
  { title: 'Monthly care', text: 'We check how the tools are used, fix what has slipped, and tell you when a tool changes its terms.' },
];

export const dataPromises = [
  { title: 'We don’t sell you a chatbot of our own', text: 'You use tools you may already know, in accounts that belong to your company.' },
  { title: 'We don’t store your business data', text: 'It stays in your own systems and in the AI tools you choose. Our report describes the kinds of data involved, not the data itself.' },
  { title: 'We may see some of it while we work', text: 'Checking settings or sitting with a team can mean seeing real files or chats. You decide what we can open, we agree it in writing first, and our access ends when the work does.' },
];

export const questions = [
  { title: 'Why not just buy a business plan ourselves?', text: 'You can, and for a small team that may be enough. We help with the parts a plan doesn’t do for you: choosing the right one, setting it up, writing the rules and getting people to follow them.' },
  { title: 'Should I just ban AI in my office?', text: 'You can, but people may keep using it on their phones, where you can’t see it. A company account with clear rules is easier to manage.' },
  { title: 'Does India’s data law affect this?', text: 'If you hold personal data in digital form, very likely. The main duties under the Digital Personal Data Protection Act start in May 2027. The check shows where AI tools touch personal data, so you can prepare.' },
  { title: 'Is this a full cybersecurity audit?', text: 'No. We cover how your business uses AI. If you need deep security testing or legal sign-off, we will tell you so.' },
];
