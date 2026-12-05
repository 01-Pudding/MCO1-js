const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');
const darkToggle = document.getElementById('darkToggle');

function openSettings() {
  settingsPanel.hidden = false;
  overlay.hidden = false;
}

function closeSettings() {
  settingsPanel.hidden = true;
  overlay.hidden = true;
}

function applyDarkMode(enabled) {
  document.body.classList.toggle('dark', enabled);
  darkToggle.checked = enabled;
}

settingsBtn.addEventListener('click', openSettings);
closeBtn.addEventListener('click', closeSettings);
overlay.addEventListener('click', closeSettings);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSettings();
});

darkToggle.addEventListener('change', () => {
  applyDarkMode(darkToggle.checked);
  try {
    localStorage.setItem('darkMode', darkToggle.checked);
  } catch (e) {}
});

// Load saved setting
try {
  applyDarkMode(localStorage.getItem('darkMode') === 'true');
} catch (e) {}