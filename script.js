const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Les chemins ci-dessous correspondent aux dossiers et fichiers du dépôt GitHub.
const albums = {
  dakar: {
    title: 'Dakar & la côte',
    description: 'Découvrez Dakar, ses plages, ses îles et l’énergie de la capitale.',
    folder: 'images/Dakar/',
    photos: [
      'Ile de Ngor.jfif',
      'JOJ DAKAR SÉNÉGAL 🇸🇳🤍🤩.jfif',
      'Sénégal 🇸🇳🤩🤍.jfif'
    ]
  },
  goree: {
    title: 'Île de Gorée',
    description: 'Promenez-vous dans les ruelles colorées et découvrez l’histoire de Gorée.',
    folder: 'images/Gorée/',
    photos: [
      'Goree, Sénégal.jfif',
      'House of Slaves (Goree Island, Dakar, Senegal).jfif',
      'L’île de Gorée au Sénégal.jfif',
      'téléchargement.jfif',
      'Île de gorée.jfif',
      '📍Sénégal 🇸🇳, Île de Gorée.jfif'
    ]
  },
  lac: {
    title: 'Lac Rose & nature',
    description: 'Un album consacré au Lac Retba, aux paysages et à la nature sénégalaise.',
    folder: 'images/Lac Rose et nature/',
    photos: [
      'Le lac Retba, lac rose du Sénégal _ VOYAGES___.jfif',
      'Sénégal _ hôtels, restaurants et lieux à visiter à Dakar, Saly, Saint Louis (2026).jfif',
      'Sénégal 🇸🇳 _ lac rose.jfif',
      'The bigger Baobab of Senegal.jfif',
      'téléchargement.jfif'
    ]
  },
  casamance: {
    title: 'Casamance',
    description: 'Explorez les paysages verdoyants, les bolongs, les mangroves et les traditions du sud.',
    folder: 'images/Casamance/',
    photos: [
      'Casamance Au Present - All You SHOULD Know Before Going 2026 (with Reviews) (1).jfif',
      'Casamance Au Present - All You SHOULD Know Before Going 2026 (with Reviews) (2).jfif',
      'Casamance Au Present - All You SHOULD Know Before Going 2026 (with Reviews).jfif',
      'EcoParc en Casamance.jfif',
      'LE SEPTEMBRE DE MANDINGUE OU SORTIE DE KANKOURANG A MBOUR ENTRE LE SPECTACLE RITES ET MYSTIQUE.jfif',
      'La mangrove de Casamance, Sénégal.jfif'
    ]
  }
};

const albumModal = document.querySelector('#albumModal');
const albumTitle = document.querySelector('#albumTitle');
const albumDescription = document.querySelector('#albumDescription');
const albumGallery = document.querySelector('#albumGallery');
const albumClose = document.querySelector('.album-close');

const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightboxImage');
const lightboxCaption = document.querySelector('#lightboxCaption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentPhotos = [];
let currentPhotoIndex = 0;

function openAlbum(placeKey) {
  const album = albums[placeKey];
  if (!album) return;

  albumTitle.textContent = album.title;
  albumDescription.textContent = album.description;
  albumGallery.innerHTML = '';
  currentPhotos = album.photos.map(file => ({
    src: album.folder + encodeURIComponent(file).replaceAll('%2F', '/'),
    caption: file.replace(/\.jfif$/i, '')
  }));

  currentPhotos.forEach((photo, index) => {
    const button = document.createElement('button');
    button.className = 'album-photo';
    button.type = 'button';
    button.setAttribute('aria-label', `Agrandir la photo ${index + 1}`);
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = `${album.title} – photo ${index + 1}`;
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      button.remove();
      console.warn('Photo introuvable :', photo.src);
    });
    button.appendChild(img);
    button.addEventListener('click', () => openLightbox(index));
    albumGallery.appendChild(button);
  });

  albumModal.classList.add('open');
  albumModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeAlbum() {
  albumModal.classList.remove('open');
  albumModal.setAttribute('aria-hidden', 'true');
  if (!lightbox.classList.contains('open')) document.body.style.overflow = '';
}

function openLightbox(index) {
  currentPhotoIndex = index;
  showLightboxPhoto();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function showLightboxPhoto() {
  const photo = currentPhotos[currentPhotoIndex];
  if (!photo) return;
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.caption;
  lightboxCaption.textContent = `${photo.caption} (${currentPhotoIndex + 1}/${currentPhotos.length})`;
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = albumModal.classList.contains('open') ? 'hidden' : '';
}

function showPreviousPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + currentPhotos.length) % currentPhotos.length;
  showLightboxPhoto();
}

function showNextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % currentPhotos.length;
  showLightboxPhoto();
}

document.querySelectorAll('.destination-card').forEach(card => {
  card.addEventListener('click', () => openAlbum(card.dataset.place));
});
albumClose.addEventListener('click', closeAlbum);
albumModal.addEventListener('click', event => {
  if (event.target === albumModal) closeAlbum();
});
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPreviousPhoto);
lightboxNext.addEventListener('click', showNextPhoto);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (lightbox.classList.contains('open')) closeLightbox();
    else if (albumModal.classList.contains('open')) closeAlbum();
  }
  if (lightbox.classList.contains('open')) {
    if (event.key === 'ArrowLeft') showPreviousPhoto();
    if (event.key === 'ArrowRight') showNextPhoto();
  }
});
