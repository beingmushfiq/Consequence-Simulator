import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Consequence Simulator',
    short_name: 'ConseqSim',
    description: 'See Your Future Before You Decide - AI-Powered Decision Engine',
    start_url: '/',
    display: 'standalone',
    background_color: '#050510',
    theme_color: '#8b5cf6',
    icons: [
      {
        src: '/logo-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
