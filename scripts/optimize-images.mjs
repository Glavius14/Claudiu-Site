/**
 * Image Optimization Script
 * 
 * Converts all JPG images to WebP format with multiple sizes
 * and generates LQIP blur placeholders
 * 
 * Usage: node scripts/optimize-images.mjs
 */

import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const INPUT_DIR = path.join(PROJECT_ROOT, 'public', 'images');
const OUTPUT_DIR = path.join(PROJECT_ROOT, 'public', 'images-optimized');

// Output sizes for responsive images
const SIZES = [400, 800, 1200, 1920];
const WEBP_QUALITY = 80;
const PLACEHOLDER_SIZE = 20;

async function optimizeImages() {
    console.log('🚀 Starting image optimization...\n');

    // Create output directory
    await mkdir(OUTPUT_DIR, { recursive: true });

    // Get all JPG files
    const files = await readdir(INPUT_DIR);
    const jpgFiles = files.filter(f => /\.(jpg|jpeg)$/i.test(f));

    console.log(`Found ${jpgFiles.length} images to process\n`);

    const placeholders = {};

    for (const file of jpgFiles) {
        const inputPath = path.join(INPUT_DIR, file);
        const baseName = path.parse(file).name;

        console.log(`Processing: ${file}`);

        try {
            const image = sharp(inputPath);
            const metadata = await image.metadata();

            // Generate responsive WebP images
            for (const size of SIZES) {
                if (metadata.width >= size) {
                    const outputPath = path.join(OUTPUT_DIR, `${baseName}-${size}w.webp`);
                    await image
                        .clone()
                        .resize(size, null, { withoutEnlargement: true })
                        .webp({ quality: WEBP_QUALITY })
                        .toFile(outputPath);

                    console.log(`  ✓ ${baseName}-${size}w.webp`);
                }
            }

            // Generate LQIP placeholder (tiny blurred base64)
            const placeholderBuffer = await image
                .clone()
                .resize(PLACEHOLDER_SIZE, PLACEHOLDER_SIZE, { fit: 'cover' })
                .blur(5)
                .webp({ quality: 20 })
                .toBuffer();

            placeholders[file] = `data:image/webp;base64,${placeholderBuffer.toString('base64')}`;
            console.log(`  ✓ LQIP placeholder generated`);

        } catch (error) {
            console.error(`  ✗ Error processing ${file}:`, error.message);
        }

        console.log('');
    }

    // Generate placeholder TypeScript file
    const placeholderCode = `/**
 * Auto-generated LQIP placeholders
 * Generated on: ${new Date().toISOString()}
 */

export const IMAGE_PLACEHOLDERS: Record<string, string> = ${JSON.stringify(placeholders, null, 2)};

export function getPlaceholder(imageUrl: string): string {
  const filename = imageUrl.split('/').pop() || '';
  return IMAGE_PLACEHOLDERS[filename] || IMAGE_PLACEHOLDERS[Object.keys(IMAGE_PLACEHOLDERS)[0]];
}
`;

    const placeholderPath = path.join(PROJECT_ROOT, 'image-placeholders-generated.ts');
    await import('fs').then(fs =>
        fs.writeFileSync(placeholderPath, placeholderCode, 'utf-8')
    );

    console.log('✅ Optimization complete!');
    console.log(`\nOutput directory: ${OUTPUT_DIR}`);
    console.log(`Placeholder file: ${placeholderPath}`);
    console.log('\nNext steps:');
    console.log('1. Update constants.ts to use new image paths');
    console.log('2. Replace image-placeholders.ts with generated file');
}

optimizeImages().catch(console.error);
