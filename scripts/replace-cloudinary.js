import fs from 'fs';
import path from 'path';

const endpoint = 'https://ik.imagekit.io/zwyhhdykxi/';
const transformQuery = '?tr=w-1280,q-75,f-auto';

// Find files to process
import { execSync } from 'child_process';
const grepCommand = `grep -rlI "https://res.cloudinary.com/" src/ public/ data/ constants/ scripts/ 2>/dev/null || true`;
const filesToProcess = execSync(grepCommand).toString().split('\n').filter(Boolean);

console.log(`Found ${filesToProcess.length} files with Cloudinary URLs.`);

let totalReplaced = 0;

for (const file of filesToProcess) {
  if (file === 'scripts/replace-cloudinary.js') continue;
  
  let content = fs.readFileSync(file, 'utf8');
  let replacedCount = 0;

  content = content.replace(/https:\/\/res\.cloudinary\.com\/[^\/]+\/(image|video)\/upload\/(?:v\d+\/)?([^"'\s]+)/g, (match, type, imagePath) => {
    replacedCount++;
    totalReplaced++;
    // If it's a video, we might not want the tr query
    if (type === 'video' || imagePath.endsWith('.mp4')) {
      return `${endpoint}${imagePath}`;
    }
    // For images, add the transform query
    return `${endpoint}${imagePath}${transformQuery}`;
  });

  if (replacedCount > 0) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Replaced ${replacedCount} URLs in ${file}`);
  }
}

console.log(`\nFinished! Replaced a total of ${totalReplaced} URLs.`);
