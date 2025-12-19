// ===== LAZY LOADING IMAGINI =====
document.addEventListener("DOMContentLoaded", () => {
  const lazyImages = document.querySelectorAll('.lazy-img');

  // Intersection Observer pentru lazy loading
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        const src = img.getAttribute('data-src');

        if (src) {
          // Adaugă clasa loading pentru skeleton
          img.classList.add('loading');

          // Încarcă imaginea
          img.src = src;

          // Când se încarcă, elimină skeleton
          img.onload = () => {
            img.classList.remove('loading');
            img.classList.add('loaded');
          };

          // Elimină observarea după încărcare
          observer.unobserve(img);
        }
      }
    });
  }, {
    rootMargin: '50px' // Încarcă imagini cu 50px înainte să fie vizibile
  });

  // Observă toate imaginile lazy
  lazyImages.forEach(img => imageObserver.observe(img));
});

// ===== LIGHTBOX FULLSCREEN COMPLET =====
window.addEventListener("load", () => {
  const images = Array.from(document.querySelectorAll('.image-card img'));
  let currentIndex = -1;
  let currentOverlay = null;

  const showImage = (index) => {
    // Elimină overlay-ul existent dacă există
    if (currentOverlay) {
      currentOverlay.remove();
    }

    const fullscreen = document.createElement('div');
    fullscreen.classList.add('fullscreen-overlay');
    fullscreen.style.position = 'fixed';
    fullscreen.style.top = 0;
    fullscreen.style.left = 0;
    fullscreen.style.width = '100vw';
    fullscreen.style.height = '100vh';
    fullscreen.style.background = 'rgba(0, 0, 0, 0.95)';
    fullscreen.style.display = 'flex';
    fullscreen.style.justifyContent = 'center';
    fullscreen.style.alignItems = 'center';
    fullscreen.style.zIndex = 99999;
    fullscreen.style.transition = 'opacity 0.3s ease';
    fullscreen.style.opacity = 0;

    // Clonează imaginea (folosește src dacă e deja încărcată, altfel data-src)
    const clone = document.createElement('img');
    clone.src = images[index].src || images[index].getAttribute('data-src');
    clone.style.maxWidth = '90%';
    clone.style.maxHeight = '90%';
    clone.style.borderRadius = '10px';
    clone.style.boxShadow = '0 0 50px rgba(255,255,255,0.3)';
    clone.style.objectFit = 'contain';

    // Butoane navigare
    const btnPrev = document.createElement('button');
    btnPrev.innerHTML = '&#8592;';
    btnPrev.className = 'nav-button left';
    btnPrev.setAttribute('aria-label', 'Imagine anterioară');

    const btnNext = document.createElement('button');
    btnNext.innerHTML = '&#8594;';
    btnNext.className = 'nav-button right';
    btnNext.setAttribute('aria-label', 'Imagine următoare');

    // Buton închidere
    const btnClose = document.createElement('button');
    btnClose.innerHTML = '&times;';
    btnClose.style.position = 'absolute';
    btnClose.style.top = '20px';
    btnClose.style.right = '30px';
    btnClose.style.fontSize = '3rem';
    btnClose.style.color = 'white';
    btnClose.style.background = 'transparent';
    btnClose.style.border = 'none';
    btnClose.style.cursor = 'pointer';
    btnClose.style.zIndex = 100001;
    btnClose.setAttribute('aria-label', 'Închide');

    // Counter imagini
    const counter = document.createElement('div');
    counter.textContent = `${index + 1} / ${images.length}`;
    counter.style.position = 'absolute';
    counter.style.top = '30px';
    counter.style.left = '50%';
    counter.style.transform = 'translateX(-50%)';
    counter.style.color = 'white';
    counter.style.fontSize = '1.2rem';
    counter.style.fontWeight = 'bold';
    counter.style.zIndex = 100001;

    // Event handlers
    btnPrev.onclick = (e) => {
      e.stopPropagation();
      currentIndex = (index - 1 + images.length) % images.length;
      showImage(currentIndex);
    };

    btnNext.onclick = (e) => {
      e.stopPropagation();
      currentIndex = (index + 1) % images.length;
      showImage(currentIndex);
    };

    btnClose.onclick = (e) => {
      e.stopPropagation();
      closeOverlay();
    };

    // Click pe background închide
    fullscreen.addEventListener('click', (e) => {
      if (e.target === fullscreen) {
        closeOverlay();
      }
    });

    // Previne închiderea la click pe imagine
    clone.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    // Keyboard navigation
    const handleKeyboard = (e) => {
      if (e.key === 'Escape') closeOverlay();
      if (e.key === 'ArrowLeft') btnPrev.click();
      if (e.key === 'ArrowRight') btnNext.click();
    };
    document.addEventListener('keydown', handleKeyboard);

    // Touch swipe support pentru mobile
    let touchStartX = 0;
    let touchEndX = 0;

    fullscreen.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    fullscreen.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });

    const handleSwipe = () => {
      if (touchStartX - touchEndX > 50) {
        btnNext.click(); // Swipe left = next
      }
      if (touchEndX - touchStartX > 50) {
        btnPrev.click(); // Swipe right = prev
      }
    };

    const closeOverlay = () => {
      fullscreen.style.opacity = 0;
      setTimeout(() => {
        fullscreen.remove();
        currentOverlay = null;
        document.removeEventListener('keydown', handleKeyboard);
      }, 300);
    };

    // Adaugă elementele
    fullscreen.appendChild(clone);
    fullscreen.appendChild(btnPrev);
    fullscreen.appendChild(btnNext);
    fullscreen.appendChild(btnClose);
    fullscreen.appendChild(counter);
    document.body.appendChild(fullscreen);

    // Fade in
    setTimeout(() => {
      fullscreen.style.opacity = 1;
    }, 10);

    currentOverlay = fullscreen;
    currentIndex = index;
  };

  // Adaugă click listener pe toate imaginile
  images.forEach((img, index) => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      showImage(index);
    });
  });

  // Intro screen logic
  setTimeout(() => {
    const introScreen = document.getElementById("intro-screen");
    const mainContent = document.querySelector(".main-content");

    if (introScreen) introScreen.style.display = "none";
    if (mainContent) mainContent.classList.add("show");
  }, 3000); // Redus la 3 secunde pentru UX mai bun
});

// Disable right-click pentru protecție imagini
document.addEventListener('contextmenu', (e) => {
  if (e.target.tagName === 'IMG') {
    e.preventDefault();
    alert('Imaginile sunt protejate! Pentru comenzi, contactează-ne.');
  }
});
