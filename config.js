    window.tailwind = window.tailwind || {};
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', '"Noto Sans Bengali"', 'sans-serif'],
            bn: ['"Noto Sans Bengali"', '"Plus Jakarta Sans"', 'sans-serif'],
          },
          colors: {
            navyDeep: '#0b1120',
            navyCard: '#0f172a',
            skyAccent: '#38bdf8',
          },
        },
      },
    };

// Clickjacking guard: onno site iframe-e load korle page lukiye felbe
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch (e) {}
}

// Chobi load na hole fallback (inline onerror-er bodole)
document.addEventListener('error', (e) => {
  const img = e.target;
  if (!img || img.tagName !== 'IMG' || !img.dataset.fallback) return;
  const type = img.dataset.fallback;
  if (type === 'letter') { img.replaceWith('H'); return; }
  img.style.display = 'none';
  if (type === 'flex') img.nextElementSibling.style.display = 'flex';
  else img.nextElementSibling.classList.remove('hidden');
}, true);
