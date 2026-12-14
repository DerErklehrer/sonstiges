const form = document.querySelector('#crowd-model');
const format = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
const output = form.querySelector('output');

form.addEventListener('submit', event => {
  event.preventDefault();
  const area = form.elements.area.valueAsNumber;
  const density = form.elements.density.valueAsNumber;
  output.textContent = `${format.format(area)} m² · ${format.format(density)} Personen pro m² ≈ ${format.format(Math.round(area * density))} Personen.`;
});

form.addEventListener('input', () => { output.textContent = ''; });
