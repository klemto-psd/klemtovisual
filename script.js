const grid = document.querySelector('#grid');
const lb = document.querySelector('#lightbox');
const lbimg = lb.querySelector('img');
const filters = document.querySelectorAll('.filter');
const emptyState = document.querySelector('#emptyState');

const categoryLabels = { miniature:'Miniature YouTube', affiche:'Affiche', logo:'Logo', typo:'Typographie', projet:'Avant / Après' };

function initCompare(card) {
  const range = card.querySelector('.compare-range');
  const after = card.querySelector('.compare-after');
  const divider = card.querySelector('.compare-divider');
  const set = v => { after.style.clipPath = `inset(0 0 0 ${v}%)`; divider.style.left = `${v}%`; };
  range.addEventListener('input', e => set(e.target.value));
  set(range.value);
}

function renderPortfolio(filter = 'miniature') {
  grid.innerHTML = '';
  const items = filter === 'all' ? portfolioItems.filter(item => item.category !== 'projet') : portfolioItems.filter(item => item.category === filter);
  emptyState.classList.toggle('show', items.length === 0);

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = `card card-${item.category}${item.beforeImage ? ' compare-card' : ''}`;
    const label = categoryLabels[item.category] || item.category;
    const title = item.title || label;

    if (item.beforeImage && item.afterImage) {
      card.innerHTML = `
        <div class="compare-wrap">
          <img class="compare-before" src="assets/${item.beforeImage}" alt="${title} avant" loading="lazy">
          <img class="compare-after" src="assets/${item.afterImage}" alt="${title} après" loading="lazy">
          <div class="compare-tag compare-tag-before">AVANT</div>
          <div class="compare-tag compare-tag-after">APRÈS</div>
          <div class="compare-divider"><span>↔</span></div>
          <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Comparer avant et après">
        </div>
        <div class="card-meta"><span>${label}</span><b>${title}</b></div>`;
      grid.appendChild(card);
      initCompare(card);
    } else {
      card.innerHTML = `<img src="assets/${item.image}" alt="${title}" loading="lazy"><div class="card-meta"><span>${label}</span>${item.title ? `<b>${item.title}</b>` : ''}</div>`;
      card.onclick = () => { lbimg.src = card.querySelector('img').src; lb.classList.add('open'); };
      grid.appendChild(card);
    }
    requestAnimationFrame(() => card.classList.add('visible'));
  });
}

filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.classList.remove('active'));
  button.classList.add('active');
  renderPortfolio(button.dataset.filter);
}));
renderPortfolio('miniature');
lb.onclick = event => { if (event.target !== lbimg) lb.classList.remove('open'); };


// V8.4 — Avant / Après mis en avant sur l'accueil
const homeCompareStage = document.querySelector('#homeCompareStage');
const homeCompareDots = document.querySelector('#homeCompareDots');
const homeCompareItems = portfolioItems.filter(item => item.category === 'projet' && item.beforeImage && item.afterImage);
let homeCompareIndex = 0;

function renderHomeCompare() {
  if (!homeCompareStage || !homeCompareItems.length) return;
  const item = homeCompareItems[homeCompareIndex];
  homeCompareStage.innerHTML = `<div class="home-compare-card compare-card">
    <div class="compare-wrap">
      <img class="compare-before" src="assets/${item.beforeImage}" alt="${item.title} avant">
      <img class="compare-after" src="assets/${item.afterImage}" alt="${item.title} après">
      <div class="compare-tag compare-tag-before">AVANT</div>
      <div class="compare-tag compare-tag-after">APRÈS</div>
      <div class="compare-divider"><span>↔</span></div>
      <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Comparer avant et après">
    </div>
  </div>`;
  initCompare(homeCompareStage.querySelector('.compare-card'));
  homeCompareDots.innerHTML = homeCompareItems.map((_,i)=>`<button class="${i===homeCompareIndex?'active':''}" aria-label="Voir la comparaison ${i+1}"></button>`).join('');
  [...homeCompareDots.children].forEach((dot,i)=>dot.onclick=()=>{homeCompareIndex=i;renderHomeCompare();});
}
function moveHomeCompare(dir){ homeCompareIndex=(homeCompareIndex+dir+homeCompareItems.length)%homeCompareItems.length; renderHomeCompare(); }
document.querySelector('.home-compare-arrow.prev')?.addEventListener('click',()=>moveHomeCompare(-1));
document.querySelector('.home-compare-arrow.next')?.addEventListener('click',()=>moveHomeCompare(1));
renderHomeCompare();

// Clients — section « Ils m’ont fait confiance »
// Pour ajouter/supprimer/réordonner quelqu’un, modifie uniquement cette liste.
const trustPeople = [
  { name: 'YORSSY', image: 'YORSSY(2).jpg' },
  { name: 'ADIDAS', image: 'ADIDAS(2).jpg' },
  { name: 'ANYME', image: 'ANYME(3).jpg' },
  { name: 'BOOSKA-P', image: 'BOOSKA P(2).jpg' },
  { name: 'CITADIUM', image: 'CITADIUM(2).jpg' },
  { name: 'DJIBRIL94260', image: 'DJIBRIL94260(2).jpg' },
  { name: 'ESPERENÇA', image: 'esperenca.jpg' },
  { name: 'LA MANO', image: 'LAMANO(2).jpg' },
  { name: 'LA PATTE', image: 'LAPATTE(2).jpg' },
  { name: 'MATTEO SINET', image: 'MATTEO SINET(2).jpg' },
  { name: 'MOUGLI', image: 'MOUGLI(2).jpg' },
  { name: 'POLSKA', image: 'POLSKA(2).jpg' },
  { name: 'PSG', image: 'PSG(2).jpg' },
  { name: 'SADEK', image: 'SADEK(2).jpg' },
  { name: 'THÉO RITZY', image: 'THEO RITZY(2).jpg' },
  { name: 'YOMI DENZEL', image: 'YOMI DENZEL(2).jpg' }
];

const trustTrack = document.querySelector('#trustTrack');
if (trustTrack) {
  const renderTrustPerson = person => `
    <div class="trust-person">
      <div class="trust-avatar"><img src="assets/trust/${person.image}" alt="${person.name}" loading="lazy"></div>
      <span>${person.name}</span>
    </div>`;

  // On double automatiquement la liste pour conserver le défilement infini.
  trustTrack.innerHTML = [...trustPeople, ...trustPeople].map(renderTrustPerson).join('');
}


// Confirmation après envoi du formulaire de contact
if (new URLSearchParams(window.location.search).get('sent') === '1') {
  document.getElementById('contactSuccess')?.classList.add('show');
  history.replaceState({}, '', window.location.pathname + '#contact');
}
\n\n// V10.1 — formulaire Web3Forms en AJAX : le visiteur reste sur le site\nconst contactForm = document.getElementById('contactForm');\nif (contactForm) {\n  const submitBtn = contactForm.querySelector('.contact-submit');\n  const successBox = document.getElementById('contactSuccess');\n  const errorBox = document.getElementById('contactError');\n\n  contactForm.addEventListener('submit', async (event) => {\n    event.preventDefault();\n    successBox?.classList.remove('show');\n    errorBox?.classList.remove('show');\n\n    const accessKey = contactForm.querySelector('[name="access_key"]')?.value || '';\n    if (!accessKey || accessKey === 'COLLE_TA_CLE_WEB3FORMS_ICI') {\n      if (errorBox) { errorBox.textContent = 'Formulaire pas encore activé : ajoute la clé Web3Forms dans index.html.'; errorBox.classList.add('show'); }\n      return;\n    }\n\n    const oldText = submitBtn.innerHTML;\n    submitBtn.disabled = true;\n    submitBtn.innerHTML = 'ENVOI EN COURS…';\n\n    try {\n      const formData = new FormData(contactForm);\n      const payload = Object.fromEntries(formData.entries());\n      const response = await fetch('https://api.web3forms.com/submit', {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },\n        body: JSON.stringify(payload)\n      });\n      const data = await response.json();\n      if (!response.ok || !data.success) throw new Error(data.message || 'Envoi impossible');\n      contactForm.reset();\n      successBox?.classList.add('show');\n    } catch (error) {\n      errorBox?.classList.add('show');\n    } finally {\n      submitBtn.disabled = false;\n      submitBtn.innerHTML = oldText;\n    }\n  });\n}\n