import React from 'react';
import { ArrowDown, Check, Info, Menu, X, ZoomIn } from 'lucide-react';
import {
  assets,
  brand,
  facebookUrl,
  gallery,
  galleryPlaceholderCaption,
  highlights,
  navItems,
  phones,
  placeholderNotice,
  services,
} from './content';
import {
  FacebookIcon,
  HighlightIcon,
  PhoneIcon,
  ServiceIcon,
  WhatsAppIcon,
} from './Icons';
import { Lightbox } from './Lightbox';
import { useReveal, useScrolled } from './hooks';
import { useMostafaSeo } from './seo';
import './mostafa.css';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  en: string;
  title: React.ReactNode;
  lead?: string;
  align?: 'center' | 'start';
}

function SectionHeading({ id, eyebrow, en, title, lead, align = 'center' }: SectionHeadingProps) {
  return (
    <header className={`alm-heading alm-heading--${align}`} data-reveal>
      <p className="alm-eyebrow">
        <span className="alm-eyebrow__en" dir="ltr" lang="en">
          {en}
        </span>
        <span className="alm-eyebrow__dot" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} className="alm-heading__title">
        {title}
      </h2>
      {lead && <p className="alm-heading__lead">{lead}</p>}
    </header>
  );
}

function CheckMark() {
  return (
    <span className="alm-check" aria-hidden="true">
      <Check size={14} strokeWidth={2.4} />
    </span>
  );
}

export function MostafaApp() {
  useMostafaSeo();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  useReveal(rootRef);

  // Direct deep links such as /al-mostafa-embroidery#contact arrive before the
  // lazy route has mounted, so honour the hash once the sections exist.
  React.useEffect(() => {
    const id = window.location.hash.replace(/^#/, '');
    if (!id) return;
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 961px)');
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const closeLightbox = React.useCallback(() => setLightboxIndex(null), []);
  const hasPlaceholders = gallery.some((item) => item.placeholder);
  const year = new Date().getFullYear();

  return (
    <div className="alm" dir="rtl" lang="ar" ref={rootRef}>
      <a className="alm-skip" href="#alm-main">
        تخطَّ إلى المحتوى الرئيسي
      </a>

      <header className={`alm-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="alm-container alm-header__inner">
          <a className="alm-brand" href="#home" aria-label={`${brand.nameAr} — الرئيسية`}>
            <img
              className="alm-brand__mark"
              src={assets.logoMark}
              alt=""
              width={46}
              height={47}
              decoding="async"
            />
            <span className="alm-brand__text">
              <span className="alm-brand__ar">{brand.nameAr}</span>
              <span className="alm-brand__en" dir="ltr" lang="en">
                {brand.nameEn}
              </span>
            </span>
          </a>

          <nav className="alm-nav" aria-label="القائمة الرئيسية">
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="alm-header__actions">
            <a href="#contact" className="alm-btn alm-btn--gold alm-btn--sm">
              تواصل معنا
            </a>
            <button
              type="button"
              className="alm-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="alm-mobile-nav"
              aria-label={menuOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="alm-mobile" id="alm-mobile-nav">
            <nav className="alm-mobile__nav" aria-label="قائمة التنقل للهاتف">
              <ul>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} onClick={closeMenu}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="alm-mobile__foot">
              <a href="#contact" className="alm-btn alm-btn--gold" onClick={closeMenu}>
                تواصل معنا
              </a>
              <p className="alm-mobile__phones">
                {phones.map((phone) => (
                  <a key={phone.display} href={`tel:${phone.tel}`} dir="ltr" onClick={closeMenu}>
                    {phone.display}
                  </a>
                ))}
              </p>
            </div>
          </div>
        )}
      </header>

      <main id="alm-main" tabIndex={-1}>
        {/* ───────────────────────── Hero ───────────────────────── */}
        <section id="home" className="alm-hero" aria-labelledby="alm-hero-title">
          <div className="alm-hero__bg" aria-hidden="true">
            <img
              className="alm-hero__bg-flower"
              src={assets.flowerTop}
              alt=""
              width={640}
              height={560}
              decoding="async"
            />
            <img
              className="alm-hero__bg-fabric"
              src={assets.fabric}
              alt=""
              width={1000}
              height={393}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="alm-container alm-hero__grid">
            <div className="alm-hero__copy">
              <p className="alm-eyebrow alm-hero__eyebrow" data-reveal>
                <span className="alm-eyebrow__en" dir="ltr" lang="en">
                  {brand.nameEn}
                </span>
                <span className="alm-eyebrow__dot" aria-hidden="true" />
                <span>تطريز محوسب</span>
              </p>

              <h1 id="alm-hero-title" className="alm-hero__title" data-reveal style={delay(80)}>
                مصنع المصطفى <span className="alm-hero__title-gold">للتطريز</span>
              </h1>

              <p className="alm-hero__tagline" data-reveal style={delay(160)}>
                {brand.tagline}
              </p>

              <p className="alm-hero__support" data-reveal style={delay(240)}>
                {brand.heroSupport}
              </p>

              <div className="alm-hero__actions" data-reveal style={delay(320)}>
                <a href="#contact" className="alm-btn alm-btn--gold alm-btn--lg">
                  <PhoneIcon size={18} />
                  تواصل معنا
                </a>
                <a href="#gallery" className="alm-btn alm-btn--outline alm-btn--lg">
                  شاهد أعمالنا
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>

              <ul className="alm-hero__trust" data-reveal style={delay(400)} aria-label="أبرز ما يميزنا">
                <li>أحدث ماكينات التطريز</li>
                <li>دقة في أدق التفاصيل</li>
                <li>جودة عالية في كل قطعة</li>
              </ul>
            </div>

            <div className="alm-hero__visual" data-reveal style={delay(180)}>
              <span className="alm-hero__ring" aria-hidden="true" />
              <div className="alm-hero__arch">
                <img
                  className="alm-hero__logo"
                  src={assets.logoLockup}
                  alt="الشعار الرسمي لمصنع المصطفى للتطريز — Al Mostafa Embroidery"
                  width={900}
                  height={828}
                  fetchPriority="high"
                  decoding="async"
                />
                <p className="alm-hero__plaque">تطريز محوسب · إتقان في كل غرزة</p>
                <figure className="alm-hero__flower" aria-hidden="true">
                  <img
                    src={assets.flowerCorner}
                    alt=""
                    width={700}
                    height={687}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────── About ───────────────────────── */}
        <section id="about" className="alm-about alm-section" aria-labelledby="alm-about-title">
          <div className="alm-container alm-about__grid">
            <div className="alm-about__copy">
              <SectionHeading
                id="alm-about-title"
                eyebrow="تعرّف على المصنع"
                en="ABOUT US"
                title={
                  <>
                    <span className="alm-heading__accent">من</span> نحن
                  </>
                }
                align="start"
              />

              <p className="alm-about__lead" data-reveal style={delay(80)}>
                {brand.aboutBody}
              </p>

              <ul className="alm-about__points" data-reveal style={delay(150)}>
                <li>
                  <CheckMark />
                  أحدث ماكينات التطريز
                </li>
                <li>
                  <CheckMark />
                  اهتمام بأدق التفاصيل
                </li>
                <li>
                  <CheckMark />
                  جودة عالية في كل قطعة
                </li>
              </ul>

              <p className="alm-about__signature" dir="ltr" lang="en" data-reveal style={delay(210)}>
                Al Mostafa Embroidery
              </p>
            </div>

            <div className="alm-about__media" data-reveal style={delay(120)}>
              <div className="alm-arch">
                <img
                  src={assets.flowerTop}
                  alt="زهرة مطرزة بخيوط ذهبية لامعة على قماش فاتح"
                  width={640}
                  height={560}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="alm-about__note">
                <span className="alm-about__note-mark" aria-hidden="true">
                  ”
                </span>
                <div>
                  <p className="alm-about__note-ar">إتقان يظهر في أدق التفاصيل</p>
                  <p className="alm-about__note-en" dir="ltr" lang="en">
                    Crafted with precision
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────── Services ───────────────────────── */}
        <section id="services" className="alm-services alm-section" aria-labelledby="alm-services-title">
          <div className="alm-container">
            <SectionHeading
              id="alm-services-title"
              eyebrow="ماذا نقدم"
              en="OUR SERVICES"
              title={
                <>
                  خدمات <span className="alm-heading__accent">التطريز</span>
                </>
              }
              lead="حلول تطريز متكاملة تجمع بين الإتقان الحرفي ودقة التنفيذ الحديث."
            />

            <ul className="alm-services__grid">
              {services.map((service, index) => (
                <li
                  key={service.id}
                  className="alm-service"
                  data-reveal
                  style={delay(index * 80)}
                >
                  <div className="alm-service__top">
                    <span className="alm-service__icon">
                      <ServiceIcon name={service.icon} size={44} />
                    </span>
                    <span className="alm-service__num" aria-hidden="true">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="alm-service__title">{service.title}</h3>
                  <p className="alm-service__desc">{service.description}</p>
                  <span className="alm-service__stitch" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────────────────── Gallery ───────────────────────── */}
        <section id="gallery" className="alm-gallery alm-section" aria-labelledby="alm-gallery-title">
          <div className="alm-container">
            <SectionHeading
              id="alm-gallery-title"
              eyebrow="لمحة من أعمالنا"
              en="OUR WORK"
              title={
                <>
                  معرض <span className="alm-heading__accent">الأعمال</span>
                </>
              }
              lead="تنوّع في المجالات التي ننفذ فيها التطريز على الملابس والأقمشة."
            />

            {hasPlaceholders && (
              <p className="alm-gallery__notice" role="note" data-reveal>
                <Info size={17} aria-hidden="true" />
                <span>{placeholderNotice}</span>
              </p>
            )}

            <ul className="alm-gallery__grid">
              {gallery.map((item, index) => (
                <li
                  key={item.ID}
                  className="alm-gallery__item"
                  data-reveal
                  style={delay(index * 70)}
                >
                  <button
                    type="button"
                    className="alm-tile"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`عرض "${item.title}" بحجم أكبر${item.placeholder ? ' — صورة توضيحية' : ''}`}
                  >
                    <span className="alm-tile__frame">
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="alm-tile__zoom" aria-hidden="true">
                        <ZoomIn size={18} />
                      </span>
                      {item.placeholder && (
                        <span className="alm-tile__chip">{galleryPlaceholderCaption}</span>
                      )}
                    </span>
                    <span className="alm-tile__caption">
                      <span className="alm-tile__title">{item.title}</span>
                      <span className="alm-tile__cat">{item.category}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────────────────── Highlights ───────────────────────── */}
        <section
          id="highlights"
          className="alm-highlights"
          aria-labelledby="alm-highlights-title"
        >
          <div className="alm-container">
            <header className="alm-highlights__head" data-reveal>
              <p className="alm-eyebrow alm-eyebrow--center">
                <span className="alm-eyebrow__en" dir="ltr" lang="en">
                  WHY AL MOSTAFA
                </span>
                <span className="alm-eyebrow__dot" aria-hidden="true" />
                <span>لماذا المصطفى</span>
              </p>
              <h2 id="alm-highlights-title" className="alm-highlights__title">
                مزايا نُتقنها في كل طلب
              </h2>
            </header>

            <ul className="alm-highlights__list">
              {highlights.map((highlight, index) => (
                <li
                  key={highlight.title}
                  className="alm-highlight"
                  data-reveal
                  style={delay(index * 70)}
                >
                  <span className="alm-highlight__icon">
                    <HighlightIcon name={highlight.icon} size={32} />
                  </span>
                  <span className="alm-highlight__label">{highlight.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────────────────── Contact ───────────────────────── */}
        <section id="contact" className="alm-contact" aria-labelledby="alm-contact-title">
          <div className="alm-contact__bg" aria-hidden="true">
            <img
              src={assets.flowerCorner}
              alt=""
              width={700}
              height={687}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="alm-container alm-contact__grid">
            <div className="alm-contact__intro">
              <p className="alm-eyebrow alm-eyebrow--light" data-reveal>
                <span className="alm-eyebrow__en" dir="ltr" lang="en">
                  GET IN TOUCH
                </span>
                <span className="alm-eyebrow__dot" aria-hidden="true" />
                <span>تواصل معنا</span>
              </p>

              <h2 id="alm-contact-title" className="alm-contact__title" data-reveal style={delay(70)}>
                جاهزون لتنفيذ <span>تصميمك القادم؟</span>
              </h2>

              <p className="alm-contact__text" data-reveal style={delay(140)}>
                تواصل معنا للاستفسار أو لطلب تنفيذ تصميمك. يمكنك الاتصال مباشرة، أو مراسلتنا على
                واتساب، أو متابعة صفحتنا الرسمية على فيسبوك.
              </p>

              <div className="alm-contact__cta" data-reveal style={delay(210)}>
                <a
                  className="alm-btn alm-btn--gold alm-btn--lg"
                  href={phones[0].whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={19} />
                  راسلنا على واتساب
                  <span className="alm-sr"> (يفتح في نافذة جديدة)</span>
                </a>
                <a
                  className="alm-btn alm-btn--ghost alm-btn--lg"
                  href={`tel:${phones[0].tel}`}
                >
                  <PhoneIcon size={18} />
                  اتصل بنا الآن
                </a>
              </div>
            </div>

            <ul className="alm-contact__cards">
              {phones.map((phone, index) => (
                <li
                  key={phone.display}
                  className="alm-contact-card"
                  data-reveal
                  style={delay(index * 90)}
                >
                  <div className="alm-contact-card__head">
                    <span className="alm-contact-card__ic" aria-hidden="true">
                      <PhoneIcon size={20} />
                    </span>
                    <div>
                      <p className="alm-contact-card__label">هاتف / واتساب</p>
                      <a
                        className="alm-contact-card__number"
                        href={`tel:${phone.tel}`}
                        dir="ltr"
                        aria-label={`اتصال على ${phone.display}`}
                      >
                        {phone.display}
                      </a>
                    </div>
                  </div>
                  <div className="alm-contact-card__actions">
                    <a
                      className="alm-btn alm-btn--outline-light alm-btn--sm"
                      href={`tel:${phone.tel}`}
                      aria-label={`اتصال على ${phone.display}`}
                    >
                      <PhoneIcon size={16} />
                      اتصال
                    </a>
                    <a
                      className="alm-btn alm-btn--cream alm-btn--sm"
                      href={phone.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`مراسلة ${phone.display} على واتساب (يفتح في نافذة جديدة)`}
                    >
                      <WhatsAppIcon size={17} />
                      واتساب
                    </a>
                  </div>
                </li>
              ))}

              <li className="alm-contact-card alm-contact-card--fb" data-reveal style={delay(180)}>
                <div className="alm-contact-card__head">
                  <span className="alm-contact-card__ic" aria-hidden="true">
                    <FacebookIcon size={20} />
                  </span>
                  <div>
                    <p className="alm-contact-card__label">صفحتنا الرسمية</p>
                    <a
                      className="alm-contact-card__number alm-contact-card__fb-link"
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                    >
                      AlMustafaEmbroideryy
                    </a>
                  </div>
                </div>
                <p className="alm-contact-card__note">
                  تابع أحدث أعمالنا وتصاميمنا عبر صفحتنا على فيسبوك.
                </p>
                <div className="alm-contact-card__actions">
                  <a
                    className="alm-btn alm-btn--outline-light alm-btn--sm"
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FacebookIcon size={16} />
                    زيارة الصفحة
                    <span className="alm-sr"> (يفتح في نافذة جديدة)</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>

      {/* ───────────────────────── Footer ───────────────────────── */}
      <footer className="alm-footer">
        <div className="alm-container alm-footer__top">
          <div className="alm-footer__brand">
            <a
              className="alm-footer__logo"
              href="#home"
              aria-label={`${brand.nameAr} — العودة إلى الأعلى`}
            >
              <img
                src={assets.logoLockup}
                alt="شعار مصنع المصطفى للتطريز"
                width={900}
                height={828}
                loading="lazy"
                decoding="async"
              />
            </a>
            <div className="alm-footer__names">
              <p className="alm-footer__ar">{brand.nameAr}</p>
              <p className="alm-footer__en" dir="ltr" lang="en">
                {brand.nameEn}
              </p>
              <p className="alm-footer__tagline">
                تطريز محوسب على الملابس والأقمشة بأحدث ماكينات التطريز.
              </p>
            </div>
          </div>

          <nav className="alm-footer__nav" aria-label="روابط سريعة">
            <p className="alm-footer__heading">روابط سريعة</p>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="alm-footer__contact">
            <p className="alm-footer__heading">تواصل معنا</p>
            {phones.map((phone) => (
              <a key={phone.display} className="alm-footer__phone" href={`tel:${phone.tel}`} dir="ltr">
                {phone.display}
              </a>
            ))}
            <a
              className="alm-footer__fb"
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon size={16} />
              صفحتنا على فيسبوك
              <span className="alm-sr"> (يفتح في نافذة جديدة)</span>
            </a>
          </div>
        </div>

        <div className="alm-container alm-footer__bottom">
          <p>© {year} {brand.nameAr} — جميع الحقوق محفوظة.</p>
          <p className="alm-footer__en" dir="ltr" lang="en">
            {brand.nameEn}
          </p>
        </div>
      </footer>

      {lightboxIndex !== null && (
        <Lightbox
          items={gallery}
          index={lightboxIndex}
          onClose={closeLightbox}
          onIndexChange={setLightboxIndex}
        />
      )}
    </div>
  );
}
