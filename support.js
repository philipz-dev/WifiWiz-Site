(() => {
  const form = document.querySelector('#support-form');
  const status = document.querySelector('#form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (form.elements.company.value) return;

    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      status.textContent = 'The support form is being connected. Please try again shortly.';
      status.className = 'form-status error';
      return;
    }

    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    status.textContent = 'Sending…';
    status.className = 'form-status';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error('Request failed');
      form.reset();
      status.textContent = 'Thank you. Your support request has been sent.';
      status.className = 'form-status success';
    } catch {
      status.textContent = 'Your request could not be sent. Please try again later.';
      status.className = 'form-status error';
    } finally {
      submit.disabled = false;
    }
  });
})();
