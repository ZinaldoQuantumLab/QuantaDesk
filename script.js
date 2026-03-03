/* ═══════════════════════════════════════════════════
   ZINALDO QUANTUM LAB — script.js
   Système de Formulaires Projet Étude — v4.7
   © 2026 Zinaldo Quantum Lab
═══════════════════════════════════════════════════ */

/* ── Tab Navigation ── */
const tabs = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.form-panel');

function switchTab(idx) {
  tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
  panels.forEach((p, i) => p.classList.toggle('active', i === idx));
}

/* ── Form Submission ── */
function submitForm(idx) {
  const success = document.getElementById('success-' + idx);
  success.style.display = 'block';
  setTimeout(() => success.style.display = 'none', 5000);
}

/* ── Score Tracking (Form 3 — Évaluation) ── */
const scores = {};
let evalCount = 0;

function updateScore(input, valId) {
  const val = parseInt(input.value);

  // Update label value
  document.getElementById(valId).textContent = val;

  // Update animated bar
  const barId = valId.replace('v', 'b');
  document.getElementById(barId).style.width = val + '%';

  // Store score
  scores[valId] = val;
  evalCount = Object.keys(scores).length;

  // Compute average
  const avg = evalCount
    ? Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / evalCount)
    : 0;

  // Update metric boxes
  document.getElementById('m-score').textContent = avg + '/100';
  document.getElementById('m-criteres').textContent = evalCount + '/5';

  // Determine level label
  let niveau = '—';
  if (avg >= 85)          niveau = 'EXCELLENT';
  else if (avg >= 70)     niveau = 'AVANCÉ';
  else if (avg >= 55)     niveau = 'STANDARD';
  else if (avg >= 40)     niveau = 'PARTIEL';
  else if (evalCount > 0) niveau = 'INSUFFISANT';

  document.getElementById('m-niveau').textContent = niveau;
}

/* ── Tags System (Form 1 — Inscription) ── */
const tags = [];

function addTag(e) {
  if (e.key !== 'Enter') return;
  e.preventDefault();

  const input = document.getElementById('tag-input');
  const val = input.value.trim();

  if (!val || tags.includes(val)) return;

  tags.push(val);

  const container = document.getElementById('tags-container');
  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.innerHTML = val + ' <span class="tag-remove" onclick="removeTag(this, \'' + val + '\')">✕</span>';
  container.insertBefore(tag, input);

  input.value = '';
}

function removeTag(el, val) {
  el.parentElement.remove();
  const i = tags.indexOf(val);
  if (i > -1) tags.splice(i, 1);
}
