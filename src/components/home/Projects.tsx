import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import ProjectCard from './ProjectCard';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects, type ProjectCategory } from '@/data/projects';
import { cn } from '@/lib/utils';

type Filter = 'All' | ProjectCategory;

const FILTERS: Filter[] = ['All', 'Main Projects', 'Hackathons & Team'];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('All');

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <Section id="projects" className="mc-crafting">
      <div className="text-center space-y-4 mb-10">
        <h2 className="text-4xl md:text-5xl font-bold font-title text-black">
          Projects
        </h2>
        <p className="text-lg text-black/80 max-w-2xl mx-auto">
          Full-stack, backend and AI projects, plus hackathon and team builds.
        </p>
      </div>

      {/* Research has its own page, so give it a clear way in from here. */}
      <Link
        to="/research"
        className="mc-panel group mb-10 flex flex-col gap-4 p-5 text-[#1f1f1f] outline outline-4 outline-[#fcdb3f] sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="space-y-1">
          <span className="block text-sm font-medium text-[#3a3a3a]">My research at UNB</span>
          <span className="block font-title text-2xl leading-tight md:text-3xl">
            Do teams of AI agents help small models write better code?
          </span>
        </span>
        <span className="mc-btn flex shrink-0 items-center justify-center gap-2 px-5 py-3 text-sm font-medium">
          Read the research
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>

      {/* Category filter pills */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f;
          const count = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'relative rounded-full px-4 py-2 text-sm font-medium text-black transition-colors',
                !active && 'bg-white/70 hover:bg-white/85',
              )}
            >
              {active && (
                <motion.span
                  layoutId="project-filter-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              {f}
              <span className={cn('ml-1.5 text-xs', active ? 'opacity-80' : 'opacity-60')}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};

export default Projects;
