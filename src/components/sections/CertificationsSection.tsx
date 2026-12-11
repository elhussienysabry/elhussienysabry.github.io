import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Maximize2, X } from 'lucide-react';
import { Section } from '@/components/ui/Components';
import { certifications } from '@/data/portfolio';

function CertificateLightbox({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        className="lightbox-close"
        aria-label="Close certificate preview"
        onClick={onClose}
      >
        <X size={17} />
      </button>
      <motion.img
        src={src}
        alt={alt}
        initial={reduced ? false : { scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={reduced ? undefined : { scale: 0.97, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
      />
    </motion.div>
  );
}

export function CertificationsSection() {
  const [open, setOpen] = useState(false);

  const featured = certifications.find((item) => item.imageUrl);
  const records = certifications.filter((item) => item.id !== featured?.id);

  return (
    <Section
      id="certifications"
      index="05"
      kicker="Credentials"
      title={
        <>
          Proof, <em>not promises.</em>
        </>
      }
      lede="Certifications and milestones that back up the work — with the documents to check."
      meta={
        <>
          {String(certifications.length).padStart(2, '0')} records
          <br />
          <b>All verified</b>
          <br />
          Documents on file
        </>
      }
    >
      <div className="creds-grid">
        {featured && (
          <div>
            <p className="sec-kicker">Award · {featured.date}</p>
            <h3
              className="cred-title"
              style={{ marginTop: 10, fontSize: 'clamp(22px, 2.5vw, 30px)' }}
            >
              {featured.title}
            </h3>
            <p className="cred-issuer">{featured.issuer}</p>

            <figure className="cred-feature" style={{ marginTop: 16 }}>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={`View the ${featured.title} certificate`}
              >
                <img
                  src={featured.imageUrl}
                  alt={`${featured.title} certificate`}
                  loading="lazy"
                  width="1200"
                  height="850"
                />
              </button>
              <figcaption className="cred-caption">
                <span>Certificate · click to enlarge</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Maximize2 size={11} aria-hidden="true" />
                  View
                </span>
              </figcaption>
            </figure>

            <p
              style={{
                marginTop: 14,
                maxWidth: '46ch',
                fontSize: 13.5,
                lineHeight: 1.65,
                color: 'var(--color-muted)',
              }}
            >
              {featured.description}
            </p>
          </div>
        )}

        <div>
          <div className="creds">
            {records.map((item) => {
              const year = item.date.match(/\d{4}/)?.[0] ?? item.date;
              return (
                <article className="cred" key={item.id}>
                  <span className="cred-year">{year}</span>
                  <span>
                    <span className="cred-title">{item.title}</span>
                    <span className="cred-issuer">
                      {item.issuer} · {item.date}
                    </span>
                  </span>
                  {item.verified ? (
                    <span className="cred-tag cred-tag--verified">
                      <Check size={9} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-1px', marginRight: 3 }} />
                      Verified
                    </span>
                  ) : (
                    <span className="cred-tag">Record</span>
                  )}
                </article>
              );
            })}
          </div>

          <a href="#contact" className="link-u" style={{ marginTop: 20 }}>
            Ask about any of these
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {open && featured?.imageUrl && (
          <CertificateLightbox
            src={featured.imageUrl}
            alt={`${featured.title} certificate`}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
