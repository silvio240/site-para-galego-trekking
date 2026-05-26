/* =========================================================
   GALEGO TREKKING — JS
   Efeitos, passeios dinâmicos, seletor múltiplo, WhatsApp
========================================================= */

// ===== Dados dos passeios =====
const PASSEIOS = [
  {
    id: 'betania',
    emoji: '🌅',
    title: 'Betânia',
    duration: 'Dia inteiro · 4x4',
    desc: 'Das 9h às 18h. Visita às lagoas mais belas, almoço típico no povoado e pôr do sol inesquecível.',
    prices: [
      { label: 'Privativo (até 8 pessoas)', value: 'R$ 1.950' },
      { label: 'Coletivo (por pessoa)', value: 'R$ 250' }
    ],
    img: 'roteiro betania.jpeg'
  },
  {
    id: 'quadriciclo',
    emoji: '🏍️',
    title: 'Quadriciclo',
    duration: 'Meio período ou dia inteiro',
    desc: 'Adrenalina pelas trilhas entre dunas e povoados. 2 pessoas por quadriciclo.',
    prices: [
      { label: 'Meio período', value: 'R$ 600' },
      { label: 'Dia inteiro', value: 'R$ 900' }
    ],
    note: '⚠ 2 pessoas por quadriciclo',
    img: 'roteiro quadriciculo.jpeg'
  },
  {
    id: 'acampamento',
    emoji: '🌌',
    title: 'Acampamento',
    duration: '1 noite nas dunas',
    desc: 'Barraca à beira da lagoa. Pôr do sol, jantar regional e céu estrelado nos Lençóis.',
    prices: [
      { label: 'Privativo (2 pessoas)', value: 'R$ 1.800' },
      { label: 'Coletivo (por pessoa)', value: 'R$ 800' }
    ],
    img: 'IMG-20260501-WA0230.jpg.jpeg'
  },
  {
    id: 'ponta-verde',
    emoji: '🌿',
    title: 'Ponta Verde',
    duration: 'Dia inteiro · 4x4',
    desc: 'Lagoas preservadas e visita a vilarejo tradicional. Cultura e natureza em um só passeio.',
    prices: [
      { label: 'Privativo', value: 'R$ 1.900' },
      { label: 'Coletivo (por pessoa)', value: 'R$ 250' }
    ],
    img: 'ponta verde.jpg'
  },
  {
    id: 'rancharia',
    emoji: '🌄',
    title: 'Rancharia',
    duration: 'Travessia + barco',
    desc: 'Passeio completo com barco, trilhas 4x4, lagoas e imersão cultural na comunidade local.',
    prices: [
      { label: 'Privativo', value: 'R$ 1.900' },
      { label: 'Coletivo (por pessoa)', value: 'R$ 250' }
    ],
    img: 'rancharia.jpg'
  },
  {
    id: 'emendadas',
    emoji: '🌅',
    title: 'Emendadas',
    duration: 'Mini trekking',
    desc: 'Caminhada pelas dunas até uma lagoa secreta. Pôr do sol + noite estrelada.',
    prices: [
      { label: 'Privativo', value: 'R$ 1.900' },
      { label: 'Coletivo (por pessoa)', value: 'R$ 230' }
    ],
    img: 'emendadas.jpg'
  },
  {
    id: 'recanto-andorinha',
    emoji: '💧',
    title: 'Recanto e Andorinha',
    duration: 'Meio período',
    desc: 'Lagoas cristalinas mais próximas de Santo Amaro. Perfeito pra quem quer meio período de beleza pura.',
    prices: [
      { label: 'Privativo', value: 'R$ 700' },
      { label: 'Coletivo (por pessoa)', value: 'R$ 190' }
    ],
    img: 'Tour-Andorinha-1.jpg'
  },
  {
    id: 'caiaque',
    emoji: '🚣',
    title: 'Caiaque',
    duration: '3h30 · 14km pelo rio',
    desc: 'Descida tranquila de caiaque entre a catinga e areias brancas. Contato direto com a natureza.',
    prices: [
      { label: 'Por pessoa', value: 'R$ 380' }
    ],
    img: 'passeio de caiaque.jpeg'
  },
  {
    id: ' América',
    emoji: '🌅',
    title: ' América',
    duration: 'Passeio Náutico',
    desc: 'Passeio Náutico pelo lago da jangada em santo Amaro. com duração de meio período.',
    prices: [
    ,
      { label: 'Coletivo (por pessoa)', value: 'R$ 200' }
    ],
    img: 'América.jpeg'
  },
];

const WHATS = '5598988588396';
const selected = new Set();

// ===== Render Passeios =====
const grid = document.getElementById('passeiosGrid');
grid.innerHTML = PASSEIOS.map(p => `
  <article class="card reveal" data-id="${p.id}">
    <div class="card__img">
      <img src="${p.img}" alt="${p.title}" loading="lazy" onerror="this.style.display='none'"/>
      <div class="card__emoji">${p.emoji}</div>
      <div class="card__duration">${p.duration}</div>
    </div>
    <div class="card__body">
      <h3 class="card__title">${p.title}</h3>
      <p class="card__desc">${p.desc}</p>
      <div class="card__prices">
        ${p.prices.map(pr => `
          <div class="price"><span>${pr.label}</span><strong>${pr.value}</strong></div>
        `).join('')}
        ${p.note ? `<div class="card__note">${p.note}</div>` : ''}
      </div>
      <button class="card__btn" data-select="${p.title}">
        <span class="card__btn-label">Selecionar passeio</span>
      </button>
    </div>
  </article>
`).join('');

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), (i % 6) * 60);
      io.unobserve(e.target);
    }
  });
}, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Nav scroll =====
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Mobile menu =====
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
  burger.classList.toggle('active');
});
navMobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMobile.classList.remove('open')));

// ===== Toast =====
function toast(msg, icon = 'fa-circle-check') {
  const t = document.getElementById('toast');
  t.innerHTML = `<i class="fa-solid ${icon}"></i> ${msg}`;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2600);
}

// ===== Seleção de passeios =====
const chipsBox = document.getElementById('chipsBox');
const chipsEmpty = document.getElementById('chipsEmpty');

function renderChips() {
  chipsBox.querySelectorAll('.chip').forEach(c => c.remove());
  if (selected.size === 0) {
    chipsEmpty.style.display = 'inline';
    return;
  }
  chipsEmpty.style.display = 'none';
  [...selected].forEach(label => {
    const el = document.createElement('span');
    el.className = 'chip';
    el.innerHTML = `${label} <button type="button" aria-label="Remover"><i class="fa-solid fa-xmark"></i></button>`;
    el.querySelector('button').addEventListener('click', () => toggleSelect(label));
    chipsBox.appendChild(el);
  });
}

function updateCardsState() {
  document.querySelectorAll('.card').forEach(card => {
    const btn = card.querySelector('.card__btn');
    const label = btn?.dataset.select;
    if (!label) return;
    const on = selected.has(label);
    card.classList.toggle('selected', on);
    btn.querySelector('.card__btn-label').textContent = on ? 'Selecionado' : 'Selecionar passeio';
  });
  document.querySelectorAll('.trav').forEach(card => {
    const label = card.dataset.select;
    const on = selected.has(label);
    card.classList.toggle('selected', on);
    const btn = card.querySelector('.select-btn');
    if (btn) btn.textContent = on ? '✓ Selecionada' : 'Selecionar travessia';
  });
}

function toggleSelect(label) {
  if (selected.has(label)) {
    selected.delete(label);
    toast(`Removido: ${label}`, 'fa-circle-minus');
  } else {
    selected.add(label);
    toast(`Adicionado: ${label}`, 'fa-circle-check');
  }
  renderChips();
  updateCardsState();
}

// Card buttons (delegation)
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-select]');
  if (!btn) return;
  const label = btn.dataset.select;
  toggleSelect(label);
});

// ===== Picker Modal =====
const picker = document.getElementById('picker');
const pickerList = document.getElementById('pickerList');
const openPicker = document.getElementById('openPicker');
const pickerDone = document.getElementById('pickerDone');

function buildPickerList() {
  const allOptions = [
    ...PASSEIOS.map(p => ({ title: p.title, desc: p.duration })),
    { title: 'Travessia 3 dias / 2 noites', desc: 'Experiência premium' },
    { title: 'Travessia 4 dias / 3 noites', desc: 'Mais procurada' },
    { title: 'Travessia 5 dias / 4 noites', desc: 'Imersão profunda' },
  ];
  pickerList.innerHTML = allOptions.map(o => `
    <label class="picker__item ${selected.has(o.title) ? 'on' : ''}">
      <input type="checkbox" value="${o.title}" ${selected.has(o.title) ? 'checked' : ''}/>
      <span>${o.title}<br/><small>${o.desc}</small></span>
    </label>
  `).join('');
  pickerList.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('change', (e) => {
      const v = e.target.value;
      if (e.target.checked) selected.add(v); else selected.delete(v);
      e.target.closest('.picker__item').classList.toggle('on', e.target.checked);
    });
  });
}

openPicker.addEventListener('click', () => {
  buildPickerList();
  picker.classList.add('open');
  picker.setAttribute('aria-hidden', 'false');
});
picker.addEventListener('click', (e) => {
  if (e.target.hasAttribute('data-close')) closePicker();
});
pickerDone.addEventListener('click', () => {
  closePicker();
  renderChips();
  updateCardsState();
  if (selected.size) toast(`${selected.size} passeio(s) selecionado(s)`, 'fa-circle-check');
});
function closePicker() {
  picker.classList.remove('open');
  picker.setAttribute('aria-hidden', 'true');
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePicker();
});

// ===== Phone & CPF masks =====
function maskPhone(v) {
  v = v.replace(/\D/g, '').slice(0, 11);
  if (v.length > 10) return v.replace(/(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
  if (v.length > 6)  return v.replace(/(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
  if (v.length > 2)  return v.replace(/(\d{2})(\d{0,5}).*/, '($1) $2');
  return v.length ? `(${v}` : '';
}
function maskCPF(v) {
  v = v.replace(/\D/g, '').slice(0, 11);
  return v
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}
const formEl = document.getElementById('reservaForm');
formEl.telefone.addEventListener('input', e => e.target.value = maskPhone(e.target.value));
formEl.cpf.addEventListener('input', e => e.target.value = maskCPF(e.target.value));

// ===== Form submit → WhatsApp =====
formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (!f.nome.value.trim() || !f.telefone.value.trim() || !f.data.value) {
    toast('Preencha nome, telefone e data', 'fa-circle-exclamation');
    return;
  }
  if (selected.size === 0) {
    toast('Escolha pelo menos um passeio', 'fa-circle-exclamation');
    openPicker.click();
    return;
  }

  const passeiosTxt = [...selected].map(p => `• ${p}`).join('\n');
  const dataFmt = new Date(f.data.value + 'T00:00:00').toLocaleDateString('pt-BR');

  const msg =
`Olá! Meu nome é *${f.nome.value.trim()}*.
Tenho interesse nos passeios:
${passeiosTxt}

👥 Pessoas: ${f.pessoas.value}
📅 Data: ${dataFmt}
📞 Telefone: ${f.telefone.value}
${f.email.value ? '✉️ Email: ' + f.email.value + '\n' : ''}${f.cpf.value ? '🆔 CPF: ' + f.cpf.value + '\n' : ''}${f.duvidas.value.trim() ? '\n📝 Observações: ' + f.duvidas.value.trim() : ''}`;

  const url = `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  toast('Abrindo WhatsApp…', 'fa-whatsapp');
  setTimeout(() => window.open(url, '_blank'), 400);
});

// ===== Hero WhatsApp direct =====
document.getElementById('heroWhats').addEventListener('click', (e) => {
  e.preventDefault();
  const msg = 'Olá Galego! Vim pelo site e quero saber mais sobre os passeios nos Lençóis 🌅';
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`, '_blank');
});



// ===== Lightbox Galeria =====
const lightbox = document.getElementById('lightbox');
const lightboxMedia = document.getElementById('lightboxMedia');
const lightboxClose = document.getElementById('lightboxClose');

document.addEventListener('click', (e) => {
  if (e.target.matches('[data-lightbox]') || e.target.closest('[data-lightbox]')) {
    const target = e.target.closest('[data-lightbox]');
    const id = target.dataset.lightbox;
    const media = target.querySelector('video, img');
    if (media) {
      lightboxMedia.innerHTML = media.outerHTML;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }
  if (e.target.closest('.lightbox__close') || e.target === lightbox) {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxMedia.innerHTML = '';
  }
});

lightboxClose.addEventListener('click', () => {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lightboxMedia.innerHTML = '';
});

// ===== Parallax Hero =====
const heroBgImg = document.querySelector('.hero__bg img');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight && heroBgImg) {
    heroBgImg.style.transform = `scale(1.1) translateY(${y * 0.25}px)`;
  }
}, { passive: true });

// ===== Cursor trail (efeito leve laranja/tiffany) =====
(() => {
  const colors = ['#FF7A00', '#0ABAB5'];
  let last = 0;
  document.addEventListener('mousemove', (e) => {
    const now = performance.now();
    if (now - last < 40) return;
    last = now;
    const dot = document.createElement('span');
    dot.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:8px;height:8px;border-radius:50%;background:${colors[Math.floor(Math.random()*colors.length)]};pointer-events:none;z-index:100;opacity:.6;transform:translate(-50%,-50%);transition:all .7s ease-out;`;
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.transform = `translate(-50%,-50%) translateY(-30px) scale(0)`;
      dot.style.opacity = '0';
    });
    setTimeout(() => dot.remove(), 700);
  });
})();

// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Smooth anchor =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

renderChips();