import fs from 'fs';
import path from 'path';

/**
 * Reads the public/img directory and finds all image variations for a given base number.
 * Example: baseNumber "2" matches "2.png", "2.1.png", "2.3.PNG", etc.
 */
export function getProductImageVariations(baseNumber: string): string[] {
  try {
    const imgDir = path.join(process.cwd(), 'public', 'img');
    const files = fs.readdirSync(imgDir);

    const imageExtRegex = /\.(png|jpe?g|webp|gif)$/i;
    
    const matchedFiles = files.filter(file => {
      if (!imageExtRegex.test(file)) return false; 
      
      const nameWithoutExt = file.replace(imageExtRegex, '');
      
      // Match exactly the base number OR the base number followed by a dot (e.g. "2.1")
      return nameWithoutExt === baseNumber || nameWithoutExt.startsWith(`${baseNumber}.`);
    });
    
    // Sort them so the base number comes first, then numerically sorted variants
    matchedFiles.sort((a, b) => {
      const aName = a.replace(imageExtRegex, '');
      const bName = b.replace(imageExtRegex, '');
      if (aName === baseNumber) return -1;
      if (bName === baseNumber) return 1;
      return aName.localeCompare(bName, undefined, { numeric: true });
    });

    // Map to relative paths for the Next.js `<Image>` component
    return matchedFiles.map(file => `/img/${file}`);
  } catch (error) {
    console.error("Error reading image variations:", error);
    // Fallback if fs fails
    return [`/img/${baseNumber}.png`];
  }
}
