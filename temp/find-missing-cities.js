// Script to find missing cities
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the user's city list from CSV
const userCitiesCSV = fs.readFileSync(path.join(__dirname, 'user-city-list.csv'), 'utf8');
const userCityLines = userCitiesCSV.split('\n').filter(line => line.trim() !== '');

// Skip header row and parse city data
const userCities = userCityLines.slice(1).map(line => {
  const [arabicName, englishSlug] = line.split(',');
  return { arabicName, englishSlug };
});

console.log(`Found ${userCities.length} cities in user's list`);

// Get the existing city slugs from generate-updated-cities.js
const generatorPath = path.join(__dirname, '..', 'src', 'scripts', 'generate-updated-cities.js');
const generatorContent = fs.readFileSync(generatorPath, 'utf8');

// Extract the city slugs array from the file content
const slugsMatch = generatorContent.match(/const citySlugs = \[([\s\S]*?)\];/);
if (!slugsMatch) {
  console.error('Could not find city slugs array in the generator script');
  process.exit(1);
}

const existingSlugsText = slugsMatch[1];
const existingSlugs = existingSlugsText.match(/"([^"]+)"/g).map(s => s.replace(/"/g, ''));

console.log(`Found ${existingSlugs.length} cities in the website database`);

// Find missing cities
const missingSlugs = userCities.filter(city => !existingSlugs.includes(city.englishSlug));

if (missingSlugs.length === 0) {
  console.log('All cities from user\'s list are already included in the website!');
  process.exit(0);
}

console.log(`\nFound ${missingSlugs.length} missing cities:`);
missingSlugs.forEach(city => {
  console.log(`${city.arabicName} (${city.englishSlug})`);
});

// Generate the updated citySlugs array content
const allSlugs = [...existingSlugs];
missingSlugs.forEach(city => {
  if (!allSlugs.includes(city.englishSlug)) {
    allSlugs.push(city.englishSlug);
  }
});

// Format the slugs array for insertion into the file
const formattedSlugs = allSlugs.map(slug => `  "${slug}"`).join(',\n');

// Create the updated content
console.log('\nGenerated code for updating the citySlugs array:');
console.log('const citySlugs = [\n' + formattedSlugs + '\n];');

// Also add the Arabic names for the missing cities to the knownArabicNames object
console.log('\nAdd these entries to the knownArabicNames object:');
missingSlugs.forEach(city => {
  console.log(`  '${city.englishSlug}': '${city.arabicName}',`);
});

console.log('\nTo update the city list:');
console.log('1. Replace the citySlugs array in src/scripts/generate-updated-cities.js with the generated code');
console.log('2. Add the missing Arabic names to the knownArabicNames object');
console.log('3. Run the script: node src/scripts/generate-updated-cities.js > src/lib/mock-cities-output.js');
console.log('4. Commit and push the changes to GitHub'); 