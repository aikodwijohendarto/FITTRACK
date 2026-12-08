const catalog = document.querySelector('.membership-catalog');
function planCard(plan) {
  const card = document.createElement('article');
  card.className = 'plan';
  card.id = 'package-' + plan.id;
  card.tabIndex = -1;
  card.append(textElement('h4', plan.name), textElement('p', priceLabel(plan.price), 'price'));
  const details = document.createElement('dl');
  for (const [label, value] of [['Duration', durationLabel(plan.durationDays)]]) {
    details.append(textElement('dt', label), textElement('dd', value));
  }
  const benefits = document.createElement('ul');
  benefits.append(...benefitsOf(plan).map(value => textElement('li', value)));
  const included = document.createElement('dd');
  included.append(benefits);
  details.append(textElement('dt', 'Included'), included);
  card.append(details);
  if (plan.active) {
    const enquiry = textElement('a', 'Ask about this plan', 'action plan-link');
    enquiry.href = 'contact.html';
    enquiry.setAttribute('aria-label', 'Ask about ' + plan.name);
    card.append(enquiry);
  }
  return card;
}

function renderCatalogue(plans) {
  for (const panel of catalog.querySelectorAll('.plan-panel')) {
    const group = plans.filter(plan => 'plans-' + plan.category === panel.id);
    panel.querySelector('.plan-grid').replaceChildren(...(group.length ? group.map(planCard) : [textElement('p', 'No plans in this category yet.')]));
  }
  const comparison = document.querySelector('#plan-comparison');
  const pair = [2, 3].map(id => plans.find(plan => plan.id === id && plan.active));
  comparison.hidden = pair.some(plan => !plan);
  if (!comparison.hidden) {
    const [first, second] = pair;
    comparison.querySelector('h2').textContent = 'Compare ' + first.name + ' and ' + second.name;
    const headings = comparison.querySelectorAll('thead th');
    headings[1].textContent = first.name;
    headings[2].textContent = second.name;
    const body = comparison.querySelector('tbody');
    body.replaceChildren();
    for (const [label, format] of [['Duration', p => durationLabel(p.durationDays)], ['Total price', p => priceLabel(p.price)], ['Included', p => p.benefits.join(' ')]]) {
      const row = body.insertRow();
      const heading = textElement('th', label);
      heading.scope = 'row';
      row.append(heading);
      for (const plan of pair) row.insertCell().textContent = format(plan);
    }
  }
}

