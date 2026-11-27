const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.header__nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, {
  threshold: 0.5
});

sections.forEach(section => {
  observer.observe(section);
});

const galleryItems = document.querySelectorAll('.gallery__item');
const modal = document.querySelector('.gallery-modal');
const modalImage = document.querySelector('.gallery-modal__image');

const closeBtn = document.querySelector('.gallery-modal__close');
const prevBtn = document.querySelector('.gallery-modal__prev');
const nextBtn = document.querySelector('.gallery-modal__next');
const counter = document.querySelector('.gallery-modal__counter');

const images = Array.from(galleryItems).map(item => {
  return item.querySelector('img').src;
});

let currentIndex = 0;

function showImage(index) {
  currentIndex = (index + images.length) % images.length;

  modalImage.src = images[currentIndex];

  counter.textContent = `${currentIndex + 1} / ${images.length}`;
}

function openGallery(index) {
  showImage(index);
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    openGallery(Number(item.dataset.index));
  });
});

nextBtn.addEventListener('click', () => {
  showImage(currentIndex + 1);
});

prevBtn.addEventListener('click', () => {
  showImage(currentIndex - 1);
});

closeBtn.addEventListener('click', closeGallery);

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeGallery();
  }
});

document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('active')) return;

  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
});
