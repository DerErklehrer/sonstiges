const numberFormat = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 3 });
const format = value => numberFormat.format(value);

const range = document.querySelector('#school-range');
const schoolNumber = document.querySelector('#school-number');
const share = document.querySelector('#school-share');
const scenarioResult = document.querySelector('#scenario-result');

function showScenario() {
  const sizeIsValid = schoolNumber.validity.valid;
  const shareIsValid = share.validity.valid;

  if (sizeIsValid && shareIsValid) {
    const total = schoolNumber.valueAsNumber;
    const percent = share.valueAsNumber;
    scenarioResult.textContent = `${format(total)} · ${format(percent)} % ≈ ${format(Math.round(total * percent / 100))} Schülerinnen.`;
    return;
  }

  if (schoolNumber.validity.badInput || (!sizeIsValid && schoolNumber.value !== '')) {
    scenarioResult.textContent = 'Gib eine ganze Zahl zwischen 10 und 10.000 ein.';
  } else if (share.validity.badInput || (!shareIsValid && share.value !== '')) {
    scenarioResult.textContent = 'Gib für den Anteil eine ganze Zahl von 0 bis 100 ein.';
  } else if (sizeIsValid) {
    scenarioResult.textContent = 'Trage den geschätzten Anteil der Schülerinnen ein.';
  } else if (shareIsValid) {
    scenarioResult.textContent = 'Trage die geschätzte Gesamtzahl aller Lernenden ein.';
  } else {
    scenarioResult.textContent = '';
  }
}

if (range) {
  range.addEventListener('input', () => {
    schoolNumber.value = range.value;
    showScenario();
  });
  schoolNumber.addEventListener('input', () => {
    if (schoolNumber.validity.valid) range.value = schoolNumber.value;
    showScenario();
  });
  share.addEventListener('input', showScenario);
}

const calculations = {
  tafel({ columns, rows }) {
    return `${format(columns)} · ${format(rows)} ≈ ${format(columns * rows)} A4-Blätter.`;
  },
  schuelerzahl({ classes, size }) {
    const total = Math.round(classes * size);
    const equation = `${format(classes)} · ${format(size)} ≈ ${format(total)} Lernende insgesamt.`;
    if (total < Number(range.min) || total > Number(range.max)) {
      return `${equation} Der Modellwert liegt außerhalb des Reglerbereichs.`;
    }
    range.value = total;
    schoolNumber.value = total;
    showScenario();
    return equation;
  },
  schulwege({ people, walks, metres }) {
    const total = people * walks * metres;
    return `${format(people)} · ${format(walks)} · ${format(metres)} m ≈ ${format(total)} m (${format(total / 1000)} km).`;
  },
  wandertag({ people, litres, fills }) {
    return `${format(people)} · ${format(litres)} l · ${format(fills)} ≈ ${format(people * litres * fills)} l insgesamt.`;
  },
};

document.querySelectorAll('form[data-estimate]').forEach(form => {
  const output = form.querySelector('output');
  form.addEventListener('input', () => { output.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, Number(value)]));
    output.textContent = calculations[form.dataset.estimate](values);
  });
});
