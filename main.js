// Modal logic for breed cards on index.html and breeds.html
(function () {
  // Mobile nav toggle
  const headerEl = document.querySelector('header');
  const toggleBtn = document.querySelector('.nav-toggle');
  if (headerEl && toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const open = headerEl.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Close menu on nav link click (use capture to catch anchor inside)
    headerEl.addEventListener('click', (e) => {
      const a = e.target.closest('nav a');
      if (a && headerEl.classList.contains('open')) {
        headerEl.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  // Extra details per breed (short and friendly)
  const BREED_DETAILS = {
    'Labrador Retriever': 'Highly trainable, water-loving, and excellent with families. Needs daily exercise and mental stimulation.',
    'Golden Retriever': 'Affectionate and patient. Great therapy dogs. Regular grooming needed due to double coat.',
    'German Shepherd': 'Loyal working dog with high intelligence. Thrives on training, tasks, and structured activity.',
    'Beagle': 'Curious scent hound. Gentle with kids but can be vocal; daily sniff-walks help a lot.',
    'Pomeranian': 'Big personality in a small body. Needs brushing several times a week and gentle training.',
    'Bulldog': 'Calm, courageous, and people-oriented. Prefers moderate exercise; watch for heat sensitivity.',
    'Siberian Husky': 'Energetic and independent. Requires vigorous exercise and secure fencing; can be talkative.',
    'Poodle': 'Highly intelligent and hypoallergenic. Enjoys training, clipping every 4–6 weeks recommended.',
    'Chihuahua': 'Confident companion. Socialization helps reduce reactivity; keep warm in cold weather.',
    'Shih Tzu': 'Affectionate lapdog. Regular face cleaning and coat care keep them comfortable.'
  };
  const modal = document.getElementById('breedModal');
  if (!modal) return;

  const modalImg = modal.querySelector('.modal-image');
  const modalTitle = modal.querySelector('.modal-title');
  const modalText = modal.querySelector('.modal-text');
  const closeBtn = modal.querySelector('.modal-close');

  // Helper to open modal with data
  function openModal({ imgSrc, title, desc }) {
    modalImg.src = imgSrc;
    modalImg.alt = title;
    modalTitle.textContent = title;
    const extra = BREED_DETAILS[title] ? `\n\n${BREED_DETAILS[title]}` : '';
    modalText.textContent = `${desc || ''}${extra}`.trim();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Click outside to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close button
  closeBtn.addEventListener('click', closeModal);

  // ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // Extract breed cards from both pages
  const cards = document.querySelectorAll('.breed-gallery .breed-card');
  cards.forEach((card) => {
    const img = card.querySelector('img');
    const titleEl = card.querySelector('h3');
    const descEl = card.querySelector('p');
    if (!img || !titleEl) return;

    const data = {
      imgSrc: img.getAttribute('src'),
      title: titleEl.textContent.trim(),
      desc: descEl ? descEl.textContent.trim() : ''
    };

    card.addEventListener('click', () => openModal(data));
  });
})();
