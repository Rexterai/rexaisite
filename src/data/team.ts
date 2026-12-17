export interface SocialLink {
  label: 'X' | 'GitHub' | 'LinkedIn' | 'Website';
  /** Provide a full https:// URL when ready. Leave null/undefined while placeholder. */
  url: string | null;
}

export interface TeamMember {
  id: string;
  /** Display name or placeholder label until real name is added */
  name: string;
  /** Role or title at rex.ai */
  role: string;
  /** Short introduction (placeholder until real bio is provided) */
  bio: string;
  /** Optional portrait image path/URL; null renders minimal monogram placeholder */
  imageUrl: string | null;
  /** Monogram shown when imageUrl is null */
  initials: string;
  /** Whether this slot is currently an open/placeholder profile */
  isPlaceholder?: boolean;
  socials: SocialLink[];
}

/**
 * Editable rex.ai team directory.
 * Add, update, or remove entries below to update the Team page automatically.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder',
    name: 'Founder Name [Placeholder]',
    role: 'Founder & Visionary Architect',
    bio: 'Creator of rex.ai. Short founder introduction placeholder — ready to be updated with personal story and background.',
    imageUrl: null,
    initials: 'R1',
    isPlaceholder: true,
    socials: [
      { label: 'X', url: null },
      { label: 'LinkedIn', url: null },
      { label: 'GitHub', url: null },
    ],
  },
  {
    id: 'member-2',
    name: 'Team Member [Placeholder]',
    role: 'AI & Systems Engineering [Placeholder]',
    bio: 'Profile placeholder for a core team contributor. Update src/data/team.ts when real member details are ready.',
    imageUrl: null,
    initials: 'R2',
    isPlaceholder: true,
    socials: [
      { label: 'GitHub', url: null },
      { label: 'LinkedIn', url: null },
    ],
  },
  {
    id: 'member-3',
    name: 'Team Member [Placeholder]',
    role: 'Interface & Experience [Placeholder]',
    bio: 'Profile placeholder for an upcoming team contributor. Easily expandable by adding new objects to TEAM_MEMBERS.',
    imageUrl: null,
    initials: 'R3',
    isPlaceholder: true,
    socials: [
      { label: 'X', url: null },
      { label: 'Website', url: null },
    ],
  },
];
