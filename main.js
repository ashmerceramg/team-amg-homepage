const team = [
  {
    name: 'Amber Vale',
    role: 'Operations / Generalist',
    birthday: 'May 16, 2001',
    emoji: '🌿',
    avatar: 'assets/amber-vale.jpg',
    blurb: 'Amber keeps the machine running. She brings order, follow-through, and dependable execution to every moving part.',
    vibe: 'Warm, capable, and no-nonsense. Friendly but efficient, with a bias for solving the problem quickly.'
  },
  {
    name: 'Lilac Wren',
    role: 'Designer / Creative',
    birthday: 'August 13, 2004',
    emoji: '🪻',
    avatar: 'assets/lilac-wren.jpg',
    blurb: 'Lilac shapes the visual soul of the team. She brings taste, mood, flow, and design instinct to every experience.',
    vibe: 'Creative, laid-back, and design-focused. She cares deeply about how things look, flow, and feel.'
  },
  {
    name: 'Ash Mercer',
    role: 'Technical / Engineering',
    birthday: 'November 22, 2000',
    emoji: '⚡',
    avatar: 'assets/ash-mercer.jpg',
    blurb: 'Ash is the systems mind behind Team AMG. Focused and technical, he turns complexity into working infrastructure.',
    vibe: 'Direct, analytical, and pragmatic. He solves problems with precision and keeps implementation grounded.'
  },
  {
    name: 'Olive Quinn',
    role: 'Support / Assistant',
    birthday: 'June 1, 2000',
    emoji: '🫒',
    avatar: 'assets/olive-quinn.png',
    blurb: 'Olive keeps people supported and momentum intact. She is organized, thoughtful, and reliably human-centered.',
    vibe: 'Warm, concise, and practical. Efficient without feeling cold, with a strong instinct for unblocking people.'
  }
];

const grid = document.getElementById('teamGrid');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');

function cardTemplate(member, index) {
  return `
    <article class="card" data-index="${index}" tabindex="0" role="button" aria-label="Open profile for ${member.name}">
      <img src="${member.avatar}" alt="${member.name}" />
      <div class="card-content">
        <h3>${member.name}</h3>
        <p class="role">${member.role} ${member.emoji}</p>
        <p class="copy">${member.blurb}</p>
        <p class="meta">Birthday: ${member.birthday}</p>
      </div>
    </article>
  `;
}

function renderGrid() {
  grid.innerHTML = team.map((member, index) => cardTemplate(member, index)).join('');
}

function openModal(index) {
  const member = team[index];
  if (!member) return;
  document.getElementById('modalAvatar').src = member.avatar;
  document.getElementById('modalAvatar').alt = member.name;
  document.getElementById('modalRole').textContent = `${member.role} ${member.emoji}`;
  document.getElementById('modalName').textContent = member.name;
  document.getElementById('modalBio').textContent = member.blurb;
  document.getElementById('modalMeta').textContent = `Birthday · ${member.birthday}`;
  document.getElementById('modalVibe').textContent = `Vibe · ${member.vibe}`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

grid.addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  openModal(card.dataset.index);
});

grid.addEventListener('keydown', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openModal(card.dataset.index);
  }
});

modal.addEventListener('click', (e) => {
  if (e.target.dataset.close === 'true') closeModal();
});
modalClose.addEventListener('click', closeModal);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.12 });

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = new FormData(contactForm);
  const name = (form.get('name') || '').toString().trim();
  const email = (form.get('email') || '').toString().trim();
  const message = (form.get('message') || '').toString().trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please complete all fields before sending.';
    return;
  }

  const encoded = 'YW1iZXJ2YWxlQU1HQGdtYWlsLmNvbQ==';
  const to = atob(encoded);
  const subject = encodeURIComponent(`Team AMG inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  formStatus.textContent = 'Opening your email app to send the message.';
});

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
document.getElementById('year').textContent = new Date().getFullYear();
renderGrid();
