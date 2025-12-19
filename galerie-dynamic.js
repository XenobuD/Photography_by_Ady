// Initialize Supabase pentru galeria publică
const { createClient } = supabase;
const supabaseClient = createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);

// Load gallery dynamically from Supabase
async function loadDynamicGallery() {
  try {
    const { data, error } = await supabaseClient
      .from('gallery_images')
      .select('*')
      .order('display_order', { ascending: false });

    if (error) {
      console.error('Eroare la încărcare galerie:', error);
      return;
    }

    // Grupare pe categorii
    const categorizedImages = {
      'Nunta': [],
      'Botez': [],
      'Cununie': [],
      'Majorate': [],
      'Albume': []
    };

    data.forEach(img => {
      if (categorizedImages[img.category]) {
        categorizedImages[img.category].push(img);
      }
    });

    // Populare secțiuni galerie
    populateSection('poze-nunti', categorizedImages['Nunta']);
    populateSection('poze-botez', categorizedImages['Botez']);
    populateSection('poze-cununie', categorizedImages['Cununie']);
    populateSection('majorate', categorizedImages['Majorate']);
    populateSection('albume', categorizedImages['Albume']);

  } catch (error) {
    console.error('Eroare la încărcare galerie:', error);
  }
}

function populateSection(sectionClass, images) {
  const section = document.querySelector(`.${sectionClass}`);
  if (!section) return;

  const galleryGrid = section.querySelector('.gallery-grid');
  if (!galleryGrid) return;

  // Șterge conținutul existent (hardcoded)
  galleryGrid.innerHTML = '';

  if (images.length === 0) {
    galleryGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #888; padding: 40px;">Nu există imagini în această categorie.</p>';
    return;
  }

  images.forEach(img => {
    const div = document.createElement('div');
    div.className = 'image-card';
    div.innerHTML = `<img class="lazy-img" data-src="${img.cloudinary_url}" alt="${img.title}" />`;
    galleryGrid.appendChild(div);
  });

  // Re-initialize lazy loading pentru noile imagini
  initLazyLoadingForNewImages();
}

function initLazyLoadingForNewImages() {
  const lazyImages = document.querySelectorAll('.lazy-img:not(.loaded)');

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        const src = img.getAttribute('data-src');

        if (src) {
          img.classList.add('loading');
          img.src = src;

          img.onload = () => {
            img.classList.remove('loading');
            img.classList.add('loaded');
          };

          observer.unobserve(img);
        }
      }
    });
  }, {
    rootMargin: '50px'
  });

  lazyImages.forEach(img => imageObserver.observe(img));
}

// Load gallery when page loads
document.addEventListener('DOMContentLoaded', () => {
  loadDynamicGallery();
});
