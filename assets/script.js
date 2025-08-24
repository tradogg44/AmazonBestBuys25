// Utility
const $ = (s, ctx=document) => ctx.querySelector(s);
const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));

const state = {
  products: [],
  filtered: [],
  q: '',
  category: 'all',
  sort: 'featured',
  brandName: 'Your Store',
  handle: '@yourhandle',
};

async function load() {
  try {
    const res = await fetch('data/products.json');
    const data = await res.json();
    state.products = data;
    initUI();
  } catch (e) {
    console.error('Failed to load products.json', e);
  }
}

function initUI(){
  // branding
  $('#brandName').textContent = state.brandName;
  $('#brandHandle').textContent = state.handle;
  $('#footerHandle').textContent = state.handle;
  $('#brandNameFoot').textContent = state.brandName;
  $('#year').textContent = new Date().getFullYear();

  // categories
  const cats = Array.from(new Set(state.products.map(p => p.category))).sort();
  const select = $('#categorySelect');
  cats.forEach(c => {
    const o = document.createElement('option');
    o.value = c; o.textContent = c; select.appendChild(o);
  });
  const chips = $('#chips');
  ['All', ...cats].forEach(c => {
    const chip = document.createElement('button');
    chip.className = 'chip' + (c==='All' ? ' active' : '');
    chip.textContent = c;
    chip.dataset.value = c==='All' ? 'all' : c;
    chip.addEventListener('click', () => {
      state.category = chip.dataset.value;
      $$('.chip').forEach(x => x.classList.remove('active'));
      chip.classList.add('active');
      applyFilters();
    });
    chips.appendChild(chip);
  });

  // events
  $('#q').addEventListener('input', e => { state.q = e.target.value.toLowerCase(); applyFilters(); });
  select.addEventListener('change', e => { state.category = e.target.value; applyFilters(); });
  $('#sortSelect').addEventListener('change', e => { state.sort = e.target.value; applyFilters(); });
  $('#modeToggle').addEventListener('click', toggleMode);

  // mode
  const saved = localStorage.getItem('mode');
  if(saved === 'light') document.body.classList.add('light');

  applyFilters();
}

function applyFilters(){
  let arr = [...state.products];

  if(state.category !== 'all'){
    arr = arr.filter(p => p.category === state.category);
  }

  if(state.q){
    arr = arr.filter(p => (p.title + ' ' + p.tags.join(' ') + ' ' + p.brand).toLowerCase().includes(state.q));
  }

  switch(state.sort){
    case 'price-asc': arr.sort((a,b)=> num(a.price) - num(b.price)); break;
    case 'price-desc': arr.sort((a,b)=> num(b.price) - num(a.price)); break;
    case 'rating-desc': arr.sort((a,b)=> (b.rating||0) - (a.rating||0)); break;
    default: /* featured */ break;
  }

  state.filtered = arr;
  render();
}

function num(priceStr){
  if(!priceStr) return Number.MAX_SAFE_INTEGER;
  return parseFloat(String(priceStr).replace(/[^0-9.]/g,'')) || Number.MAX_SAFE_INTEGER;
}

function render(){
  const grid = $('#grid');
  grid.innerHTML = '';
  if(state.filtered.length === 0){
    $('#empty').hidden = false;
    return;
  }
  $('#empty').hidden = true;

  const frag = document.createDocumentFragment();
  state.filtered.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = p.badge || p.category;
    card.appendChild(badge);

    const img = document.createElement('img');
    img.className = 'thumb';
    img.loading = 'lazy';
    img.src = p.image;
    img.alt = p.title;
    card.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const h3 = document.createElement('h3');
    h3.className = 'title';
    h3.textContent = p.title;
    body.appendChild(h3);

    const meta = document.createElement('div');
    meta.className = 'meta';
    const price = document.createElement('span');
    price.textContent = p.price || '';
    const rating = document.createElement('span');
    rating.textContent = p.rating ? `★ ${p.rating}` : '';
    meta.append(price, rating);
    body.appendChild(meta);

    const tags = document.createElement('div');
    tags.className = 'tags';
    (p.tags||[]).slice(0,4).forEach(t => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      tags.appendChild(span);
    });
    body.appendChild(tags);

    const actions = document.createElement('div');
    actions.className = 'actions';
    const buy = document.createElement('a');
    buy.className = 'buy';
    buy.href = p.url;
    buy.target = '_blank';
    buy.rel = 'noopener';
    buy.textContent = 'View on Amazon';
    const wish = document.createElement('button');
    wish.className = 'wish';
    wish.setAttribute('aria-label','Save to wishlist');
    wish.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 21s-6.716-4.405-9.193-8.25C.33 9.02 2.94 5 6.75 5c1.86 0 3.53.88 4.5 2.25C12.72 5.88 14.39 5 16.25 5 20.06 5 22.67 9.02 21.193 12.75 18.716 16.595 12 21 12 21z"/></svg>';
    actions.append(buy, wish);
    body.appendChild(actions);

    card.appendChild(body);
    frag.appendChild(card);
  });

  grid.appendChild(frag);
}

function toggleMode(){
  document.body.classList.toggle('light');
  localStorage.setItem('mode', document.body.classList.contains('light') ? 'light' : 'dark');
}

load();
