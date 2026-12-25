import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Section from '@/components/ui/Section';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const listContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const listItem: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const experiences = [
  {
    title: 'Lead Undergraduate Researcher, First Author',
    org: 'University of New Brunswick · Supervisor: Dr. Andrew Fisher',
    date: 'July 2026 - Present',
    link: { to: '/research', label: 'Read about the research' },
    location: 'Fredericton, NB',
    points: [
      'Lead a controlled experiment testing whether splitting work across planner, coder and checker agents makes small local LLMs (Gemma 4 12B, Ministral 3 14B) write better Arduino firmware than a single agent with the same number of attempts.',
      'Built a Python evaluation harness that compiles each program, runs it in a circuit simulator and grades the real pin signals against hidden tests, so a model cannot pass by only printing the right message. Backed by 1,500+ automated tests.',
      'Developed a 52-task benchmark that also tests judgement: some tasks leave out a fact the model should ask for, and some are impossible and should be refused. Completed a two-model pilot; the main study and the paper are in preparation.',
    ],
  },
  {
    title: 'Freelance Web Developer',
    org: 'Hastinapur Metals Pvt. Ltd.',
    date: 'December 2026 - Present',
    location: 'Remote',
    points: [
      'Designed, built and deployed the company’s website as the only developer, using React 19, TypeScript, Vite and Tailwind CSS, hosted on Vercel.',
      'Built a structured enquiry form with input validation.',
      'Wrote the architecture plan for an AI agent that will turn each enquiry into a draft quote for the owner to approve. The agent is planned, not built.',
    ],
  },
  {
    title: 'Open Source Contributor',
    org: 'GirlScript Summer of Code (2026) and CodeSocial (2025)',
    date: '2025 - 2026',
    location: 'Remote',
    points: ['Contributed to community-maintained repositories through two open-source programs.'],
  },
];

const awards = [
  { name: 'Best Student Team', issuer: 'Anthropic Halifax Hackathon', date: 'Sep 2026' },
  { name: 'Winner', issuer: 'Google Developer Groups Hackathon', date: 'Sep 2025' },
  { name: '2nd Place', issuer: 'SnapTrade Hackathon', date: 'Oct 2026' },
];

const certifications = [
  { name: 'Oracle GenAI Certified', issuer: 'Oracle', date: 'Nov 2025' },
  { name: 'Oracle APEX Cloud Developer Certified Professional', issuer: 'Oracle', date: 'Nov 2025' },
  {
    name: 'AI Engineer Agentic Track: The Complete Agent & MCP Course',
    issuer: 'Ed Donner, Udemy',
    date: '2026',
  },
  { name: 'RAG Bootcamp', issuer: 'Udemy', date: 'May 2026' },
];

const Experience: React.FC = () => {
  return (
    <Section id="experience" className="fn-shop">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground font-title">
          Experience
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Work, education, awards, certifications and volunteering.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <motion.div
          className="space-y-8"
          variants={listContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {experiences.map((experience) => (
            <motion.div key={experience.org} variants={listItem}>
            <Card className="border-l-4 border-l-accent bg-card/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-l-[6px] hover:shadow-lg">
              <CardHeader>
                <p className="text-sm text-muted-foreground">
                  {experience.date}
                  {experience.location && ` - ${experience.location}`}
                </p>
                <CardTitle className="font-title text-2xl font-normal">
                  {experience.title}
                </CardTitle>
                <p className="text-sm font-medium text-muted-foreground">
                  {experience.org}
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {experience.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
                {experience.link && (
                  <Link
                    to={experience.link.to}
                    className="group mt-2 inline-flex items-center gap-1.5 py-2 text-sm font-medium text-accent hover:underline"
                  >
                    {experience.link.label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </CardContent>
            </Card>
            </motion.div>
          ))}

          <motion.div variants={listItem}>
          <Card className="border-l-4 border-l-primary bg-card/80 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            <CardHeader>
              <p className="text-sm text-muted-foreground">
                Sept 2024 - Apr 2028 - Fredericton, NB
              </p>
              <CardTitle className="font-title text-2xl font-normal">
                University of New Brunswick
              </CardTitle>
              <p className="text-sm font-medium text-muted-foreground">
                Bachelor of Science in Computer Science (3rd Year)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Relevant coursework: Data Structures & Algorithms, Computer Networks, Computer Architecture & Machine Language, Assembly Language, Python, Java, C, SQL, Statistics, Data Analysis.
              </p>
            </CardHeader>
          </Card>
          </motion.div>
        </motion.div>

        <div>
          {[
            { heading: 'Awards', items: awards },
            { heading: 'Certifications', items: certifications },
          ].map(({ heading, items }) => (
            <div key={heading} className="mb-10">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-title">{heading}</h3>
              <div className="space-y-4">
                {items.map((entry) => (
                  <Card key={entry.name} className="bg-card/80">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-title font-normal text-foreground">{entry.name}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{entry.issuer}</p>
                        </div>
                        <Badge className="shrink-0 whitespace-nowrap">{entry.date}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}

          <h3 className="text-2xl font-bold text-foreground mb-6 font-title">
            Volunteer
          </h3>
          <Card className="bg-card/80">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-title font-normal text-foreground">
                    Atlantic AI Summit 2026
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Volunteer. Supported on-site logistics at the applied-AI summit hosted by UNB’s RIDSAI in Fredericton, NB.
                  </p>
                </div>
                <Badge className="shrink-0 whitespace-nowrap">Jun 2026</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
};

export default Experience;
