// Map of image keys to their file paths
const assetMap: Record<string, string> = {
  'about-mission-v3': '/images/about-mission-v3.png',
  'home-hero-v3-real': '/images/home-hero-v3-real.png',
  'home-service-care-real': '/images/home-service-care-real.png',
  'home-service-hospital-real': '/images/home-service-hospital-real.png',
  'home-service-nurse-real': '/images/home-service-nurse-real.png',
  'home-service-physio-real': '/images/home-service-physio-real.png',
  'ricciorosso-logo-v2-white': '/images/ricciorosso-logo-v2-white.png',
  'services-header-bg-real': '/images/services-header-bg-real.png',
  'services-page-homecare-real': '/images/services-page-homecare-real.png',
  'services-page-rehab-real': '/images/services-page-rehab-real.png',
  'services-page-structure-real': '/images/services-page-structure-real.png',
};

export function getAssetPath(key: string): string {
  return assetMap[key] || '/images/placeholder.png';
}
