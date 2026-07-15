/* ── Dados do cardápio ──────────────────────────────────────────────────── */
const CARDAPIO = {
  pratos: [
    {
      nome: 'Frango assado com quiabo',
      desc: 'Frango caipira assado lentamente com quiabo refogado e farofa de manteiga',
      preco: 'R$ 32,90',
      img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=200&q=70',
    },
    {
      nome: 'Feijão tropeiro mineiro',
      desc: 'Feijão com bacon, linguiça, couve e ovos. Acompanha arroz e torresmo',
      preco: 'R$ 35,90',
      img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200&q=70',
    },
    {
      nome: 'Lombo ao molho pardo',
      desc: 'Lombo suíno com molho pardo da casa, arroz, feijão e salada',
      preco: 'R$ 38,90',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=70',
    },
    {
      nome: 'Peixe frito com pirão',
      desc: 'Tilápia frita crocante com pirão de peixe e vinagrete especial',
      preco: 'R$ 36,90',
      img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&q=70',
    },
  ],
  porcoes: [
    {
      nome: 'Torresmo crocante',
      desc: 'Porção generosa de torresmo frito na hora, sequinho e crocante',
      preco: 'R$ 24,90',
      img: 'https://images.unsplash.com/photo-1551183053-bf91798d792a?w=200&q=70',
    },
    {
      nome: 'Coxinha da asa',
      desc: 'Coxinhas de asa temperadas e fritas, acompanha molho de alho',
      preco: 'R$ 28,90',
      img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200&q=70',
    },
    {
      nome: 'Mandioca frita',
      desc: 'Mandioca cozida e frita na hora, acompanha manteiga de garrafa',
      preco: 'R$ 18,90',
      img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=200&q=70',
    },
  ],
  bebidas: [
    {
      nome: 'Suco de laranja',
      desc: 'Suco natural de laranja espremida na hora, sem açúcar ou com açúcar',
      preco: 'R$ 8,90',
      img: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=200&q=70',
    },
    {
      nome: 'Vitamina de abacate',
      desc: 'Vitamina cremosa feita com abacate, leite e mel',
      preco: 'R$ 10,90',
      img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=70',
    },
    {
      nome: 'Café coado',
      desc: 'Café passado no pano, do jeito que a vovó ensinou',
      preco: 'R$ 5,00',
      img: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=200&q=70',
    },
  ],
  sobremesas: [
    {
      nome: 'Pudim de leite condensado',
      desc: 'Pudim cremoso feito com receita original, calda de caramelo caseira',
      preco: 'R$ 12,90',
      img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=70',
    },
    {
      nome: 'Doce de leite com queijo',
      desc: 'Romeo e Julieta mineiro: doce de leite artesanal com queijo meia cura',
      preco: 'R$ 10,90',
      img: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=200&q=70',
    },
  ],
};

/* ── Renderizar cardápio ─────────────────────────────────────────────────── */
function renderCardapio(cat) {
  const grid  = document.getElementById('cardapio-grid');
  const pratos = CARDAPIO[cat] || [];

  grid.innerHTML = pratos.map(p => `
    <article class="prato-card">
      <img class="prato-img" src="${p.img}" alt="${p.nome}" loading="lazy">
      <div class="prato-info">
        <p class="prato-nome">${p.nome}</p>
        <p class="prato-desc">${p.desc}</p>
        <p class="prato-preco">${p.preco}</p>
      </div>
    </article>
  `).join('');
}

/* ── Tabs do cardápio ────────────────────────────────────────────────────── */
document.getElementById('cardapio-tabs').addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (!tab) return;

  document.querySelectorAll('.tab').forEach(t => t.classList.remove('ativo'));
  tab.classList.add('ativo');
  renderCardapio(tab.dataset.cat);
});

renderCardapio('pratos');

/* ── Nav scroll ─────────────────────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Menu mobile ─────────────────────────────────────────────────────────── */
const toggle = document.getElementById('nav-toggle');
const links  = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  links.classList.toggle('aberto');
  document.body.style.overflow = links.classList.contains('aberto') ? 'hidden' : '';
});

links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    links.classList.remove('aberto');
    document.body.style.overflow = '';
  });
});

/* ── Hero image zoom on load ─────────────────────────────────────────────── */
const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  if (heroImg.complete) {
    heroImg.classList.add('loaded');
  } else {
    heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
  }
}

/* ── Scroll reveal simples ───────────────────────────────────────────────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity  = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.sobre-grid, .section-header, .horario-wrap').forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  observer.observe(el);
});
