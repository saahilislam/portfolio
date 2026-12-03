const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
let savedTheme;
try { savedTheme = localStorage.getItem('theme'); } catch { /* Storage can be disabled. */ }
root.dataset.theme = ['light', 'dark'].includes(savedTheme)
  ? savedTheme
  : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

function updateToggle() {
  const dark = root.dataset.theme === 'dark';
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  toggle.title = toggle.getAttribute('aria-label');
}
updateToggle();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch { /* Theme still works for this visit. */ }
  updateToggle();
});
document.getElementById('year').textContent = new Date().getFullYear();
