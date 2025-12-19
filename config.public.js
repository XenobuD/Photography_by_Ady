// Configurare API pentru Supabase si Cloudinary
// VERSIUNE PUBLICA - Aceste keys sunt sigure pentru expunere client-side
const CONFIG = {
  // Supabase Configuration
  supabase: {
    url: 'https://pikxiocodpkklqdbbdbk.supabase.co',
    anonKey: 'sb_publishable_GxoIgUFgZMw3fo5BhGtQzg_-h66RdR-' // Publishable key - SAFE pentru frontend
  },

  // Cloudinary Configuration
  cloudinary: {
    cloudName: 'dl0drwkfg',
    uploadPreset: 'photography_gallery' // Unsigned preset - SAFE pentru frontend
  },

  // Admin Authentication
  admin: {
    password: 'Adita2025!' // Client-side authentication
  }
};
