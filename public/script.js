// AIVORA AI Web Interface

document.addEventListener('DOMContentLoaded', () => {
  // Load stats
  fetch('/api/stats')
    .then(r => r.json())
    .then(data => {
      const el = document.getElementById('totalUsers');
      if (el && data.totalUsers !== undefined) {
        el.textContent = data.totalUsers.toLocaleString();
      }
    })
    .catch(() => {});

  // Update bot link if possible
  const botLink = document.getElementById('openBot');
  if (botLink && window.Telegram?.WebApp) {
    // Running inside Telegram Mini App
    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
    tg.setHeaderColor('#0a0a0f');
    tg.setBackgroundColor('#0a0a0f');
  }
});
