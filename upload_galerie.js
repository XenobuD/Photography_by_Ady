// Script pentru upload automat imagini din toate subfolderele D:\Adita\Imagini_Galerie pe Cloudinary și Supabase
// Rulează: node upload_galerie.js

const fs = require('fs');
const path = require('path');
const cloudinary = require('cloudinary').v2;
const { createClient } = require('@supabase/supabase-js');
const localConfig = require('./config.local.js');

// Configurare Cloudinary
cloudinary.config({
  cloud_name: localConfig.cloudinary.cloudName,
  api_key: localConfig.cloudinary.apiKey,
  api_secret: localConfig.cloudinary.apiSecret,
});

// Configurare Supabase
const supabase = createClient(localConfig.supabase.url, localConfig.supabase.anonKey);

const rootDir = path.join('D:', 'Adita', 'Imagini_Galerie');

async function uploadFolderImages() {
  const categories = fs.readdirSync(rootDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const category of categories) {
    const categoryPath = path.join(rootDir, category);
    const files = fs.readdirSync(categoryPath).filter(f => /\.(jpg|jpeg|png|gif)$/i.test(f));
    for (const file of files) {
      const filePath = path.join(categoryPath, file);
      const title = path.parse(file).name;
      try {
        // Upload pe Cloudinary
        const result = await cloudinary.uploader.upload(filePath, {
          folder: `galerie/${category}`
        });
        // Salvează în Supabase
        const { error } = await supabase.from('gallery_images').insert({
          title,
          category,
          cloudinary_url: result.secure_url,
          cloudinary_public_id: result.public_id,
          display_order: Math.floor(Date.now() / 1000)
        });
        if (error) {
          console.error('Supabase error:', error.message);
        } else {
          console.log(`OK: ${category}/${file}`);
        }
      } catch (err) {
        console.error(`Eroare la ${category}/${file}:`, err.message);
      }
    }
  }
}

uploadFolderImages();
