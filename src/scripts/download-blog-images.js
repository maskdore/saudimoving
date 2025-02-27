const fs = require('fs');
const path = require('path');
const https = require('https');
const sharp = require('sharp');

// Create directories if they don't exist
const createDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
};

// Download image from URL
const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(filepath)) {
      console.log(`File already exists: ${filepath}`);
      return resolve();
    }

    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        return reject(new Error(`Failed to download image: ${response.statusCode}`));
      }

      const fileStream = fs.createWriteStream(filepath);
      response.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`Downloaded: ${filepath}`);
        resolve();
      });

      fileStream.on('error', (err) => {
        fs.unlink(filepath, () => {}); // Delete the file if there's an error
        reject(err);
      });
    }).on('error', reject);
  });
};

// Generate a placeholder image with text
const generatePlaceholderImage = async (width, height, text, filepath) => {
  if (fs.existsSync(filepath)) {
    console.log(`File already exists: ${filepath}`);
    return;
  }

  // Generate a random color
  const r = Math.floor(Math.random() * 200);
  const g = Math.floor(Math.random() * 200);
  const b = Math.floor(Math.random() * 200);

  try {
    // Create a colored rectangle with text
    await sharp({
      create: {
        width,
        height,
        channels: 4,
        background: { r, g, b, alpha: 1 }
      }
    })
    .composite([
      {
        input: {
          text: {
            text: text.replace(/-/g, ' '),
            font: 'sans-serif',
            fontSize: Math.floor(width / 20),
            align: 'center'
          }
        },
        gravity: 'center'
      }
    ])
    .jpeg()
    .toFile(filepath);

    console.log(`Generated: ${filepath}`);
  } catch (err) {
    console.error(`Error generating image: ${err.message}`);
    throw err;
  }
};

// Main function
async function main() {
  const publicDir = path.join(process.cwd(), 'public');
  
  // Create directories
  const blogImagesDir = path.join(publicDir, 'images', 'blog');
  const authorImagesDir = path.join(publicDir, 'images', 'authors');
  const categoriesImagesDir = path.join(publicDir, 'images', 'blog', 'categories');
  
  createDir(blogImagesDir);
  createDir(authorImagesDir);
  createDir(categoriesImagesDir);
  
  // Author images
  const authors = [
    { id: 'ahmed-alfarsi', gender: 'male' },
    { id: 'nora-alsaeed', gender: 'female' },
    { id: 'khalid-alotaibi', gender: 'male' },
    { id: 'fatima-alzahrani', gender: 'female' },
    { id: 'saad-alshammari', gender: 'male' }
  ];
  
  // Blog post images
  const blogPosts = [
    { id: 'comprehensive-guide-to-furniture-packing', category: 'packing' },
    { id: 'how-to-choose-reliable-moving-company-in-saudi-arabia', category: 'services' },
    { id: 'comprehensive-moving-checklist', category: 'planning' },
    { id: 'riyadh-moving-guide', category: 'cities' },
    { id: 'packing-and-protecting-electronics-during-moving', category: 'packing' },
    { id: 'organizing-new-home-after-moving', category: 'home' },
    { id: 'moving-with-children-tips-for-families', category: 'family' },
    { id: 'packing-valuable-and-fragile-items-guide', category: 'packing' },
    { id: 'jeddah-moving-guide-challenges-and-solutions', category: 'cities' },
    { id: 'smart-storage-solutions-for-small-homes-after-moving', category: 'home' },
    { id: 'long-term-furniture-storage-options', category: 'storage' },
    { id: 'moving-in-mountainous-areas-challenges-and-solutions', category: 'special' },
    { id: 'rearranging-and-styling-furniture-in-new-home', category: 'home' },
    { id: 'moving-in-coastal-areas-dealing-with-humidity-and-salt', category: 'special' },
    { id: 'moving-and-reinstalling-smart-home-systems', category: 'tech' }
  ];
  
  // Category images
  const categories = [
    'moving-tips',
    'packing-guides',
    'city-guides',
    'company-reviews',
    'storage-solutions',
    'home-organization',
    'moving-with-family',
    'smart-home'
  ];
  
  // Download author images
  for (const author of authors) {
    const gender = author.gender;
    const randomNum = Math.floor(Math.random() * 100) + 1;
    const url = `https://randomuser.me/api/portraits/${gender === 'female' ? 'women' : 'men'}/${randomNum}.jpg`;
    const filepath = path.join(authorImagesDir, `${author.id}.jpg`);
    await downloadImage(url, filepath);
  }
  
  // Generate blog post images
  for (const post of blogPosts) {
    const width = 1200;
    const height = 800;
    const filepath = path.join(blogImagesDir, `${post.id}.jpg`);
    await generatePlaceholderImage(width, height, post.id, filepath);
  }
  
  // Generate category images
  for (const category of categories) {
    const width = 800;
    const height = 600;
    const filepath = path.join(categoriesImagesDir, `${category}.jpg`);
    await generatePlaceholderImage(width, height, category, filepath);
  }
  
  console.log('All images processed successfully!');
}

main().catch(console.error);
