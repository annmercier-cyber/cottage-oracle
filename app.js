const spreadEl = document.getElementById('spread');
const introEl = document.getElementById('readingIntro');
const journalEl = document.getElementById('journal');
const summaryEl = document.getElementById('summary');
const questionEl = document.getElementById('question');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');

const spreadLabels = {
  1: ['The Hearth Message'],
  3: ['Past', 'Present', 'Path'],
  4: ['Root', 'Weather', 'Doorway', 'Hearth Wisdom']
};

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function drawSpread(count) {
  const labels = spreadLabels[count];
  const selected = shuffle(cards).slice(0, count);
  renderCards(selected, labels);
  renderSummary(selected, labels);
}

function renderCards(selected, labels) {
  introEl.classList.add('hidden');
  spreadEl.innerHTML = selected.map((card, index) => `
    <article class="card">
      <div class="card-art" style="--sky:${card.color}">${card.icon}</div>
      <div class="card-position">${labels[index]}</div>
      <h3>${card.title}</h3>
      <p class="keywords">${card.family} · ${card.keywords}</p>
      <p><strong>Message —</strong> ${card.message}</p>
      <p><strong>Light Meaning —</strong> ${card.light}</p>
      <p><strong>Shadow Meaning —</strong> ${card.shadow}</p>
      <p><strong>A Simple Ritual —</strong> ${card.ritual}</p>
    </article>
  `).join('');
}

function renderSummary(selected, labels) {
  const question = questionEl.value.trim() || 'No written question.';
  const lines = [];
  lines.push('THE COTTAGE ORACLE READING');
  lines.push('');
  lines.push(`Question: ${question}`);
  lines.push('');
  selected.forEach((card, index) => {
    lines.push(`${labels[index]}: ${card.title}`);
    lines.push(`Keywords: ${card.keywords}`);
    lines.push(`Message: ${card.message}`);
    lines.push(`Light: ${card.light}`);
    lines.push(`Shadow: ${card.shadow}`);
    lines.push(`Ritual: ${card.ritual}`);
    lines.push('');
  });
  summaryEl.textContent = lines.join('\n');
  journalEl.classList.remove('hidden');
}

document.querySelectorAll('[data-spread]').forEach(button => {
  button.addEventListener('click', () => drawSpread(Number(button.dataset.spread)));
});

clearBtn.addEventListener('click', () => {
  questionEl.value = '';
  spreadEl.innerHTML = '';
  summaryEl.textContent = '';
  journalEl.classList.add('hidden');
  introEl.classList.remove('hidden');
});

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summaryEl.textContent);
    copyBtn.textContent = 'Copied';
    setTimeout(() => copyBtn.textContent = 'Copy Reading', 1200);
  } catch (error) {
    alert('Copy failed. You can still select the reading notes manually.');
  }
});
