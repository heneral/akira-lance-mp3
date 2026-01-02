const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

const assetsDir = path.join(__dirname, 'assets');

async function convertSVGtoPNG() {
  console.log('🔄 Converting SVG files to PNG...\n');

  try {
    // Check if sharp is installed
    try {
      require.resolve('sharp');
    } catch (e) {
      console.log('📦 Installing sharp package...');
      await execPromise('npm install sharp');
      console.log('✅ Sharp installed!\n');
    }

    const sharp = require('sharp');

    // Convert icon.svg to icon.png (1024x1024)
    console.log('Converting icon.svg -> icon.png...');
    await sharp(path.join(assetsDir, 'icon.svg'))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, 'icon.png'));
    console.log('✅ icon.png created (1024x1024)');

    // Convert splash.svg to splash.png (1242x2436)
    console.log('Converting splash.svg -> splash.png...');
    await sharp(path.join(assetsDir, 'splash.svg'))
      .resize(1242, 2436)
      .png()
      .toFile(path.join(assetsDir, 'splash.png'));
    console.log('✅ splash.png created (1242x2436)');

    // Convert adaptive-icon.svg to adaptive-icon.png (1024x1024)
    console.log('Converting adaptive-icon.svg -> adaptive-icon.png...');
    await sharp(path.join(assetsDir, 'adaptive-icon.svg'))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, 'adaptive-icon.png'));
    console.log('✅ adaptive-icon.png created (1024x1024)');

    console.log('\n🎉 All icons converted successfully!');
    console.log('\nYour app now has custom Akira Lance branding!');
    console.log('Restart your app to see the new icons.');

  } catch (error) {
    console.error('❌ Error converting icons:', error.message);
    console.log('\n📝 Alternative method:');
    console.log('  1. Visit: https://cloudconvert.com/svg-to-png');
    console.log('  2. Upload assets/icon.svg, splash.svg, adaptive-icon.svg');
    console.log('  3. Convert and save as PNG in the assets folder');
  }
}

convertSVGtoPNG();
