export const email = 'wkazisan@gmail.com';

export interface SocialLink {
  name: 'GitHub' | 'Linkedin';
  url: string;
}

export const socialMedia: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/wkazisan' },
  { name: 'Linkedin', url: 'https://www.linkedin.com/in/wkazisan' },
];

export interface NavLink {
  name: string;
  url: string;
}

export const navLinks: NavLink[] = [
  { name: 'About', url: '/#about' },
  { name: 'Experience', url: '/#jobs' },
  { name: 'Work', url: '/#projects' },
];

export const site = {
  title: 'Waiz Kuruni Ahmed Zisan (wkazisan) | Diploma Electrical Engineer, Bangladesh',
  description:
    'Waiz Kuruni Ahmed Zisan (Ahmed Zisan, ওয়াইজ কুরুনি আহম্মেদ জিসান, wkazisan) — Diploma Electrical Engineer from Bangladesh. PLC programmer: VFD, HMI, motor control, panel design.',
  url: 'https://wkazisan.pro.bd',
  image: '/og.png',
  twitterUsername: '@wkazisan',
} as const;

export function projectSlug(data: { title: string; slug?: string }): string {
  return data.slug ?? kebabCase(data.title);
}

/** lodash kebabCase equivalent for project titles (keeps existing URLs). */
export function kebabCase(str: string): string {
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}
