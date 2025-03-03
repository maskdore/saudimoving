// Script to fix Arabic city names in mock-cities-output.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to the mock cities file
const mockCitiesFilePath = path.join(__dirname, '../lib/mock-cities-output.js');

// Read the file content
let fileContent = fs.readFileSync(mockCitiesFilePath, 'utf8');

// City names mapping - English to proper Arabic
const cityNameMap = {
  'Baljurashi': 'بلجرشي',
  'Wajh': 'الوجه',
  'Turaif': 'طريف',
  'Aflaj': 'الأفلاج',
  'Rafha': 'رفحاء',
  'Shanan': 'شنان',
  'Diriyah': 'الدرعية',
  'Tarut': 'تاروت',
  'Duba': 'ضباء',
  'Buqayq': 'بقيق',
  'Umluj': 'أملج',
  'Dhahran': 'الظهران',
  'Sharurah': 'شرورة',
  'Samtah': 'صامطة',
  'Muzahmiyah': 'المزاحمية',
  'Jumum': 'الجموم',
  'Ranyah': 'رنية',
  'Badayea': 'البدائع',
  'Tayma': 'تيماء',
  'Nuairiyah': 'النعيرية',
  'Dumat Aljandal': 'دومة الجندل',
  'Midhnab': 'المذنب',
  'Bukayriyah': 'البكيرية',
  'Khurmah': 'الخرمة',
  'Ras Tanura': 'رأس تنورة',
  'Uyun': 'العيون',
  'Majardah': 'المجاردة',
  'Bish': 'بيش',
  'Thadiq': 'ثادق',
  'Hanakiyah': 'الحناكية',
  'Ula': 'العلا',
  'Turbah': 'تربة',
  'Dharmaa': 'ضرماء',
  'Asyah': 'الأسياح',
  'Tuwal': 'طوال',
  'Mahayil Asir': 'محايل عسير',
  'Qaisumah': 'القيصومة',
  'Hawtat Bani Tamim': 'حوطة بني تميم',
  'Aidabi': 'عيدابي',
  'Rijal Almaa': 'رجال ألمع',
  'Shamli': 'الشملي',
  'Haql': 'حقل',
  'Qawz': 'القوز',
  'Namas': 'النماص',
  'Afif': 'عفيف',
  'Haid': 'حائط',
  // Add more mappings as needed
};

// Count changes
let changesCount = 0;

// Replace all instances of 'مدينة English' with proper Arabic names
Object.entries(cityNameMap).forEach(([englishName, arabicName]) => {
  const searchPattern = new RegExp(`arabicName: 'مدينة ${englishName}'`, 'g');
  const replacement = `arabicName: '${arabicName}'`;
  
  // Check if the pattern exists
  if (fileContent.match(searchPattern)) {
    fileContent = fileContent.replace(searchPattern, replacement);
    changesCount++;
  }
});

// Special case for King Abdullah Economic City
fileContent = fileContent.replace(
  "arabicName: 'مدينة ملك عبد الله الاقتصادية'",
  "arabicName: 'مدينة الملك عبدالله الاقتصادية'"
);

// Write the updated content back to the file
fs.writeFileSync(mockCitiesFilePath, fileContent, 'utf8');

console.log(`Done! Modified ${changesCount} city names in the mock data.`); 