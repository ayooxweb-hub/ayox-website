// AYOX — shared interactivity
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Newsletter forms (progressive enhancement — replace action with real ESP endpoint)
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]');
      const success = form.parentElement.querySelector('.form-success');
      if (email && email.checkValidity()) {
        form.style.display = 'none';
        if (success) success.style.display = 'block';
        // TODO: replace with real API call to ESP (Mailchimp/ConvertKit) via fetch()
      }
    });
  });

  // Contact form (demo — wire to backend or form service e.g. Formspree/Netlify Forms)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('contact-status');
      if (contactForm.checkValidity()) {
        status.textContent = 'Message sent — thank you. A reply will follow within 2–3 business days.';
        status.style.display = 'block';
        contactForm.reset();
      }
    });
  }
});
