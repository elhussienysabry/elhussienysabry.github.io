import React from 'react';
import { Plus } from 'lucide-react';
import { Section } from '@/components/ui/Components';
import { caseStudies } from '@/data/portfolio';

/**
 * Engineering notes as a native disclosure list. No JavaScript, no animation
 * library, no hidden content: the browser handles the open state and the
 * printed page still shows every note.
 */
export function CaseStudiesSection() {
  return (
    <Section
      id="case-studies"
      index="04"
      kicker="Engineering notes"
      title={
        <>
          How the systems <em>actually work.</em>
        </>
      }
      lede="Short, honest explanations of the concepts I keep coming back to — written while learning them."
      meta={
        <>
          <b>{String(caseStudies.length).padStart(2, '0')} notes</b>
          <br />
          Concepts in practice
          <br />
          Open one to read
        </>
      }
    >
      <div className="notes">
        {caseStudies.map((study, index) => (
          <details className="note" key={study.id}>
            <summary>
              <span className="note-n">N{String(index + 1).padStart(2, '0')}</span>
              <span>
                <span className="note-title">{study.title}</span>
                <span className="note-sub">{study.subtitle}</span>
              </span>
              <Plus className="note-x" size={15} aria-hidden="true" />
            </summary>
            <div className="note-body">
              <p>{study.description}</p>
              <div className="concepts">
                {study.concepts.map((concept) => (
                  <span key={concept}>{concept}</span>
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
