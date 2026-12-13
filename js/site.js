/* Health Facility Institute — page behaviour
   Views are <section data-view> blocks in index.html. The URL hash picks one:
   #symposium shows the Symposium view; #dates shows the view containing #dates
   and scrolls to it. With JavaScript off, every view simply shows in sequence. */
{
  const root = document.documentElement;
  root.classList.add('js');

  const views = [...document.querySelectorAll('[data-view]')];
  const navLinks = [...document.querySelectorAll('.nav a')];
  const menu = document.getElementById('menu');
  const nav = document.getElementById('nav');
  const baseTitle = document.title;

  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };

  const route = first => {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id ? document.getElementById(id) : null;
    if (el && !el.closest('[data-view]')) { el.focus(); return; } // e.g. skip link to #main
    const view = el ? el.closest('[data-view]') : views[0];
    views.forEach(v => { v.hidden = v !== view; });
    navLinks.forEach(a => {
      if (a.getAttribute('href') === '#' + view.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const h1 = view.querySelector('h1');
    document.title = view === views[0] ? baseTitle : `${h1.dataset.short || h1.textContent} · ${baseTitle}`;
    if (el && el !== view) el.scrollIntoView();
    else window.scrollTo(0, 0);
    if (!first) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    setMenu(false);
  };

  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('hashchange', () => route(false));
  route(true);

  /* Key dates: mark what has passed and what is next, using the visitor's local date. */
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  let nextMarked = false;
  document.querySelectorAll('.timeline li').forEach(li => {
    const end = day(li.dataset.end || li.dataset.date);
    const tag = document.createElement('span');
    tag.className = 'st';
    if (end < today) { li.classList.add('done'); tag.textContent = 'Passed'; }
    else if (!nextMarked) { li.classList.add('next'); tag.textContent = day(li.dataset.date) <= today ? 'Happening now' : 'Up next'; nextMarked = true; }
    else return;
    li.append(tag);
  });

  document.getElementById('yr').textContent = String(now.getFullYear());

  /* Contact: compose an email for the visitor to send from their own app. Nothing is sent from the page. */
  const form = document.getElementById('msg-form');
  const out = document.getElementById('msg-out');
  const err = document.getElementById('f-err');
  const text = document.getElementById('msg-text');
  const copyBtn = document.getElementById('msg-copy');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const ok = d.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()) && d.message.trim();
    err.hidden = Boolean(ok);
    if (!ok) { out.hidden = true; return; }
    const subject = `HFI website inquiry: ${d.topic}`;
    const body = `${d.message.trim()}\n\n${d.name.trim()}\n${d.email.trim()}${d.org.trim() ? '\n' + d.org.trim() : ''}`;
    document.getElementById('msg-mail').href =
      `mailto:info@hfi.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    text.textContent = `To: info@hfi.org\nSubject: ${subject}\n\n${body}`;
    copyBtn.textContent = 'Copy message';
    out.hidden = false;
    out.focus();
  });

  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text.textContent); copyBtn.textContent = 'Copied'; }
    catch { copyBtn.textContent = 'Select the text above to copy'; }
  });
}
