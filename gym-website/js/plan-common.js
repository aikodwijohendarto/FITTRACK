const endpoint = '/api/membership-plans';
async function api(path = '', options = {}) {
  const response = await fetch(endpoint + path, { cache: 'no-store', ...options });
  if (response.status === 204) return;
  const result = await response.json();
  if (!response.ok) {
    const messages = result.message;
    throw new Error(Array.isArray(messages) ? messages.join(' ') : messages || 'Request failed.');
  }
  return result;
}

function textElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

const priceLabel = amount => 'IDR ' + amount.toLocaleString('en-US');
const durationLabel = days => days + (days === 1 ? ' day' : ' days');

function benefitsOf(plan) {
  return plan.benefits.flatMap(benefit => {
    // Earlier sample plans stored gym access and sessions in one sentence.
    const match = /^Gym-floor access(?: and |, )(.+)\.$/.exec(benefit);
    if (!match) return [benefit];
    return ['Gym-floor access.', ...match[1].split(' and ').map(part => part[0].toUpperCase() + part.slice(1) + '.')];
  });
}

