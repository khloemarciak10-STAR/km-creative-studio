const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website inquiry from ${data.get('name')}`);
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nBusiness: ${data.get('business')}\nEmail: ${data.get('email')}\n\nProject details:\n${data.get('message')}`
  );
  // Replace this placeholder with the studio's business email before publishing.
  window.location.href window.location.href = `mailto:khloemarciak10@gmail.com?subject=${subject}&body=${body}`;= `mailto:khloemarciak10@gmail.com
