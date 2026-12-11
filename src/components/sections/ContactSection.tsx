import React from 'react';
import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { Section } from '@/components/ui/Components';
import { siteConfig } from '@/data/portfolio';

export function ContactSection() {
  return (
    <Section
      id="contact"
      index="06"
      kicker="Contact"
      title={
        <>
          Have a problem worth <em>solving?</em>
        </>
      }
      lede="I'm open to data engineering internships, junior roles and thoughtful collaboration."
      meta={
        <>
          Usually replies in 24 hours
          <br />
          <b>{siteConfig.location}</b>
          <br />
          Open to remote
        </>
      }
    >
      <div className="contact-plate">
        <div className="contact-top">
          <span className="live">Available for opportunities</span>
          <span>{siteConfig.email}</span>
        </div>

        <p className="contact-lede">
          Whether it&rsquo;s a pipeline that keeps failing, a role you think I&rsquo;d be good at,
          or a project we could build together — my inbox is open.
        </p>

        <a className="contact-mail" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>

        <div className="contact-actions">
          <a href={`mailto:${siteConfig.email}`} className="btn btn--paper">
            Send an email
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href={siteConfig.cvUrl}
            download="Elhussieny-Sabry-CV.pdf"
            className="btn btn--paperline"
          >
            <Download size={15} aria-hidden="true" />
            Download CV
          </a>
          <a
            href={siteConfig.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--paperline"
          >
            <FileText size={15} aria-hidden="true" />
            View CV
          </a>
        </div>

        <div className="contact-grid">
          <a className="contact-cell" href={`mailto:${siteConfig.email}`}>
            <span>Email</span>
            <b>{siteConfig.email}</b>
          </a>
          <a
            className="contact-cell"
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
            <b>in/elhussienysabry</b>
          </a>
          <a
            className="contact-cell"
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <b>@elhussienysabry</b>
          </a>
          <div className="contact-cell">
            <span>Location</span>
            <b>{siteConfig.location} · remote</b>
          </div>
        </div>
      </div>
    </Section>
  );
}
