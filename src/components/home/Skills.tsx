import React from 'react';
import Section from '@/components/ui/Section';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Marquee, { type MarqueeItem } from '@/components/ui/Marquee';

// Colored, transparent-background brand logos from devicon (jsDelivr CDN).
// Anything not listed here keeps its text chip in the marquee.
const dev = (name: string, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

const LOGOS: Record<string, string> = {
  Python: dev('python'),
  TypeScript: dev('typescript'),
  JavaScript: dev('javascript'),
  Java: dev('java'),
  C: dev('c'),
  React: dev('react'),
  'Next.js': dev('nextjs'),
  'Node.js': dev('nodejs'),
  'Express.js': dev('express'),
  'Spring Boot': dev('spring'),
  FastAPI: dev('fastapi'),
  'Tailwind CSS': dev('tailwindcss'),
  PostgreSQL: dev('postgresql'),
  SQLite: dev('sqlite'),
  Neo4j: dev('neo4j'),
  Kafka: dev('apachekafka'),
  Docker: dev('docker'),
  Git: dev('git'),
  'GitHub Actions': dev('githubactions'),
};

const skillGroups: { category: string; skills: string[] }[] = [
  {
    category: 'Languages',
    skills: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'C'],
  },
  {
    category: 'Frameworks',
    skills: ['React', 'Next.js', 'Node.js', 'Express.js', 'Spring Boot', 'FastAPI', 'Tailwind CSS'],
  },
  {
    category: 'Data & Tools',
    skills: ['PostgreSQL', 'SQLite', 'Neo4j', 'Kafka', 'Docker', 'Git', 'GitHub Actions', 'REST APIs'],
  },
  {
    category: 'AI',
    skills: ['LLM evaluation', 'Multi-agent systems', 'LLM APIs (Claude, Gemini)', 'Model Context Protocol (MCP)', 'RAG', 'llama.cpp'],
  },
];

// Evenly interleave two lists so the (fewer) text-only chips are spread
// through the logos instead of clustering at the end.
const weave = <T,>(a: T[], b: T[]): T[] => {
  const out: T[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (j >= b.length || (i < a.length && i / a.length <= j / b.length)) out.push(a[i++]);
    else out.push(b[j++]);
  }
  return out;
};

const allItems: MarqueeItem[] = skillGroups.flatMap((g) => g.skills).map((label) => ({ label, logo: LOGOS[label] }));

const marqueeItems = weave(
  allItems.filter((it) => it.logo),
  allItems.filter((it) => !it.logo),
);

const MARQUEE_SPLIT = Math.ceil(marqueeItems.length / 2);

const Skills: React.FC = () => {
  return (
    <Section id="skills" className="fn-shop">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground font-title">
          Technical Skills
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Languages and tools I use for full-stack, backend and AI work.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {skillGroups.map((group) => (
          <Card key={group.category} className="bg-card/80">
            <CardHeader>
              <CardTitle className="font-title text-xl font-normal">
              {group.category}
              </CardTitle>
            </CardHeader>
            <CardContent>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-20 md:mt-24 space-y-4">
        <Marquee items={marqueeItems.slice(0, MARQUEE_SPLIT)} duration={36} />
        <Marquee items={marqueeItems.slice(MARQUEE_SPLIT)} duration={30} reverse />
      </div>
    </Section>
  );
};

export default Skills;
