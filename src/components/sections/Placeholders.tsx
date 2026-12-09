import React from 'react';
import { Section, FadeInView } from '@/components/ui/Components';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/lib/router';

export function AboutSectionPlaceholder() {
  return (
    <Section
      id="about"
      label="01 — About"
      title="A short story now on the intro page"
      subtitle="The personal narrative moved to /intro so the home page can stay focused on the work."
    >
      <FadeInView>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
            The about narrative now lives on the intro page — the one that greets visitors first.
            From there, the work sections below hold the skills, projects, case studies and certifications.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link href="/intro" className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-cream/80 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:-translate-y-0.5 hover:border-ink hover:shadow-soft">
              Meet the engineer
              <ArrowRight size={15} />
            </Link>
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-cream px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:-translate-y-0.5 hover:border-ink hover:shadow-soft">
              Work with me
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </FadeInView>
    </Section>
  );
}

export function JourneySectionPlaceholder() {
  return (
    <Section
      id="journey"
      label="06 — Engineering roadmap"
      title="Learning path now on the intro page"
      subtitle="The roadmap moved to /intro so the home page does not repeat the same timeline twice."
    >
      <FadeInView>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
            The roadmap lives on the intro page too. It is the place where a new visitor gets the story,
            then the skills, projects and certifications keep the proof close at hand.
          </p>
        </div>
      </FadeInView>
    </Section>
  );
}
