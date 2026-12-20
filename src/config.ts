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
  title: 'Waiz Kuruni Ahmed Zisan — Diploma Electrical Engineer, Bangladesh',
  description:
    'Waiz Kuruni Ahmed Zisan — Diploma Electrical Engineer (Diploma in Electrical Technology, Mymensingh Polytechnic Institute; BSc EEE ongoing, Uttara University) in Bangladesh. Sub Assistant Engineer / junior engineer portfolio: PLC, VFD, HMI, motor control, control panel design and industrial maintenance.',
  url: 'https://wkazisan.pro.bd',
  image: '/og.png',
  twitterUsername: '@wkazisan',
} as const;

/** lodash kebabCase equivalent for project titles (keeps existing URLs). */
export function kebabCase(str: string): string {
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}
