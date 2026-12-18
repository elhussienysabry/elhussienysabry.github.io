/**
 * Al Mostafa Embroidery — landing page content.
 *
 * English brand elements are kept as plain LTR strings; Arabic copy is rendered
 * inside a dedicated RTL root. Keeping all copy here makes future edits and
 * gallery replacements a one-file change.
 */

export const brand = {
  nameAr: 'مصنع المصطفى للتطريز',
  nameEn: 'AL MOSTAFA EMBROIDERY',
  tagline: 'إبداع يُحاك.. وإتقان يُرى.',
  heroSupport:
    'متخصصون في جميع أعمال التطريز على الملابس والأقمشة بأحدث ماكينات التطريز.',
  aboutTitle: 'من نحن',
  aboutBody:
    'مصنع المصطفى للتطريز متخصص في تنفيذ جميع أعمال التطريز على الملابس والأقمشة، باستخدام أحدث ماكينات التطريز، مع الاهتمام بأدق التفاصيل وتقديم جودة عالية في كل قطعة.',
} as const;

export const assets = {
  logoLockup: '/al-mostafa-embroidery/logo-lockup.webp',
  logoMark: '/al-mostafa-embroidery/logo-mark.webp',
  flowerCorner: '/al-mostafa-embroidery/flower-br.webp',
  flowerTop: '/al-mostafa-embroidery/flower-tl.webp',
  fabric: '/al-mostafa-embroidery/fabric-tr.webp',
  fabricSoft: '/al-mostafa-embroidery/fabric-bl.webp',
  ogImage: '/al-mostafa-embroidery/og-cover.jpg',
} as const;

export const facebookUrl = 'https://www.facebook.com/AlMustafaEmbroideryy/';

export interface PhoneContact {
  /** Displayed exactly as supplied. */
  display: string;
  /** International dialling format for tel: links. */
  tel: string;
  /** Official wa.me link for this number. */
  whatsapp: string;
}

export const phones: PhoneContact[] = [
  {
    display: '01274568294',
    tel: '+201274568294',
    whatsapp: 'https://wa.me/201274568294',
  },
  {
    display: '01208132167',
    tel: '+201208132167',
    whatsapp: 'https://wa.me/201208132167',
  },
];

export interface NavItem {
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  { href: '#home', label: 'الرئيسية' },
  { href: '#about', label: 'من نحن' },
  { href: '#services', label: 'خدماتنا' },
  { href: '#gallery', label: 'أعمالنا' },
  { href: '#contact', label: 'تواصل معنا' },
];

export type ServiceIconName = 'logos' | 'names' | 'school' | 'custom';

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}

export const services: Service[] = [
  {
    id: 'logos',
    number: '01',
    title: 'تطريز اللوجوهات والشعارات',
    description: 'شعارات وهُويات بصرية تُطرَّز بدقة على مختلف الملابس والأقمشة.',
    icon: 'logos',
  },
  {
    id: 'names',
    number: '02',
    title: 'تطريز أسماء الشركات والمؤسسات',
    description: 'أسماء المؤسسات والشركات بلمسة أنيقة تليق بهويتها المهنية.',
    icon: 'names',
  },
  {
    id: 'school',
    number: '03',
    title: 'تطريز ملابس المدارس والحضانات',
    description: 'زي مدرسي وحضانات بتطريز متين ونظيف يتحمل الاستخدام اليومي.',
    icon: 'school',
  },
  {
    id: 'custom',
    number: '04',
    title: 'تنفيذ جميع التصميمات والمقاسات',
    description: 'نطرّز تصميمك أياً كان شكله أو مقاسه، مع اهتمام كامل بالتفاصيل.',
    icon: 'custom',
  },
];

export type HighlightIconName = 'quality' | 'precision' | 'machines' | 'price' | 'variety';

export interface Highlight {
  title: string;
  icon: HighlightIconName;
}

export const highlights: Highlight[] = [
  { title: 'جودة عالية', icon: 'quality' },
  { title: 'دقة في التنفيذ', icon: 'precision' },
  { title: 'أحدث ماكينات التطريز', icon: 'machines' },
  { title: 'أسعار تنافسية', icon: 'price' },
  { title: 'تنفيذ مختلف التصميمات والمقاسات', icon: 'variety' },
];

export interface GalleryItem {
  ID: string;
  src: string;
  /** Intrinsic dimensions of src — used to reserve layout space and avoid CLS. */
  width: number;
  height: number;
  title: string;
  category: string;
  alt: string;
  /**
   * True for sample visuals that are NOT real factory work. The UI labels
   * these clearly in the grid and lightbox. When real photos are available:
   *   1. Drop them in `public/al-mostafa-embroidery/gallery/`.
   *   2. Update `src`, `width`, `height`, `alt`, `title`, `category`.
   *   3. Set `placeholder: false` to remove the "صورة توضيحية" label.
   */
  placeholder: boolean;
}

/**
 * Gallery manifest — sample visuals until real factory photos are supplied.
 * All six entries below are original illustrations, not photographs of work.
 */
export const gallery: GalleryItem[] = [
  {
    ID: 'badges',
    src: '/al-mostafa-embroidery/gallery/placeholder-01.svg',
    width: 800,
    height: 1000,
    title: 'شعارات وشارات',
    category: 'تطريز اللوجوهات والشعارات',
    alt: 'نموذج توضيحي مرسوم لشعار دائري بتطريز ذهبي على خلفية قماش فاتحة',
    placeholder: true,
  },
  {
    ID: 'corporate',
    src: '/al-mostafa-embroidery/gallery/placeholder-02.svg',
    width: 800,
    height: 800,
    title: 'ملابس الشركات',
    category: 'تطريز أسماء الشركات والمؤسسات',
    alt: 'نموذج توضيحي مرسوم لقميص بولو بياقة مطرزة وشعار على الصدر',
    placeholder: true,
  },
  {
    ID: 'school',
    src: '/al-mostafa-embroidery/gallery/placeholder-03.svg',
    width: 960,
    height: 720,
    title: 'زي المدارس والحضانات',
    category: 'تطريز ملابس المدارس والحضانات',
    alt: 'نموذج توضيحي مرسوم لشعار مدرسي على شكل درع بخيط ذهبي',
    placeholder: true,
  },
  {
    ID: 'custom',
    src: '/al-mostafa-embroidery/gallery/placeholder-04.svg',
    width: 750,
    height: 1000,
    title: 'زخارف وتصاميم مخصصة',
    category: 'تنفيذ جميع التصميمات والمقاسات',
    alt: 'نموذج توضيحي مرسوم لزهرة مطرزة بخيوط ذهبية',
    placeholder: true,
  },
  {
    ID: 'textile',
    src: '/al-mostafa-embroidery/gallery/placeholder-05.svg',
    width: 1000,
    height: 800,
    title: 'أقمشة ومفارش مطرزة',
    category: 'التطريز على الأقمشة',
    alt: 'نموذج توضيحي مرسوم لمفرش قماش داكن مزخرف بتطريز ذهبي',
    placeholder: true,
  },
  {
    ID: 'detail',
    src: '/al-mostafa-embroidery/gallery/placeholder-06.svg',
    width: 800,
    height: 1000,
    title: 'تفاصيل وإتقان',
    category: 'دقة في التنفيذ',
    alt: 'نموذج توضيحي مرسوم لإطار تطريز خشبي يحتضن غصناً مطرزاً وإبرة وخيطاً',
    placeholder: true,
  },
];

export const placeholderNotice =
  'الصور المعروضة حالياً نماذج توضيحية مرسومة وليست صوراً حقيقية لأعمال المصنع، وستُستبدل بصور الأعمال الفعلية.';

export const galleryPlaceholderCaption = 'صورة توضيحية';
