export type PoidhEmbed = {
  id: string;
  title: string;
  description: string;
  uri: string;
};

export const POIDH_EMBEDS: PoidhEmbed[] = [
  {
    id: 'showcase',
    title: 'Bounty Showcase',
    description: 'Scrollable bounty roll from poidh-bounty-showcase.',
    uri: 'https://poidh-bounty-showcase.vercel.app',
  },
  {
    id: 'quest',
    title: 'POIDH Quest',
    description: 'Live onchain quests across Ethereum, Arbitrum, Base, and Degen.',
    uri: 'https://poidh-quest.vercel.app/',
  },
  {
    id: 'playbook',
    title: 'POIDH Playbook',
    description: 'Adventure-style bounty discovery from Signalify.',
    uri: 'https://poidh-playbook.signalify.xyz/',
  },
  {
    id: 'signal',
    title: 'POIDH Signal',
    description: 'Live board of every open POIDH bounty with chain filters and proof counts.',
    uri: 'https://poidhsignal.lovable.app/',
  },
  {
    id: 'reels',
    title: 'POIDH Reels',
    description: 'Short-form bounty feed reading live data from the chain.',
    uri: 'https://poidh-reels.vercel.app/app/',
  },
  {
    id: 'radar-swipe',
    title: 'POIDH Radar Swipe',
    description: 'Tinder-style bounty discovery — swipe right to save, left to skip.',
    uri: 'https://bounty-pulse-scanner.lovable.app/swipe',
  },
  {
    id: 'radar',
    title: 'Bounty Radar',
    description: 'Live bounties from poidh.xyz, sorted and tagged for discovery.',
    uri: 'https://poidh-bounty-radar.pages.dev',
  },
];
