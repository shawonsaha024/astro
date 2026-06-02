const fs = require('fs');
const { createCanvas } = require('canvas');
const sharp = require('sharp');
const path = require('path');

// Ensure public directory exists
const publicDir = path.join(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Create favicon.ico (32x32)
async function generateFavicon() {
  const canvas = createCanvas(32, 32);
  const ctx = canvas.getContext('2d');
  
  // Draw circle background
  ctx.fillStyle = '#4F46E5';
  ctx.beginPath();
  ctx.arc(16, 16, 14, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw 'S' shape
  ctx.fillStyle = '#FFFFFF';
  
  // Outer circle
  ctx.beginPath();
  ctx.arc(16, 16, 10, 0, Math.PI * 2);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.stroke();
  
  // Inner circle
  ctx.beginPath();
  ctx.arc(16, 16, 6, 0, Math.PI * 2);
  ctx.fill();
  
  // Save as favicon.ico
  const buffer = canvas.toBuffer('image/png');
  await sharp(buffer)
    .resize(32, 32)
    .toFile(path.join(publicDir, 'favicon.ico'));
    
  // Generate other sizes
  await Promise.all([
    // Standard favicon sizes
    sharp(buffer).resize(16, 16).toFile(path.join(publicDir, 'favicon-16x16.png')),
    sharp(buffer).resize(32, 32).toFile(path.join(publicDir, 'favicon-32x32.png')),
    
    // Apple touch icon
    sharp(buffer)
      .resize(180, 180)
      .toFile(path.join(publicDir, 'apple-touch-icon.png')),
      
    // Android/Chrome
    sharp(buffer)
      .resize(192, 192)
      .toFile(path.join(publicDir, 'android-chrome-192x192.png')),
    sharp(buffer)
      .resize(512, 512)
      .toFile(path.join(publicDir, 'android-chrome-512x512.png')),
  ]);
  
  // Generate site.webmanifest
  const manifest = {
    name: 'Shadhana Occult World',
    short_name: 'Shadhana',
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    theme_color: '#4F46E5',
    background_color: '#FFFFFF',
    display: 'standalone',
  };
  
  fs.writeFileSync(
    path.join(publicDir, 'site.webmanifest'),
    JSON.stringify(manifest, null, 2)
  );
  
  console.log('Favicon files generated successfully!');
}

generateFavicon().catch(console.error);
