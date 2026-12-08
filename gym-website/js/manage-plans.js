const editor = document.querySelector('#plan-editor');
const notice = document.querySelector('#plan-notice');
const form = editor.querySelector('form');
let availablePlans = [];
let editingId = null;
let saving = false;

async function refresh() {
  const plans = await api();
  availablePlans = plans;
  renderCatalogue(plans);
  const picker = document.querySelector('#managed-plan');
  const previous = picker.value;
  picker.replaceChildren(...plans.map(p => new Option(p.category + ' / ' + p.name, String(p.id))));
  if (plans.some(p => String(p.id) === previous)) picker.value = previous;
  document.querySelector('#manage-plans').hidden = !plans.length;
}

const templates = [
  {
    "category": "regular",
    "name": "Day Pass",
    "durationDays": 1,
    "price": 50000,
    "benefits": [
      "Gym-floor access for one visit."
    ]
  },
  {
    "category": "regular",
    "name": "Foundation",
    "durationDays": 30,
    "price": 250000,
    "benefits": [
      "Gym-floor access and one orientation."
    ]
  },
  {
    "category": "regular",
    "name": "Progress",
    "durationDays": 90,
    "price": 675000,
    "benefits": [
      "Gym-floor access, one orientation and two coach check-ins."
    ]
  },
  {
    "category": "regular",
    "name": "Endurance",
    "durationDays": 180,
    "price": 1200000,
    "benefits": [
      "Gym-floor access, one orientation and three coach check-ins."
    ]
  },
  {
    "category": "coaching",
    "name": "Technique Start",
    "durationDays": 30,
    "price": 500000,
    "benefits": [
      "Gym-floor access and four coached sessions focused on technique."
    ]
  },
  {
    "category": "coaching",
    "name": "Strength Builder",
    "durationDays": 30,
    "price": 1500000,
    "benefits": [
      "Gym-floor access and twelve coached strength sessions."
    ]
  },
  {
    "category": "coaching",
    "name": "Training Block",
    "durationDays": 60,
    "price": 2800000,
    "benefits": [
      "Gym-floor access and twenty-four coached sessions."
    ]
  },
  {
    "category": "coaching",
    "name": "Performance Cycle",
    "durationDays": 90,
    "price": 4000000,
    "benefits": [
      "Gym-floor access and thirty-six coached sessions."
    ]
  },
  {
    "category": "student",
    "name": "Campus Month",
    "durationDays": 30,
    "price": 180000,
    "benefits": [
      "Gym-floor access and one orientation."
    ]
  },
  {
    "category": "student",
    "name": "Campus Flex",
    "durationDays": 60,
    "price": 330000,
    "benefits": [
      "Gym-floor access and one orientation."
    ]
  },
  {
    "category": "student",
    "name": "Campus Term",
    "durationDays": 90,
    "price": 475000,
    "benefits": [
      "Gym-floor access, one orientation and one coach check-in."
    ]
  },
  {
    "category": "student",
    "name": "Campus Semester",
    "durationDays": 180,
    "price": 750000,
    "benefits": [
      "Gym-floor access, one orientation and two coach check-ins."
    ]
  }
];
templates.push(
  { category: 'regular', name: 'Weekly Pass', price: 95000, durationDays: 7, benefits: ['Gym-floor access for seven days.'] },
  { category: 'student', name: 'Campus Week', price: 65000, durationDays: 7, benefits: ['Student gym-floor access for seven days.'] },
  { category: 'coaching', name: 'Coach Introduction', price: 150000, durationDays: 1, benefits: ['One coached session.', 'Equipment orientation.'] }
);

let choices = [];
function fillChoices(preferredName) {
  const category = form.elements.category.value;
  const options = new Map(templates.filter(p => p.category === category).map(p => [p.name.toLowerCase(), p]));
  for (const plan of availablePlans.filter(p => p.category === category)) options.set(plan.name.toLowerCase(), plan);
  choices = Array.from(options.values());
  const select = form.elements.nameChoice;
  select.replaceChildren(...choices.map((plan, index) => {
    const term = plan.durationDays % 30 === 0 ? (plan.durationDays / 30) + (plan.durationDays === 30 ? ' month' : ' months') : durationLabel(plan.durationDays);
    return new Option(plan.name + ' (' + term + ')', String(index));
  }));
  const preferred = choices.findIndex(p => p.name === preferredName);
  const unused = choices.findIndex(p => !p.id);
  select.selectedIndex = preferred >= 0 ? preferred : Math.max(0, unused);
  displayChoice();
}

function displayChoice() {
  const plan = choices[form.elements.nameChoice.selectedIndex];
  document.querySelector('#package-benefits').replaceChildren(...benefitsOf(plan).map(value => textElement('li', value)));
  document.querySelector('#package-total').textContent = priceLabel(plan.price);
  form.elements.packageName.value = plan.id && plan.id !== editingId ? '' : plan.name;
  form.querySelector('[type=submit]').textContent = editingId === null ? 'Add package' : 'Save changes';
  editor.querySelector('[role="alert"]').textContent = '';
}
form.elements.category.addEventListener('change', () => fillChoices());
form.elements.nameChoice.addEventListener('change', displayChoice);

function openEditor(plan) {
  form.reset();
  editingId = plan?.id ?? null;
  form.elements.category.value = plan?.category ?? document.querySelector('.plan-option:checked').id.slice(5);
  fillChoices(plan?.name);
  editor.querySelector('h2').textContent = plan ? 'Edit plan' : 'Add plan';
  editor.showModal();
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const plan = choices[form.elements.nameChoice.selectedIndex];
  if (saving || !plan) return;
  const data = { name: form.elements.packageName.value.trim(), category: plan.category, price: plan.price, durationDays: plan.durationDays, benefits: plan.benefits };
  if (editingId === null) data.active = true;
  saving = true;
  try {
    const saved = await api(editingId === null ? '' : '/' + editingId, { method: editingId === null ? 'POST' : 'PATCH',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    editor.close();
    document.querySelector('#plan-' + data.category).checked = true;
    await refresh();
    document.querySelector('#managed-plan').value = String(saved.id);
    notice.textContent = data.name + ' saved.';
  } catch (error) {
    (editor.open ? editor.querySelector('[role="alert"]') : notice).textContent = error.message;
  } finally { saving = false; }
});

const selectedPlan = () => availablePlans.find(p => p.id === Number(document.querySelector('#managed-plan').value));
document.querySelector('#edit-saved').addEventListener('click', () => openEditor(selectedPlan()));
document.querySelector('#delete-saved').addEventListener('click', async () => {
  const plan = selectedPlan();
  if (!plan || !window.confirm('Delete ' + plan.name + '?')) return;
  try {
    await api('/' + plan.id, { method: 'DELETE' });
    await refresh();
    notice.textContent = plan.name + ' deleted.';
  } catch (error) { notice.textContent = error.message; }
});

form.querySelector('[data-cancel]').addEventListener('click', () => editor.close());
const add = document.querySelector('#add-plan');
add.addEventListener('click', () => openEditor(null));
if (location.protocol !== 'file:') {
  refresh().then(() => { add.hidden = false; })
    .catch(() => { notice.textContent = 'Management is unavailable. Open this page through the FitTrack server.'; });
}

if (location.protocol === 'file:') notice.textContent = 'Open this page through the FitTrack server to manage packages.';
