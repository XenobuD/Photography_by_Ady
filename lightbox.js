// Lightbox functionality for gallery images
(function() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');

  // Funcție pentru a adăuga event listeners la toate imaginile din galerie
  function initLightbox() {
    // Selectează toate imaginile din gallery (Galerie.html și index.html)
    const galleryImages = document.querySelectorAll(
      '.image-card img, .gallery-grid img, .gallery-grid-five img, .gallery-row img'
    );

    galleryImages.forEach(img => {
      img.style.cursor = 'pointer';

      img.addEventListener('click', function() {
        openLightbox(this);
      });
    });
  }

  // Deschide lightbox cu imaginea selectată
  function openLightbox(img) {
    lightbox.style.display = 'block';
    lightboxImg.src = img.src;
    lightboxCaption.textContent = img.alt || '';

    // Previne scroll pe body când lightbox e deschis
    document.body.style.overflow = 'hidden';
  }

  // Închide lightbox
  function closeLightbox() {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
    document.body.style.overflow = 'auto';
  }

  // Event listeners pentru închidere
  closeBtn.addEventListener('click', closeLightbox);

  // Închide la click pe fundal (nu pe imagine)
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox || e.target === lightboxImg) {
      closeLightbox();
    }
  });

  // Închide cu tasta ESC
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.style.display === 'block') {
      closeLightbox();
    }
  });

  // Suport pentru swipe pe mobile (închide la swipe down)
  let touchStartY = 0;
  lightbox.addEventListener('touchstart', function(e) {
    touchStartY = e.touches[0].clientY;
  });

  lightbox.addEventListener('touchend', function(e) {
    const touchEndY = e.changedTouches[0].clientY;
    const deltaY = touchEndY - touchStartY;

    // Închide dacă swipe down > 50px
    if (deltaY > 50) {
      closeLightbox();
    }
  });

  // Inițializează lightbox când pagina se încarcă
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLightbox);
  } else {
    initLightbox();
  }

  // Re-inițializează după ce galeria dinamică se încarcă
  // Așteaptă 1 secundă pentru ca imaginile dinamice să fie adăugate
  setTimeout(initLightbox, 1000);

  // Observer pentru imagini adăugate dinamic
  const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.addedNodes.length) {
        initLightbox();
      }
    });
  });

  // Observă modificările în galerie
  const galleryContainers = document.querySelectorAll('.gallery-grid, .poze-nunti, .poze-botezuri, .poze-cununii, .poze-majorate, .poze-albume');
  galleryContainers.forEach(container => {
    if (container) {
      observer.observe(container, {
        childList: true,
        subtree: true
      });
    }
  });
})();
