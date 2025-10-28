
document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('year').textContent = new Date().getFullYear();

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  } );


  let lastY = window.scrollY;
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > lastY && y > 120) {
      header.style.transform = 'translateY(-100%)';
      header.style.transition = 'transform .28s ease';
    } else {
      header.style.transform = 'translateY(0)';
    }
    lastY = y;
  });

//LINK TRASH TO SITE
  fetch('assets/data/robots.json')
    .then(r => r.json())
    .then(data => renderRobots(data))
    .catch(() => {
      const el = document.getElementById('robots-list');
      el.innerHTML = '<p class="muted">No robots found. Edit assets/data/robots.json to add entries.</p>';
    });


  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const modalClose = document.getElementById('modal-close');
  document.getElementById('gallery-grid').addEventListener('click', (e) => {
    const t = e.target;
    if (t && t.matches('img.thumb')) {
      modalImg.src = t.dataset.full || t.src;
      modalImg.alt = t.alt || 'Gallery image';
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });
  modalClose.addEventListener('click', () => closeModal());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

//FORM VALIDATION
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e) => {
    const email = document.getElementById('c-email');
    if (!email.value.includes('@')) {
      e.preventDefault();
      alert('Please enter a valid email address.');
      email.focus();
    }
  });
});

function renderRobots(robots) {
  const container = document.getElementById('robots-list');
  if (!robots || robots.length === 0) {
    container.innerHTML = '<p class="muted">No robots defined in data/robots.json.</p>';
    return;
  }
  container.innerHTML = '';
  robots.forEach(r => {
    const card = document.createElement('article');
    card.className = 'robot-card';
    card.innerHTML = `
      <div class="robot-media">
        <img src="${r.image || 'assets/images/placeholder.png'}" alt="${escapeHtml(r.name)}">
      </div>
      <div class="robot-body">
        <h3>${escapeHtml(r.name)}</h3>
        <p>${escapeHtml(r.description || '')}</p>
        <p class="muted">${r.year ? `Competition: ${r.year}` : ''}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/[&<>"']/g, function(m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]; });
}