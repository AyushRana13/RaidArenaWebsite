export interface BlogPost {
  id: number;
  scrollLabel: string;
  title: string;
  gist: string;
  tags: string[];
  svgKey: 'bitcoin' | 'ethereum' | 'nft' | 'dao';
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    scrollLabel: 'Scroll I · Market Wisdom',
    title: 'The Bitcoin Temple',
    gist: 'Explore the ancient principles of decentralized trust through the lens of classical architecture. Bitcoin stands as a monument to peer-to-peer consensus, where columns of code hold up the entablature of immutable ledger.',
    tags: ['Bitcoin', 'Finance', 'Philosophy'],
    svgKey: 'bitcoin',
  },
  {
    id: 2,
    scrollLabel: 'Scroll II · Seas of Ether',
    title: 'The Ethereum Voyage',
    gist: 'Navigate the digital seas where smart contracts sail like triremes across the blockchain. Ethereum charts a new course for programmable trust, where transactions are the wind and consensus the compass.',
    tags: ['Ethereum', 'Smart Contracts', 'Innovation'],
    svgKey: 'ethereum',
  },
  {
    id: 3,
    scrollLabel: 'Scroll III · Artisan\'s Cradle',
    title: 'NFTs and Amphora',
    gist: 'From the potter\'s wheel to the blockchain gallery, NFTs preserve the essence of scarcity and craftsmanship in the digital age. Each token a vessel carrying the soul of its original creation across the metaverse.',
    tags: ['NFT', 'Art', 'Ownership'],
    svgKey: 'nft',
  },
  {
    id: 4,
    scrollLabel: 'Scroll IV · Democracy Reconceived',
    title: 'The DAO Agora',
    gist: 'In the digital agora, decentralized autonomous organizations gather as modern descendants of ancient civic assembly. Here, token holders discuss and vote, each voice encoded in the eternal ledger of distributed governance.',
    tags: ['DAO', 'Governance', 'Community'],
    svgKey: 'dao',
  },
];
