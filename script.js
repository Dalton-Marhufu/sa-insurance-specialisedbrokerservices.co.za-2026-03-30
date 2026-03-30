document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('quote-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = 'Demo only: enquiry captured for redesign concept.';
    document.body.appendChild(toast);
    form.reset();

    setTimeout(() => {
      toast.remove();
    }, 3200);
  });
});
