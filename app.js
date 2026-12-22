// Release the hero as soon as its image and type are ready after the opening beat.
const root = document.documentElement;
if (root.classList.contains('loading')) {
  const finish = () => root.classList.remove('loading');
  const photo = document.querySelector('.camera img');
  Promise.allSettled([
    new Promise(resolve => setTimeout(resolve, 750)),
    photo.decode(),
    document.fonts.load('1em Anton'),
    document.fonts.load('500 1em Manrope')
  ]).then(finish);
  document.addEventListener('keydown', finish, { once: true });
  window.addEventListener('pageshow', event => {
    if (event.persisted) finish();
  });
}

const menu = document.querySelector('nav');
const toggle = document.querySelector('button[aria-controls="nav"]');
const mobile = matchMedia('(max-width: 800px)');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.inert = mobile.matches && !open;
  toggle.setAttribute('aria-expanded', String(open));
}
mobile.addEventListener('change', () => setMenu(false));
setMenu(false);
toggle.onclick = () => setMenu(!menu.classList.contains('open'));
document.addEventListener('click', event => {
  if (menu.classList.contains('open') && !toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (menu.classList.contains('open') && !event.target.closest('header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
const links = document.querySelectorAll('header a[href^="#"]:not([aria-label])');
const sections = [...document.querySelectorAll('main section')];
let current;
function highlight() {
  const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  // On tall screens a link can reach the page bottom before it reaches the header.
  const target = bottom && sections.find(section => '#' + section.id === location.hash);
  const active = bottom
    ? (target && target.getBoundingClientRect().top >= 109 ? target : sections.at(-1))
    : sections.findLast(section => !section.hidden && section.getBoundingClientRect().top <= Math.max(116, innerHeight * .32));
  if (active === current) return;
  current = active;
  links.forEach(link => {
    if (active && link.hash === '#' + active.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, {passive:true});
window.addEventListener('resize', highlight);
highlight();

window.addEventListener('hashchange', highlight);

// Position a soft reflection on the glass without running an idle animation.
const trackLight = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
for (const surface of document.querySelectorAll('.intro, .project, .conversation')) {
  let pending;
  surface.addEventListener('pointermove', event => {
    if (!trackLight.matches) return;
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => {
      const box = surface.getBoundingClientRect();
      surface.style.setProperty('--light-x', (event.clientX - box.left) + 'px');
      surface.style.setProperty('--light-y', (event.clientY - box.top) + 'px');
    });
  });
}
