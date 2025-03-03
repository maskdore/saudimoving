#!/usr/bin/env node

/**
 * This script generates sitemap files for city-service combinations
 * It creates 21 files (sitemap-city-services-1.ts through sitemap-city-services-21.ts)
 * Each file contains up to 1000 URL combinations to stay under the recommended limit
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const SITEMAP_COUNT = 21;
const TEMPLATE_FILE = path.join(__dirname, '../../src/app/sitemap-city-services-1.ts');
const OUTPUT_DIR = path.join(__dirname, '../../src/app');

// Read the template file
console.log('Reading template file:', TEMPLATE_FILE);
let templateContent = '';
try {
  templateContent = fs.readFileSync(TEMPLATE_FILE, 'utf8');
} catch (error) {
  console.error('Error reading template file:', error);
  process.exit(1);
}

// Generate sitemap files for indexes 2 through 21
for (let i = 2; i <= SITEMAP_COUNT; i++) {
  // Replace index-specific parts
  const newContent = templateContent
    // Update the function name and description in the logs
    .replace(/sitemap-city-services-1/g, `sitemap-city-services-${i}`)
    // Update the start and end indexes for the combinations
    .replace(
      /const startIndex = 0;/,
      `const startIndex = ${(i - 1) * 1000};`
    );

  const outputFile = path.join(OUTPUT_DIR, `sitemap-city-services-${i}.ts`);
  console.log(`Generating file: ${outputFile}`);
  
  try {
    fs.writeFileSync(outputFile, newContent);
  } catch (error) {
    console.error(`Error writing file ${outputFile}:`, error);
  }
}

console.log(`Successfully generated ${SITEMAP_COUNT - 1} sitemap files.`);
console.log('Note: sitemap-city-services-1.ts was used as a template and not modified.');
console.log(`Total sitemap files: ${SITEMAP_COUNT}`); 