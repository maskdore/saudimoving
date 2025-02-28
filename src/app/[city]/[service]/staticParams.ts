// Static parameters for city-service combinations
export const staticParams = [
  { city: 'riyadh', service: 'furniture-moving' },
  { city: 'jeddah', service: 'furniture-moving' },
  { city: 'makkah', service: 'furniture-moving' },
  { city: 'dammam', service: 'furniture-moving' }
];

// Generate static params function for Next.js static export
export function generateStaticParams() {
  return staticParams;
}
