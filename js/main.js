(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const year = document.querySelector('#current-year');
  const form = document.querySelector('#enquiry-form');
  const formStatus = document.querySelector('#form-status');
  const heroVideo = document.querySelector('.hero-video');

  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('is-open');
    };

    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      navigation.classList.toggle('is-open', !isOpen);
    });

    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // Respect reduced-motion preferences and avoid downloading video on constrained connections.
  if (heroVideo) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (reduceMotion || saveData) {
      heroVideo.pause();
      heroVideo.removeAttribute('autoplay');
    }
  }

  // Enquiry submission: try backend API on http(s), and fall back to pre-filled WhatsApp (+91 96983 08941) on static/local hosting.
  if (form) {
    const whatsappNumber = '919698308941';
    const buildWhatsAppUrl = (data) => {
      const lines = [
        'Hello Tracers, I would like to request a quote:',
        `Name: ${data.name || ''}`,
        `Email: ${data.email || ''}`,
        data.phone ? `Phone: ${data.phone}` : null,
        data.service ? `Service: ${data.service}` : null,
        `Project Details: ${data.message || ''}`
      ].filter(Boolean);
      return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const submitButton = form.querySelector('[type="submit"]');
      const originalLabel = submitButton.innerHTML;
      const data = Object.fromEntries(new FormData(form).entries());
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
      formStatus.textContent = 'Submitting your enquiry…';
      formStatus.classList.remove('is-error', 'is-success');

      try {
        if (window.location.protocol === 'file:') {
          throw new Error('Static local mode');
        }
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.message || 'API unavailable');
        form.reset();
        formStatus.textContent = result.message || 'Thank you. Your enquiry has been submitted.';
        formStatus.classList.add('is-success');
      } catch (_error) {
        const waUrl = buildWhatsAppUrl(data);
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        formStatus.innerHTML = `Opening WhatsApp to send your enquiry to +91 96983 08941. If it did not open, <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700">click here to send via WhatsApp</a> or call <a href="tel:+919698308941" style="text-decoration:underline;font-weight:700">+91 96983 08941</a>.`;
        formStatus.classList.add('is-success');
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalLabel;
      }
    });
  }
})();
