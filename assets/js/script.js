document.addEventListener('DOMContentLoaded', () => {
  const shelf = document.getElementById('card-shelf');
  const scrollLeftBtn = document.getElementById('scroll-left');
  const scrollRightBtn = document.getElementById('scroll-right');

  if (shelf && scrollLeftBtn && scrollRightBtn) {
    const getStep = () => {
      const firstCard = shelf.querySelector('.post-card');
      return firstCard ? firstCard.getBoundingClientRect().width + 24 : shelf.clientWidth / 2;
    };
    scrollLeftBtn.addEventListener('click', () => {
      shelf.scrollBy({ left: -getStep(), behavior: 'smooth' });
    });
    scrollRightBtn.addEventListener('click', () => {
      shelf.scrollBy({ left: getStep(), behavior: 'smooth' });
    });
  }

  const modal = document.getElementById('card-modal');
  const modalClose = document.getElementById('modal-close');
  const modalMedia = document.getElementById('modal-media');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalText = document.getElementById('modal-text');
  const modalCta = document.getElementById('modal-cta');

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function openCard(card) {
    if (!modal || !modalMedia || !modalMeta || !modalTitle || !modalText || !modalCta) return;

    const title = card.getAttribute('data-title') || '';
    const meta = card.getAttribute('data-meta') || '';
    const image = card.getAttribute('data-image') || '';
    const externalUrl = card.getAttribute('data-external-url') || '';
    const cta = card.getAttribute('data-cta') || 'Open link';
    const tpl = card.querySelector('.card-full-content');

    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalText.innerHTML = tpl ? tpl.innerHTML : '';

    if (image) {
      modalMedia.style.display = 'block';
      modalMedia.innerHTML = '';
      const img = document.createElement('img');
      img.src = image;
      img.alt = title;
      modalMedia.appendChild(img);
    } else {
      modalMedia.style.display = 'none';
      modalMedia.innerHTML = '';
    }

    if (externalUrl) {
      modalCta.href = externalUrl;
      modalCta.textContent = cta + ' →';
      modalCta.hidden = false;
    } else {
      modalCta.hidden = true;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  document.querySelectorAll('article.post-card').forEach((card) => {
    card.addEventListener('click', () => openCard(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCard(card);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });
});
