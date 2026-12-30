// Formatierungsleiste für alle Textfelder im Bearbeiten-Bereich.
(() => {
  const BUTTONS = [
    ['Fett', s => `<strong>${s}</strong>`],
    ['Kursiv', s => `<em>${s}</em>`],
    ['Überschrift', s => `<h3>${s}</h3>`],
    ['Absatz', s => `<p>${s}</p>`],
    ['Liste', s => `<ul>\n${s.split('\n').filter(l => l.trim()).map(l => `  <li>${l.trim()}</li>`).join('\n') || '  <li></li>'}\n</ul>`],
    ['Zeilenumbruch', s => `${s}<br>`]
  ];

  const style = document.createElement('style');
  style.textContent = `
    .fmt-bar { display:flex; flex-wrap:wrap; gap:6px; margin:6px 0; }
    .fmt-bar button { font:inherit; font-size:14px; padding:6px 10px; cursor:pointer;
      background:transparent; color:inherit; border:1px solid currentColor; border-radius:4px; }`;
  document.head.appendChild(style);

  function addBar(field) {
    if (field.dataset.fmt) return;
    field.dataset.fmt = '1';
    const bar = document.createElement('div');
    bar.className = 'fmt-bar';
    for (const [label, wrap] of BUTTONS) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => {
        const { selectionStart: start, selectionEnd: end, value } = field;
        const text = wrap(value.slice(start, end));
        field.setRangeText(text, start, end, 'end');
        field.focus();
        // damit die Speicherlogik die Änderung mitbekommt
        field.dispatchEvent(new Event('input', { bubbles: true }));
      });
      bar.appendChild(button);
    }
    field.before(bar);
  }

  const scan = () => document.querySelectorAll('textarea').forEach(addBar);
  scan();
  // auch Felder erfassen, die erst nach dem Login erscheinen
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
})();
