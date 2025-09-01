import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  const name = process.env.NEXT_PUBLIC_APP_NAME || process.env.APP_NAME || 'JW OTT Webapp';
  const shortName = process.env.NEXT_PUBLIC_APP_SHORT_NAME || process.env.APP_SHORT_NAME || 'JW OTT';
  const description = process.env.NEXT_PUBLIC_APP_DESCRIPTION || process.env.APP_DESCRIPTION || 'JW OTT Webapp is an open-source, dynamically generated video website.';
  const googleRelatedId = process.env.NEXT_PUBLIC_APP_GOOGLE_RELATED_APPLICATION_ID || process.env.APP_GOOGLE_RELATED_APPLICATION_ID;
  const appleAppId = process.env.NEXT_PUBLIC_APP_APPLE_ITUNES_APP || process.env.APP_APPLE_ITUNES_APP;

  return {
    name,
    short_name: shortName,
    description,
    start_url: '/',
    display: 'standalone',
    background_color: '#000',
    theme_color: '#DD0000',
    orientation: 'any',
    icons: [
      { src: '/images/icons/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/images/icons/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    related_applications: [
      ...(appleAppId ? [{ platform: 'ios', id: appleAppId }] : []),
      ...(googleRelatedId ? [{ platform: 'play', id: googleRelatedId }] : []),
    ],
    prefer_related_applications: Boolean(googleRelatedId),
  };
}


