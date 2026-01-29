
import { Project, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'SHOWREEL', href: '#hero' },
  { label: 'THE EDITOR', href: '#about' },
  { label: 'CREDITS', href: '#works' },
  { label: 'RATE CARD', href: '#plans' },
  { label: 'CONTACT', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'NIGHT CRAWLER EDITS',
    category: 'VFX / RHYTHMIC CUTS',
    year: '2024',
    imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800',
    description: 'High-octane rhythmic editing for a global automotive brand.'
  },
  {
    id: 2,
    title: 'URBAN NOMAD',
    category: 'COLOR GRADING',
    year: '2023',
    imageUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=800',
    description: 'Specialized color treatment for a luxury travel documentary.'
  },
  {
    id: 3,
    title: 'DIGITAL ECHOES',
    category: 'PROVISIONAL EDIT',
    year: '2024',
    imageUrl: 'https://images.unsplash.com/photo-1492691523567-6170e2744363?auto=format&fit=crop&q=80&w=800',
    description: 'Music video production featuring complex motion tracking.'
  },
  {
    id: 4,
    title: 'THE CORE STORY',
    category: 'NARRATIVE SHORT',
    year: '2022',
    imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800',
    description: 'Award-winning editing focus on emotional storytelling.'
  }
];
