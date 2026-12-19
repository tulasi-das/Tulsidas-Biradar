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

  // Blog & Course searchable list logic
  const searchForm = document.getElementById('page-search-form');
  const searchInput = document.getElementById('page-search-input');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const emptyState = document.getElementById('search-empty');
  let activeFilter = 'all';

  function applyPageFilter() {
    const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const items = document.querySelectorAll('[data-search-item]');
    if (!items.length) return;

    let visibleCount = 0;
    items.forEach((item) => {
      const text = (item.getAttribute('data-search-text') || item.textContent || '').toLowerCase();
      const kind = item.getAttribute('data-kind') || 'all';
      const matchesFilter = activeFilter === 'all' || kind === activeFilter;
      const matchesQuery = !q || text.includes(q);
      const show = matchesFilter && matchesQuery;
      item.style.display = show ? '' : 'none';
      if (show) visibleCount += 1;
    });

    document.querySelectorAll('.resource-section').forEach((section) => {
      const hasVisible = Array.from(section.querySelectorAll('[data-search-item]')).some(
        (el) => el.style.display !== 'none'
      );
      section.style.display = hasVisible ? '' : 'none';
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      applyPageFilter();
    });
    searchInput.addEventListener('input', applyPageFilter);
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.getAttribute('data-filter') || 'all';
      filterTabs.forEach((t) => t.classList.toggle('active', t === tab));
      applyPageFilter();
    });
  });

  // Contact form AJAX submit (sends to tulasidasbiradar1999@gmail.com via FormSubmit)
  const contactForm = document.getElementById('contact-form');
  const contactSubmit = document.getElementById('contact-submit');
  const contactStatus = document.getElementById('contact-status');
  if (contactForm && contactSubmit && contactStatus) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      contactSubmit.disabled = true;
      contactSubmit.textContent = 'Sending...';
      contactStatus.hidden = true;
      contactStatus.classList.remove('error');

      try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://formsubmit.co/ajax/tulasidasbiradar1999@gmail.com', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        });
        if (!response.ok) throw new Error('Send failed');
        contactForm.reset();
        contactStatus.textContent = 'Message sent! Thanks for reaching out.';
        contactStatus.hidden = false;
      } catch {
        contactStatus.textContent = 'Could not send your message right now. Please try again in a moment.';
        contactStatus.classList.add('error');
        contactStatus.hidden = false;
      } finally {
        contactSubmit.disabled = false;
        contactSubmit.textContent = 'Send message';
      }
    });
  }
  // Light / Dark theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  const syncThemeLabel = () => {
    if (!themeToggle) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    themeToggle.setAttribute('aria-label', nextLabel);
    themeToggle.setAttribute('title', isDark ? 'Light mode' : 'Dark mode');
  };
  syncThemeLabel();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('tulsidas-theme', next);
      } catch {
        // Ignore storage errors
      }
      syncThemeLabel();
    });
  }
});
