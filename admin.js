// Initialize Supabase
const { createClient } = supabase;
const supabaseClient = createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);

// Global variables
let selectedFiles = [];
let currentFilter = 'all';

// SHA256 hash al parolei (pentru securitate)
// Parola reală NU este stocată în cod, doar hash-ul
const ADMIN_PASSWORD_HASH = '026c71a074c36fc4920aa4b802566858837bedb16eb15adff1e433f213677224';

// Funcție pentru hash SHA256
async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

// Login function
async function login() {
  const password = document.getElementById('passwordInput').value;
  const passwordHash = await sha256(password);

  if (passwordHash === ADMIN_PASSWORD_HASH) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').classList.add('active');
    loadGallery();
  } else {
    alert('Parolă incorectă!');
  }
}

// Logout function
function logout() {
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('adminPanel').classList.remove('active');
  document.getElementById('passwordInput').value = '';
}

// Enter key login
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('passwordInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') login();
  });
});

// Drag and drop functionality
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const previewArea = document.getElementById('previewArea');
const uploadBtn = document.getElementById('uploadBtn');

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('active');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('active');
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('active');
  const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
  handleFiles(files);
});

fileInput.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);
  handleFiles(files);
});

function handleFiles(files) {
  const MAX_SIZE = 10 * 1024 * 1024; // 10MB in bytes
  const validFiles = [];
  const rejectedFiles = [];

  files.forEach(file => {
    if (file.size > MAX_SIZE) {
      rejectedFiles.push({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + 'MB'
      });
    } else {
      validFiles.push(file);
    }
  });

  if (rejectedFiles.length > 0) {
    const msg = rejectedFiles.map(f => `${f.name} (${f.size})`).join('\n');
    alert(`Următoarele imagini sunt prea mari (max 10MB):\n\n${msg}\n\nComprimă-le și încearcă din nou.`);
  }

  selectedFiles = [...selectedFiles, ...validFiles];
  renderPreviews();
  uploadBtn.disabled = selectedFiles.length === 0;
}

function renderPreviews() {
  previewArea.innerHTML = '';
  selectedFiles.forEach((file, index) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const div = document.createElement('div');
      div.className = 'preview-item';
      div.innerHTML = `
        <img src="${e.target.result}" alt="Preview">
        <button class="remove" onclick="removeFile(${index})">&times;</button>
      `;
      previewArea.appendChild(div);
    };
    reader.readAsDataURL(file);
  });
}

function removeFile(index) {
  selectedFiles.splice(index, 1);
  renderPreviews();
  uploadBtn.disabled = selectedFiles.length === 0;
}

// Upload images to Cloudinary and save to Supabase
async function uploadImages() {
  if (selectedFiles.length === 0) {
    alert('Selectează cel puțin o imagine!');
    return;
  }

  const title = document.getElementById('imageTitle').value || 'Fără titlu';
  const category = document.getElementById('imageCategory').value;

  uploadBtn.disabled = true;
  uploadBtn.textContent = 'Se încarcă...';

  try {
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];

      // Upload to Cloudinary
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CONFIG.cloudinary.uploadPreset);

      const cloudinaryResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${CONFIG.cloudinary.cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData
        }
      );

      const cloudinaryData = await cloudinaryResponse.json();

      // Log pentru debug
      console.log('Cloudinary response:', cloudinaryData);

      if (cloudinaryData.error) {
        throw new Error(cloudinaryData.error.message || 'Eroare Cloudinary');
      }

      if (!cloudinaryData.secure_url) {
        throw new Error('Eroare la upload pe Cloudinary - lipsește URL');
      }

      // Save to Supabase
      const { error } = await supabaseClient
        .from('gallery_images')
        .insert({
          title: `${title} - ${i + 1}`,
          category: category,
          cloudinary_url: cloudinaryData.secure_url,
          cloudinary_public_id: cloudinaryData.public_id,
          display_order: Math.floor(Date.now() / 1000) + i // Unix timestamp in seconds
        });

      if (error) throw error;
    }

    // Success
    showMessage('success', `${selectedFiles.length} imagini încărcate cu succes!`);
    selectedFiles = [];
    fileInput.value = '';
    renderPreviews();
    uploadBtn.disabled = true;
    uploadBtn.textContent = 'Upload Imagini';
    loadGallery();

  } catch (error) {
    console.error('Upload error:', error);
    showMessage('error', 'Eroare la upload: ' + error.message);
    uploadBtn.disabled = false;
    uploadBtn.textContent = 'Upload Imagini';
  }
}

// Load gallery from Supabase
async function loadGallery() {
  const galleryGrid = document.getElementById('galleryGrid');
  const galleryLoading = document.getElementById('galleryLoading');

  galleryLoading.style.display = 'block';
  galleryGrid.innerHTML = '';

  try {
    let query = supabaseClient
      .from('gallery_images')
      .select('*')
      .order('display_order', { ascending: false });

    if (currentFilter !== 'all') {
      query = query.eq('category', currentFilter);
    }

    const { data, error } = await query;

    if (error) throw error;

    galleryLoading.style.display = 'none';

    if (data.length === 0) {
      galleryGrid.innerHTML = '<p style="text-align: center; color: #888; padding: 40px;">Nu există imagini în această categorie.</p>';
      return;
    }

    data.forEach(image => {
      const div = document.createElement('div');
      div.className = 'gallery-item';
      div.innerHTML = `
        <img src="${image.cloudinary_url}" alt="${image.title}">
        <div class="gallery-item-info">
          <h3>${image.title}</h3>
          <p>${image.category}</p>
          <button class="delete-btn" onclick="deleteImage(${image.id}, '${image.cloudinary_public_id}')">
            🗑️ Șterge
          </button>
        </div>
      `;
      galleryGrid.appendChild(div);
    });

  } catch (error) {
    console.error('Load error:', error);
    galleryLoading.style.display = 'none';
    showMessage('error', 'Eroare la încărcare galerie: ' + error.message);
  }
}

// Delete image
async function deleteImage(imageId, publicId) {
  if (!confirm('Sigur vrei să ștergi această imagine?')) return;

  try {
    // Delete from Supabase
    const { error } = await supabaseClient
      .from('gallery_images')
      .delete()
      .eq('id', imageId);

    if (error) throw error;

    // Note: Pentru a șterge și din Cloudinary, folosește publicId
    // Cloudinary free tier necesită API secret pentru delete
    // Deocamdată ștergem doar din database
    console.log('Cloudinary public_id for manual deletion:', publicId);

    showMessage('success', 'Imagine ștearsă cu succes!');
    loadGallery();

  } catch (error) {
    console.error('Delete error:', error);
    showMessage('error', 'Eroare la ștergere: ' + error.message);
  }
}

// Filter by category
function filterCategory(category, event) {
  currentFilter = category;

  // Update active button
  document.querySelectorAll('.category-filter button').forEach(btn => {
    btn.classList.remove('active');
  });

  if (event && event.target) {
    event.target.classList.add('active');
  }

  loadGallery();
}

// Show message
function showMessage(type, message) {
  const existingMessage = document.querySelector('.success-message, .error-message');
  if (existingMessage) existingMessage.remove();

  const div = document.createElement('div');
  div.className = type === 'success' ? 'success-message' : 'error-message';
  div.textContent = message;

  const uploadSection = document.querySelector('.upload-section');
  uploadSection.insertBefore(div, uploadSection.firstChild);

  setTimeout(() => div.remove(), 5000);
}
