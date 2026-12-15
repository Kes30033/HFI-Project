/* Health Facility Institute — page behaviour
   Views are <section data-view> blocks. The URL hash picks one through
   html[data-v]: #symposium shows the Symposium view; #dates shows the view
   that contains #dates and scrolls to it. A tiny script in <head> sets
   data-v before first paint, so the right view appears with no flash.
   With JavaScript off, every view shows in sequence. */
{
  const root = document.documentElement;
  const views = [...document.querySelectorAll('[data-view]')];
  const navLinks = [...document.querySelectorAll('.nav a:not(.cta)')];
  const menu = document.getElementById('menu');
  const nav = document.getElementById('nav');
  const baseTitle = document.title;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };

  const route = first => {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id ? document.getElementById(id) : null;
    if (el && !el.closest('[data-view]')) { el.focus(); return; } // e.g. skip link to #main
    const view = el ? el.closest('[data-view]') : views[0];
    root.dataset.v = view.id;
    navLinks.forEach(a => {
      if (a.getAttribute('href') === '#' + view.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const h1 = view.querySelector('h1');
    document.title = view === views[0] ? baseTitle : `${h1.dataset.short || h1.textContent} · ${baseTitle}`;
    if (el && el !== view) el.scrollIntoView();
    else if (!first) window.scrollTo(0, 0);
    if (!first) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    setMenu(false);
  };

  // Switch views with a short crossfade where supported; otherwise switch at once.
  const go = () => {
    if (document.startViewTransition && !reduceMotion.matches) {
      const t = document.startViewTransition(() => route(false));
      // A quick second click cancels the first fade; that's expected, not an error.
      t.ready.catch(() => {});
      t.finished.catch(() => {});
    } else route(false);
  };

  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.top')) setMenu(false); });
  window.addEventListener('hashchange', go);
  route(true);

  // Background image loading, main photos first, so switching sections feels instant.
  // A section's main images: its photo, or for sections without one (Corporate members), its first logos.
  const mainImages = view => {
    const photo = view.querySelector('.hero-pic img, .photo');
    return photo ? [photo] : [...view.querySelectorAll('img')].slice(0, 5);
  };
  const loaded = img => new Promise(done => {
    if (img.complete) return done();
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });
  const loadNow = (img, urgent) => {
    if (urgent) img.fetchPriority = 'high';
    img.loading = 'eager';
    return loaded(img);
  };
  const loadRest = view => view.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });

  // Once the page is idle: every other section's main photo, then everything else.
  // Skipped when the visitor has Data Saver on.
  const warm = () => {
    if (navigator.connection && navigator.connection.saveData) return;
    const others = views.filter(v => v.id !== root.dataset.v);
    const mains = others.flatMap(mainImages);
    Promise.all(mains.map(img => loadNow(img, false))).then(() => others.forEach(loadRest));
  };
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 1200));
  window.addEventListener('load', () => idle(warm, { timeout: 3000 }));

  // The moment a visitor points at, focuses or touches a link to another section,
  // jump that section's main photo to the front of the queue, then load the rest of it.
  const prime = id => {
    const el = id ? document.getElementById(id) : views[0];
    const view = el && el.closest('[data-view]');
    if (!view || view.id === root.dataset.v || view.dataset.primed) return;
    view.dataset.primed = '1';
    Promise.all(mainImages(view).map(img => loadNow(img, true))).then(() => loadRest(view));
  };
  const intent = e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a) prime(decodeURIComponent(a.getAttribute('href').slice(1)));
  };
  ['pointerover', 'focusin', 'touchstart'].forEach(type => document.addEventListener(type, intent, { passive: true }));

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
