// Basic interactivity: mobile nav toggle, year, event filtering, staff modal, smooth scroll, form status

document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mainNav.style.display = expanded ? '' : 'block';
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Event filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const eventsList = document.getElementById('events-list');
  if (filterBtns && eventsList) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        const items = eventsList.querySelectorAll('.event');
        items.forEach(it => {
          if (filter === 'all') it.style.display = '';
          else if (filter === 'upcoming') it.style.display = it.classList.contains('upcoming') ? '' : 'none';
          else if (filter === 'past') it.style.display = it.classList.contains('past') ? '' : 'none';
        });
      });
    });
  }

  // Staff modal
  const modal = document.getElementById('staff-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalRole = document.getElementById('modal-role');
  const modalBio = document.getElementById('modal-bio');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.staff-card .more-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.staff-card');
      if (!card) return;
      const name = card.dataset.name || '';
      const role = card.dataset.role || '';
      const bio = card.dataset.bio || '';
      if (modalTitle) modalTitle.textContent = name;
      if (modalRole) modalRole.textContent = role;
      if (modalBio) modalBio.textContent = bio;
      if (modal) {
        modal.setAttribute('aria-hidden', 'false');
        // Trap focus could be added here for accessibility
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      if (modal) modal.setAttribute('aria-hidden', 'true');
    });
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
    });
  }

  // Simple client-side form demo (on contact page)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('form-status');
      if (!contactForm.checkValidity()) {
        status.textContent = 'Please fill out all fields correctly.';
        status.className = 'error';
        status.style.color = 'crimson';
        return;
      }
      status.textContent = 'Thanks! Your message was received (demo).';
      status.className = 'success';
      status.style.color = 'green';
      contactForm.reset();
    });
  }
});
