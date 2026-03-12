import { Jimp } from 'jimp';

async function printImage() {
  try {
    const image = await Jimp.read('https://res.cloudinary.com/dhlxcif1m/image/upload/v1773018944/l5lxuhicbwaondfabno8.png');
    image.resize({ w: 320, h: 80 });
    image.greyscale();
    
    let ascii = '';
    const chars = ' .:-=+*#%@';
    
    for (let y = 0; y < image.bitmap.height; y++) {
      for (let x = 0; x < image.bitmap.width; x++) {
        const color = image.getPixelColor(x, y);
        const r = (color >> 24) & 255;
        const charIndex = Math.floor((r / 255) * (chars.length - 1));
        ascii += chars[charIndex];
      }
      ascii += '\n';
    }
    console.log(ascii);
  } catch (err) {
    console.error(err);
  }
}

printImage();
