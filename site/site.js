const themeButton = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function syncThemeControl() {
  const isDark = document.documentElement.dataset.theme !== 'latte';
  themeButton.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
  themeButton.title = `Switch to ${isDark ? 'light' : 'dark'} theme`;
  themeColor.content = isDark ? '#1b2024' : '#f4f4ee';
}

syncThemeControl();
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'mocha' ? 'latte' : 'mocha';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('stock-intelligence-theme', next); } catch (_) { /* Optional preference. */ }
  syncThemeControl();
});

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for local HTTP/file previews where the Clipboard API is unavailable.
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  try {
    if (!document.execCommand('copy')) throw new Error('Copy not supported');
  } finally {
    field.remove();
  }
}

const copyStatus = document.querySelector('#copy-status');
for (const button of document.querySelectorAll('[data-copy-target]')) {
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.copyTarget);
    if (!source) return;
    try {
      await copyText(source.textContent.trim());
      button.textContent = 'Copied';
      copyStatus.textContent = 'Command copied to clipboard.';
    } catch (_) {
      button.textContent = 'Unable to copy';
      copyStatus.textContent = 'Unable to copy automatically. Select and copy the text instead.';
    }
    clearTimeout(button.resetTimer);
    button.resetTimer = setTimeout(() => { button.textContent = 'Copy'; }, 2200);
  });
}
