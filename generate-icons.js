const fs = require('fs');
const path = require('path');

// SVG content for app icon with Akira Lance branding
const createIconSVG = (size) => `
<svg width="${size}" height="${size}" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <!-- Background gradient -->
  <defs>
    <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1DB954;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0f7a35;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="musicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#e0e0e0;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <rect width="1024" height="1024" rx="180" fill="url(#bgGradient)"/>
  
  <!-- Large music note -->
  <g transform="translate(300, 200)">
    <!-- Note stem -->
    <rect x="330" y="100" width="45" height="380" rx="22.5" fill="url(#musicGradient)"/>
    
    <!-- Note head (ellipse) -->
    <ellipse cx="312" cy="480" rx="110" ry="85" fill="url(#musicGradient)"/>
    
    <!-- Flag at top -->
    <path d="M 375 100 Q 450 80, 480 150 Q 490 200, 460 240 Q 420 260, 375 250 Z" fill="url(#musicGradient)"/>
  </g>
  
  <!-- Text: AKIRA -->
  <text x="512" y="680" font-family="Arial, sans-serif" font-size="120" font-weight="bold" 
        fill="#ffffff" text-anchor="middle" letter-spacing="8">AKIRA</text>
  
  <!-- Text: LANCE -->
  <text x="512" y="800" font-family="Arial, sans-serif" font-size="100" font-weight="bold" 
        fill="#ffffff" text-anchor="middle" letter-spacing="6">LANCE</text>
  
  <!-- Decorative sound waves -->
  <g opacity="0.3">
    <path d="M 100 350 Q 150 320, 200 350" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M 100 380 Q 150 350, 200 380" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M 100 410 Q 150 380, 200 410" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round"/>
  </g>
</svg>
`;

// SVG for splash screen
const createSplashSVG = () => `
<svg width="1242" height="2436" viewBox="0 0 1242 2436" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="splashBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1a1a;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#1DB954;stop-opacity:0.3" />
      <stop offset="100%" style="stop-color:#1a1a1a;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="noteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1DB954;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0f7a35;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <rect width="1242" height="2436" fill="url(#splashBg)"/>
  
  <!-- Large centered music note -->
  <g transform="translate(400, 900)">
    <rect x="165" y="50" width="60" height="500" rx="30" fill="url(#noteGradient)"/>
    <ellipse cx="135" cy="550" rx="145" ry="115" fill="url(#noteGradient)"/>
    <path d="M 225 50 Q 330 20, 370 120 Q 385 190, 340 250 Q 280 280, 225 265 Z" fill="url(#noteGradient)"/>
  </g>
  
  <!-- App name -->
  <text x="621" y="1650" font-family="Arial, sans-serif" font-size="140" font-weight="bold" 
        fill="#1DB954" text-anchor="middle" letter-spacing="10">AKIRA LANCE</text>
  
  <!-- Subtitle -->
  <text x="621" y="1780" font-family="Arial, sans-serif" font-size="70" font-weight="normal" 
        fill="#ffffff" text-anchor="middle" letter-spacing="4" opacity="0.8">MP3 PLAYER</text>
  
  <!-- Decorative elements -->
  <circle cx="250" cy="500" r="12" fill="#1DB954" opacity="0.5"/>
  <circle cx="992" cy="650" r="16" fill="#1DB954" opacity="0.4"/>
  <circle cx="180" cy="1900" r="10" fill="#1DB954" opacity="0.6"/>
  <circle cx="1050" cy="1950" r="14" fill="#1DB954" opacity="0.5"/>
</svg>
`;

// SVG for adaptive icon
const createAdaptiveIconSVG = () => `
<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="adaptiveBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1DB954;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0f7a35;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Foreground only (no background for adaptive icon) -->
  <!-- Large music note -->
  <g transform="translate(300, 200)">
    <rect x="330" y="100" width="45" height="380" rx="22.5" fill="#ffffff"/>
    <ellipse cx="312" cy="480" rx="110" ry="85" fill="#ffffff"/>
    <path d="M 375 100 Q 450 80, 480 150 Q 490 200, 460 240 Q 420 260, 375 250 Z" fill="#ffffff"/>
  </g>
  
  <!-- Text -->
  <text x="512" y="680" font-family="Arial, sans-serif" font-size="120" font-weight="bold" 
        fill="#ffffff" text-anchor="middle" letter-spacing="8">AKIRA</text>
  <text x="512" y="800" font-family="Arial, sans-serif" font-size="100" font-weight="bold" 
        fill="#ffffff" text-anchor="middle" letter-spacing="6">LANCE</text>
</svg>
`;

// Create assets directory if it doesn't exist
const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Write SVG files
fs.writeFileSync(path.join(assetsDir, 'icon.svg'), createIconSVG(1024));
fs.writeFileSync(path.join(assetsDir, 'splash.svg'), createSplashSVG());
fs.writeFileSync(path.join(assetsDir, 'adaptive-icon.svg'), createAdaptiveIconSVG());

console.log('✅ SVG assets created successfully!');
console.log('\nGenerated files:');
console.log('  - assets/icon.svg (App Icon)');
console.log('  - assets/splash.svg (Splash Screen)');
console.log('  - assets/adaptive-icon.svg (Android Adaptive Icon)');
console.log('\nTo convert SVGs to PNG:');
console.log('  1. Visit: https://cloudconvert.com/svg-to-png');
console.log('  2. Upload the SVG files');
console.log('  3. Convert and download as PNG');
console.log('  4. Replace the .svg files with .png files in assets/');
console.log('\nOr install sharp and run: npm install sharp && node convert-icons.js');
