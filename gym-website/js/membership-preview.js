async function updatePreview() {
  if (location.protocol === 'file:') return;
  const apiBase = (window.__FITTRACK_API_BASE__ || '').replace(/\/+$/, '');
  const response = await fetch(apiBase + '/api/membership-plans', { cache: 'no-store' });
  if (!response.ok) return;
  const plans = await response.json();
  const plan = plans.find(item => item.id === 2 && item.active) ?? plans.find(item => item.active);
  const preview = document.querySelector('#membership-preview');
  preview.querySelector('h2').textContent = plan ? plan.name : 'Membership options';
  preview.querySelector('.lead-copy').textContent = plan
    ? plan.benefits.join(' ') + ' IDR ' + plan.price.toLocaleString('en-US') + ' for ' + plan.durationDays + ' days.'
    : 'Contact the club to ask about upcoming plans.';
}
updatePreview().catch(() => { /* The static preview is available offline. */ });
