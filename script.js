const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
const dialog = document.querySelector('.detail-modal');
const modalContent = document.querySelector('#modal-content');
const modalLabel = document.querySelector('#modal-label');

document.querySelector('#year').textContent = new Date().getFullYear();

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuButton.textContent = open ? '×' : '☰';
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.project-card').forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    });
  });
});

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function showProject(card) {
  modalContent.replaceChildren();
  modalLabel.textContent = 'PROJECT SPOTLIGHT ✳';
  const artwork = card.querySelector('.project-art').cloneNode(true);
  const meta = card.querySelector('.project-meta');
  const title = element('h2', '', card.querySelector('h3').textContent);
  title.id = 'modal-title';
  modalContent.append(artwork, element('p', 'modal-eyebrow', `${card.dataset.category} · ${meta.lastElementChild.textContent}`), title, element('p', '', card.dataset.detail));
  const info = element('div', 'modal-info');
  const fields = [
    ['MY ROLE', card.dataset.role || 'Add your role'],
    ['CONTRIBUTIONS', card.dataset.contributions],
    ['OUTCOME & LEARNING', card.dataset.outcome],
    ['SKILLS', Array.from(card.querySelectorAll('.tag-list span'), tag => tag.textContent).join(' · ')]
  ];
  fields.forEach(([label, value]) => {
    const section = element('div');
    section.append(element('strong', '', label), element('p', '', value));
    info.append(section);
  });
  modalContent.append(info);
  dialog.showModal();
}

function showCertificate(card) {
  modalContent.replaceChildren();
  modalLabel.textContent = 'CERTIFICATE PREVIEW ✳';
  const preview = element('div', 'modal-certificate');
  preview.append(element('span', 'certificate-symbol', '✳'), element('p', '', 'CERTIFICATE OF'), element('h2', '', 'Learning & growing'), element('span', '', 'YOUR NAME HERE'), element('small', '', 'EXAMPLE ONLY — REPLACE WITH YOUR CERTIFICATE'));
  const title = element('h2', '', card.querySelector('h3').textContent);
  title.id = 'modal-title';
  modalContent.append(preview, element('p', 'modal-eyebrow', card.querySelector('.certificate-meta').textContent), title, element('p', '', card.querySelector('h3 + p').textContent));
  dialog.showModal();
}

document.querySelectorAll('.open-project').forEach(button => button.addEventListener('click', () => showProject(button.closest('.project-card'))));
document.querySelectorAll('.open-certificate').forEach(button => button.addEventListener('click', () => showCertificate(button.closest('.certificate-card'))));
document.querySelector('.modal-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
