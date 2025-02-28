// Generate static params function for Next.js static export
export function generateStaticParams() {
  return [
    // Furniture moving
    { city: 'riyadh', service: 'furniture-moving' },
    { city: 'jeddah', service: 'furniture-moving' },
    { city: 'makkah', service: 'furniture-moving' },
    { city: 'dammam', service: 'furniture-moving' },
    
    // Furniture moving company
    { city: 'riyadh', service: 'furniture-moving-company' },
    { city: 'jeddah', service: 'furniture-moving-company' },
    { city: 'makkah', service: 'furniture-moving-company' },
    { city: 'dammam', service: 'furniture-moving-company' }
  ];
}
