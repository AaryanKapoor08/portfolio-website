import { plannedFeatures, type PlannedFeature } from './inProgress';

export type ProjectCategory = 'Main Projects' | 'Hackathons & Team';

export interface Project {
  id: string;
  name: string;
  date: string;
  /** Award, event or course the project belongs to. */
  context?: string;
  description: string;
  category: ProjectCategory;
  techStack: string[];
  highlights: string[];
  /** Status and wording live in ./inProgress.ts. */
  planned?: PlannedFeature[];
  demoUrl?: string;
  githubUrl?: string;
}

// Wording, dates and awards follow the resume. Update both together.
export const projects: Project[] = [
  {
    id: 'guardrail-gateway',
    name: 'Guardrail Gateway',
    date: 'October 2026',
    context: '2nd Place, SnapTrade Hackathon',
    category: 'Main Projects',
    description: 'A safety layer that lets Claude propose stock trades but never place them.',
    techStack: ['TypeScript', 'Hono', 'PostgreSQL', 'MCP'],
    highlights: [
      'Checks every order against 16 policy rules and needs the user’s approval before it runs as a simulated trade',
      'Re-checks the rules at approval inside a database lock, so two simultaneous approvals cannot both slip under the daily limit',
      'Records every action in an audit log',
    ],
    githubUrl: 'https://github.com/AaryanKapoor08/guardrail-gateway',
  },
  {
    id: 'dolos',
    name: 'Dolos',
    date: 'June 2026',
    category: 'Main Projects',
    description: 'A fraud-detection system that scores transactions and opens investigation cases.',
    techStack: ['Java 21', 'Spring Boot', 'Kafka', 'Neo4j', 'Docker'],
    highlights: [
      'Reads transactions from Kafka, scores them with rules, and opens a case when the score is high enough',
      'Uses a Neo4j graph of accounts and transfers to detect rings, where money passes through several accounts and returns to the first',
    ],
    githubUrl: 'https://github.com/AaryanKapoor08/dolos',
  },
  {
    id: 'promptgod',
    name: 'PromptGod',
    date: 'March 2026 - Present',
    category: 'Main Projects',
    description: 'A published Chrome extension that rewrites prompts inside ChatGPT, Claude, Gemini and Perplexity.',
    techStack: ['TypeScript', 'Chrome Extensions (Manifest V3)'],
    highlights: [
      'Puts the rewritten prompt straight back into the chat box',
      'Rejects bad rewrites, such as near-copies or dropped instructions',
    ],
    demoUrl: 'https://chromewebstore.google.com/detail/promptgod/cohbligncfolnlncmobbelfjiehlpijo',
    githubUrl: 'https://github.com/AaryanKapoor08/promptgod',
  },
  {
    id: 'whis',
    name: 'whis',
    date: 'September 2026',
    category: 'Main Projects',
    description: 'A voice assistant that runs a Windows 11 PC by speech and answers calls on a real phone number.',
    techStack: ['Python', 'faster-whisper', 'Playwright', 'Windows UI Automation'],
    highlights: [
      'Opens apps, clicks, types and browses from plain speech',
      'Asks for a spoken yes before any action that saves, closes, or submits something',
    ],
    planned: [plannedFeatures.whisLocalModel],
    githubUrl: 'https://github.com/AaryanKapoor08/whis',
  },
  {
    id: 'loopd',
    name: 'loopd',
    date: 'June 2026',
    category: 'Main Projects',
    description: 'A tool that monitors AI coding agents from one dashboard and stops runaway runs.',
    techStack: ['Rust', 'TypeScript', 'SQLite'],
    highlights: [
      'Follows Claude Code, Codex and custom agent loops in one place',
      'Stops a run that goes over budget, repeats the same action, keeps failing, or makes no progress',
    ],
    planned: [plannedFeatures.loopdNpmPackage, plannedFeatures.loopdSdk],
    githubUrl: 'https://github.com/AaryanKapoor08/loopd',
  },
  {
    id: 'shorecheck',
    name: 'ShoreCheck',
    date: 'September 2026',
    context: 'Best Student Team, Anthropic Halifax Hackathon',
    category: 'Hackathons & Team',
    description: 'A Halifax beach water-quality dashboard, built with a teammate.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Sentinel-2'],
    highlights: [
      'Combines lab samples, weather data and satellite imagery',
      'Tested its bloom trigger on 647 satellite readings and showed users openly that it had no real predictive value',
    ],
    demoUrl: 'https://shorecheck-five.vercel.app',
    githubUrl: 'https://github.com/PriyanArora/shorecheck',
  },
  {
    id: 'medbuddy',
    name: 'MedBuddy',
    date: 'September 2025',
    context: 'Winner, Google Developer Groups Hackathon',
    category: 'Hackathons & Team',
    description: 'A voice-enabled medication assistant.',
    techStack: ['Next.js', 'Express', 'Groq'],
    highlights: [
      'Takes a spoken or typed message and reads its answer aloud',
      'Shows a medication checklist beside the conversation',
    ],
    githubUrl: 'https://github.com/AaryanKapoor08/medbuddy',
  },
  {
    id: 'keepline',
    name: 'Keepline',
    date: 'September 2026',
    context: 'HackAtlantic 2026',
    category: 'Hackathons & Team',
    description: 'A company-memory tool that answers questions from Slack, email, and ticket history.',
    techStack: ['Python', 'FastAPI', 'Next.js', 'SQLite'],
    highlights: [
      'Links every answer to the original messages',
      'Flags knowledge held by only one person',
    ],
    demoUrl: 'https://keepline.vercel.app',
    githubUrl: 'https://github.com/AaryanKapoor08/keepline',
  },
  {
    id: 'fluo',
    name: 'Fluo',
    date: 'May 2026',
    context: 'Dual-Use Technology Hackathon, UNB',
    category: 'Hackathons & Team',
    description: 'A defence procurement workflow demo, built in 48 hours.',
    techStack: ['Next.js', 'Solidity', 'Hardhat'],
    highlights: [
      'Checks vendor risk and blocks the workflow when a vendor is flagged',
      'Writes procurement events to a blockchain audit ledger',
    ],
    githubUrl: 'https://github.com/AaryanKapoor08/fluo',
  },
  {
    id: 'auctus',
    name: 'Auctus',
    date: 'January 2026',
    context: 'Fredericton Ideation Boost Camp 2026',
    category: 'Hackathons & Team',
    description: 'A Canadian funding-discovery platform, pitched and shipped as an MVP in 48 hours.',
    techStack: ['Next.js', 'Supabase'],
    highlights: ['Helps businesses, students and professors find funding that fits their profile'],
    demoUrl: 'https://auctus-five.vercel.app/',
    githubUrl: 'https://github.com/AaryanKapoor08/auctus',
  },
  {
    id: 'tripwire',
    name: 'Tripwire',
    date: 'Fall 2026',
    context: 'Team Lead, Information Security Coursework, UNB',
    category: 'Hackathons & Team',
    description: 'A login system that asks for extra proof when a sign-in looks risky.',
    techStack: ['Python', 'Flask', 'SQLite'],
    highlights: [
      'Scores each sign-in by location, device, and failed attempts',
      'Asks for an authenticator code or passkey when the score is high',
    ],
    githubUrl: 'https://github.com/AaryanKapoor08/team20',
  },
];
