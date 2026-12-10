import React, { useCallback, useState } from 'react';
import { Section, FadeInView } from '@/components/ui/Components';
import { ToolkitStack } from '@/components/toolkit/ToolkitStack';
import { Sparkles } from 'lucide-react';

export function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  // Click to inspect, click again to clear. Pointer hover is deliberately not
  // wired up: it would re-render the whole deck while the user is scrolling.
  const selectSkill = useCallback((skill: string) => {
    setActiveSkill((current) => (current === skill ? null : skill));
  }, []);

  return (
    <Section
      id="skills"
      label="02 — Toolkit"
      title={
        <>
          Tools I use, <span className="font-serif italic font-normal text-gradient-cool">and why.</span>
        </>
      }
      subtitle="Nine layers of one data ecosystem, from ingestion to production operations. Tap a technology badge to inspect its architectural role."
    >
      <ToolkitStack activeSkill={activeSkill} onSelect={selectSkill} />

      {/* Narrative Footer */}
      <FadeInView delay={0.15}>
        <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-line bg-cream/60 px-5 py-4 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2 text-sm text-ink-soft">
            <Sparkles size={15} className="text-accent-yellow" />
            Currently going deeper into distributed systems and database internals — with Kafka, cloud storage, and unified lakehouses (Databricks) on the roadmap.
          </p>
          <a href="#projects" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-blue hover:text-accent-purple">
            See the projects
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </FadeInView>
    </Section>
  );
}
