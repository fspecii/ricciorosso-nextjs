const fs = require('fs');
const path = require('path');

// Read the JSON file
const assetsPath = path.join(__dirname, '../public/assets.json');
const assets = JSON.parse(fs.readFileSync(assetsPath, 'utf8'));

// Create images directory if it doesn't exist
const imagesDir = path.join(__dirname, '../public/images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Extract each image
assets.forEach(asset => {
  const { key, base64 } = asset;

  // Extract the base64 data and mime type
  const matches = base64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);

  if (!matches || matches.length !== 3) {
    console.error(`Invalid base64 format for ${key}`);
    return;
  }

  const mimeType = matches[1];
  const base64Data = matches[2];

  // Determine file extension from mime type
  const extension = mimeType.split('/')[1] || 'png';
  const fileName = `${key}.${extension}`;
  const filePath = path.join(imagesDir, fileName);

  // Convert base64 to buffer and save
  const imageBuffer = Buffer.from(base64Data, 'base64');
  fs.writeFileSync(filePath, imageBuffer);

  console.log(`✓ Extracted: ${fileName} (${(imageBuffer.length / 1024).toFixed(2)} KB)`);
});

console.log(`\n✓ Extracted ${assets.length} images to /public/images/`);
