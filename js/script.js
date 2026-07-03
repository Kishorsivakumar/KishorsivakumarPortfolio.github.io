// ---------- Theme toggle (persisted via localStorage) ----------
(function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const theme = saved || (prefersLight ? 'light' : 'dark');
  if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
})();

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtns = document.querySelectorAll('.theme-toggle');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
    });
  });
});

// ---------- Project filter / search ----------
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('project-search');
  const filterTags = document.querySelectorAll('.filter-tag');
  const cards = document.querySelectorAll('.project-card');
  const noResults = document.getElementById('no-results');
  if (!searchInput || !cards.length) return;

  let activeCategory = 'all';

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach(card => {
      const text = card.dataset.search || '';
      const categories = (card.dataset.category || '').split(' ');
      const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);
      const matchesQuery = !query || text.includes(query);
      const show = matchesCategory && matchesQuery;
      card.hidden = !show;
      if (show) visibleCount++;
    });

    if (noResults) noResults.classList.toggle('show', visibleCount === 0);
  }

  searchInput.addEventListener('input', applyFilters);

  filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      filterTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      activeCategory = tag.dataset.filter;
      applyFilters();
    });
  });
});

// ---------- Contact form (opens a pre-filled email via mailto) ----------
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Please fill in all fields.';
      status.className = 'form-status show';
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:kishorsiva7777@gmail.com?subject=${subject}&body=${body}`;

    status.textContent = 'Opening your email app to send this message...';
    status.className = 'form-status show ok';
  });
});

// Agent-log terminal typing animation for the homepage hero
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('terminal-log');
  if (!el) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lines = [
    { tag: '[thought]', cls: 'tag', text: 'Parse candidate resume vs. job description...' },
    { tag: '[action]', cls: 'tag action', text: 'extract_skills(resume) -> 18 skills found' },
    { tag: '[observation]', cls: 'tag obs', text: '3 skill gaps identified: Docker, Kubernetes, MLOps' },
    { tag: '[thought]', cls: 'tag', text: 'Rank gaps by relevance to target role...' },
    { tag: '[action]', cls: 'tag action', text: 'score_candidate() -> match_score = 87%' },
    { tag: '[observation]', cls: 'tag obs', text: 'Strong fit. Recommend interview.' },
  ];

  if (reduceMotion) {
    el.innerHTML = lines
      .map(l => `<p class="terminal-line"><span class="${l.cls}">${l.tag}</span> <span class="val">${l.text}</span></p>`)
      .join('');
    return;
  }

  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) {
      // small pause, then loop
      setTimeout(() => {
        el.innerHTML = '';
        lineIndex = 0;
        typeLine();
      }, 2200);
      return;
    }
    const l = lines[lineIndex];
    const p = document.createElement('p');
    p.className = 'terminal-line';
    const tagSpan = document.createElement('span');
    tagSpan.className = l.cls;
    tagSpan.textContent = l.tag + ' ';
    const valSpan = document.createElement('span');
    valSpan.className = 'val';
    p.appendChild(tagSpan);
    p.appendChild(valSpan);
    el.appendChild(p);

    let charIndex = 0;
    const speed = 16;
    const type = setInterval(() => {
      valSpan.textContent = l.text.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex >= l.text.length) {
        clearInterval(type);
        lineIndex++;
        setTimeout(typeLine, 260);
      }
    }, speed);
  }

  typeLine();
});
