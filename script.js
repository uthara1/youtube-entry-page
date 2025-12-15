
(() => {
  const body = document.body;
  const sidebar = document.getElementById('sidebar');
  const btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
  const themeToggle = document.getElementById('theme-toggle');
  const suggestions = document.getElementById('suggestions');
  const searchInput = document.getElementById('search-input');
  const searchForm = document.getElementById('search-form');
  const grid = document.getElementById('videoGrid');
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalSub = document.getElementById('modal-sub');
  const modalThumb = document.getElementById('modal-thumb');
  const modalDesc = document.getElementById('modal-desc');

  
  btnToggleSidebar.addEventListener('click', () => {
    sidebar.classList.toggle('show');
  });

  const THEME_KEY = 'premiumtube-theme';

  function applyTheme(theme) {
    if (theme === 'dark') {
      body.classList.add('dark');
      themeToggle.innerHTML = '☀️';
    } else {
      body.classList.remove('dark');
      themeToggle.innerHTML = '🌙';
    }
    localStorage.setItem(THEME_KEY, theme);
  }

  applyTheme(localStorage.getItem(THEME_KEY) || 'light');

  themeToggle.addEventListener('click', () => {
    applyTheme(body.classList.contains('dark') ? 'light' : 'dark');
  });

  
  const SAMPLE = [
    'CSS Grid tutorial',
    'Flexbox tricks',
    'Responsive design',
    'Modern UI inspiration',
    'Animate on scroll'
  ];

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    if (!q) {
      suggestions.classList.remove('active');
      return;
    }

    const matches = SAMPLE.filter(item =>
      item.toLowerCase().includes(q)
    ).slice(0, 5);

    suggestions.innerHTML = matches
      .map(item => `<div class="item">${item}</div>`)
      .join('');

    suggestions.classList.add('active');
  });

  suggestions.addEventListener('click', (e) => {
    if (e.target.classList.contains('item')) {
      searchInput.value = e.target.textContent;
      suggestions.classList.remove('active');
    }
  });

  
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = searchInput.value.toLowerCase();

    grid.querySelectorAll('.card').forEach(card => {
      const title = card.dataset.title.toLowerCase();
      const channel = card.dataset.channel.toLowerCase();
      card.style.display =
        title.includes(q) || channel.includes(q) ? '' : 'none';
    });
  });

  
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;

    modalTitle.textContent = card.dataset.title;
    modalSub.textContent = `${card.dataset.channel} • ${card.dataset.views} views`;
    modalThumb.src = card.dataset.thumb;
    modalDesc.textContent = card.dataset.desc;

    modal.setAttribute('aria-hidden', 'false');
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modalThumb.src = '';
  }

})();
