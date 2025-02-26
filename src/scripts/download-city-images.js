// Script to download city images from Unsplash
const fs = require('fs');
const path = require('path');
const https = require('https');

// Create the cities directory if it doesn't exist
const citiesDir = path.join(process.cwd(), 'public', 'images', 'cities');
if (!fs.existsSync(citiesDir)) {
  fs.mkdirSync(citiesDir, { recursive: true });
  console.log('Created cities directory');
}

// List of major Saudi cities
const majorCities = [
  { name: 'riyadh', query: 'riyadh saudi arabia' },
  { name: 'jeddah', query: 'jeddah saudi arabia' },
  { name: 'makkah', query: 'mecca saudi arabia' },
  { name: 'madinah', query: 'medina saudi arabia' },
  { name: 'dammam', query: 'dammam saudi arabia' },
];

// Default city images (for cities without specific images)
const defaultImages = [
  { name: 'default1', query: 'saudi arabia city' },
  { name: 'default2', query: 'saudi arabia architecture' },
  { name: 'default3', query: 'saudi arabia modern' },
  { name: 'default4', query: 'saudi arabia landscape' },
  { name: 'default5', query: 'saudi arabia desert' },
];

// Function to download an image from Unsplash
const downloadImage = (name, query) => {
  const filePath = path.join(citiesDir, `${name}.jpg`);
  
  // Skip if the file already exists
  if (fs.existsSync(filePath)) {
    console.log(`Image for ${name} already exists, skipping...`);
    return Promise.resolve();
  }
  
  // Unsplash Source API
  const url = `https://source.unsplash.com/1200x800/?${encodeURIComponent(query)}`;
  
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      // Handle redirects from Unsplash
      if (response.statusCode === 302) {
        https.get(response.headers.location, (finalResponse) => {
          const file = fs.createWriteStream(filePath);
          finalResponse.pipe(file);
          
          file.on('finish', () => {
            file.close();
            console.log(`Downloaded image for ${name}`);
            resolve();
          });
          
          file.on('error', (err) => {
            fs.unlink(filePath, () => {}); // Delete the file if there's an error
            reject(err);
          });
        }).on('error', reject);
      } else {
        const file = fs.createWriteStream(filePath);
        response.pipe(file);
        
        file.on('finish', () => {
          file.close();
          console.log(`Downloaded image for ${name}`);
          resolve();
        });
        
        file.on('error', (err) => {
          fs.unlink(filePath, () => {}); // Delete the file if there's an error
          reject(err);
        });
      }
    }).on('error', reject);
  });
};

// Download all images
async function downloadAllImages() {
  try {
    // Download major city images
    for (const city of majorCities) {
      await downloadImage(city.name, city.query);
      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    // Download default images
    for (const image of defaultImages) {
      await downloadImage(image.name, image.query);
      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    console.log('All images downloaded successfully!');
  } catch (error) {
    console.error('Error downloading images:', error);
  }
}

// Run the download function
downloadAllImages();
