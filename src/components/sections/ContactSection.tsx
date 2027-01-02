import React, { useRef } from 'react';
import { ArrowUpRight, Download, FileText, MapPin } from 'lucide-react';
import { SectionHeader } from '@/components/ui/Components';
import { siteConfig } from '@/data/portfolio';
import { useNearViewport } from '@/three/field/useField';

const Artifact = React.lazy(() =>
  import('@/three/artifact/Artifact').then((module) => ({ default: module.Artifact })),
);

/**
 * The close of the page is a full-bleed ink band, not a card. The signal
 * object floats over the band and the email address is set as the headline,
 * so the type and the object share one composition.
 */
export function ContactSection() {
  const artifactSlot = useRef<HTMLDivElement>(null);
  const artifactNear = useNearViewport(artifactSlot);

  return (
    <section id="contact" className="sec sec-contact">
      <div className="shell">
        <SectionHeader
          index="08"
          kicker="Contact"
          title={
            <>
              Have a problem worth <em>solving?</em>
            </>
          }
          lede="I'm open to junior data engineer roles, internships and thoughtful collaboration."
          meta={
            <>
              Usually replies in 24 hours
              <br />
              <b>{siteConfig.location}</b>
              <br />
              Open to remote
            </>
          }
        />
      </div>

      <div className="contact-band">
        <div className="shell contact-band-inner">
          <div ref={artifactSlot} className="contact-object" aria-hidden="true">
            {artifactNear ? (
              <React.Suspense fallback={null}>
                <Artifact kind="signal" />
              </React.Suspense>
            ) : null}
          </div>

          <div className="contact-copy">
            <div className="contact-top">
              <span className="live">Available for opportunities</span>
              <span>
                <MapPin size={10} aria-hidden="true" /> {siteConfig.location} · remote
              </span>
            </div>

            <p className="contact-lede">
              Whether it&rsquo;s a pipeline that keeps failing, a role you think I&rsquo;d be good
              at, or a project we could build together — my inbox is open.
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
              <span>Archive</span>
              <b>
                <a href="/blog">Engineering notes ↗</a>
              </b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
