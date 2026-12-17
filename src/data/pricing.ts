export interface PricingTier {
  id: 'basic' | 'pro' | 'ultra';
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  badge?: string;
  features: string[];
  ctaLabel: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'BASIC',
    price: '$29',
    cadence: '/ month',
    tagline: 'Essential intelligence for everyday personal workflows.',
    features: [
      '400 voice commands',
      '1,000 total commands (chat + voice)',
      'All features in the free plan',
      '6 streaming templates',
    ],
    ctaLabel: 'Coming Soon',
  },
  {
    id: 'pro',
    name: 'PRO',
    price: '$39',
    cadence: '/ month',
    tagline: 'Expanded voice and real-time capacity for power creators.',
    badge: 'Recommended',
    features: [
      'Everything included in Basic',
      '800 voice commands',
      '2,000 total commands (chat + voice)',
      '16 streaming templates',
    ],
    ctaLabel: 'Coming Soon',
  },
  {
    id: 'ultra',
    name: 'ULTRA',
    price: '$59',
    cadence: '/ month',
    tagline: 'Unrestricted command intelligence and bespoke creation.',
    badge: 'Flagship',
    features: [
      'Everything included in Pro',
      'Unlimited commands',
      'AI-powered custom template creation',
    ],
    ctaLabel: 'Coming Soon',
  },
];

export interface ComparisonRow {
  feature: string;
  basic: string;
  pro: string;
  ultra: string;
}

export const PRICING_COMPARISON: ComparisonRow[] = [
  {
    feature: 'Voice Commands',
    basic: '400',
    pro: '800',
    ultra: 'Unlimited',
  },
  {
    feature: 'Total Commands (Chat + Voice)',
    basic: '1,000',
    pro: '2,000',
    ultra: 'Unlimited',
  },
  {
    feature: 'Free Plan Features',
    basic: 'Included',
    pro: 'Included',
    ultra: 'Included',
  },
  {
    feature: 'Streaming Templates',
    basic: '6 templates',
    pro: '16 templates',
    ultra: '16 + AI custom',
  },
  {
    feature: 'AI-Powered Custom Template Creation',
    basic: '—',
    pro: '—',
    ultra: 'Included',
  },
];
