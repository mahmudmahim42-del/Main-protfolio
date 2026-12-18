/* ===== SETTINGS (edit these) ===== */
const CFG = {
  email: 'mahmudmahim42@gmail.com',
  github: 'mahmudmahim42-del',
  adminPassword: 'mahim@2026',   // demo only: this is visible in the code, change it
  formEndpoint: ''               // paste your Formspree URL here to receive messages by email
};
const SKILLS = [['HTML5', 70], ['CSS3', 65], ['Tailwind CSS', 40], ['JavaScript', 45], ['Git & GitHub', 40]]; // change to your honest level
const GH = 'https://github.com/' + CFG.github;
const SEED_PROJECTS = [
  { id: 1, name: 'Foodi Restaurant Website', type: 'HTML', tech: 'HTML, CSS, Responsive', desc: 'Restaurant website with banner, menu sections and a dark mode button.', live: '', github: GH },
  { id: 2, name: 'Newspaper Website', type: 'HTML', tech: 'HTML, CSS', desc: 'News layout with headlines, categories and article cards.', live: '', github: GH },
  { id: 3, name: 'Personal Portfolio', type: 'JavaScript', tech: 'HTML, CSS, JavaScript', desc: 'This portfolio, with admin dashboard, GitHub API and chatbot.', live: '', github: GH },
  { id: 4, name: 'To-Do App', type: 'JavaScript', tech: 'HTML, CSS, JavaScript, DOM', desc: 'Add, complete and delete tasks. Practice with the DOM.', live: '', github: GH },
  { id: 5, name: 'Calculator', type: 'JavaScript', tech: 'HTML, CSS, JavaScript', desc: 'A calculator that practices JavaScript logic and events.', live: '', github: GH },
  { id: 6, name: 'Weather App', type: 'JavaScript', tech: 'HTML, CSS, JavaScript, API', desc: 'Search a city and see the weather using a public API.', live: '', github: GH }
];
const SEED_POSTS = [
  { id: 1, title: 'My web development journey so far', tag: 'Journey', date: '2026-11-01', body: 'I finished my HSC and started learning HTML and CSS by building small pages. Then I moved to JavaScript, where I built a calculator and a to-do app. Every project taught me something new.' },
  { id: 2, title: 'Why I make every website responsive', tag: 'CSS', date: '2026-11-15', body: 'Most visitors use a phone. I learned to test every page on mobile, tablet and desktop, and to use media queries to fix the layout at each size.' }
];
const COLL = {
  projects: { key: 'pf-projects', seed: SEED_PROJECTS, label: 'Projects', title: 'name', sub: 'type',
    fields: [['name', 'Name'], ['type', 'Type: HTML, JavaScript or React'], ['tech', 'Technologies (comma separated)'], ['desc', 'Description', 1], ['live', 'Live demo URL'], ['github', 'GitHub URL']] },
  posts: { key: 'pf-posts', seed: SEED_POSTS, label: 'Blog posts', title: 'title', sub: 'tag',
    fields: [['title', 'Title'], ['tag', 'Tag'], ['body', 'Content', 1]] }
};

/* ===== Helpers ===== */
const $ = id => document.getElementById(id);
const root = document.documentElement;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => (/^https?:\/\//i.test(u) ? esc(u) : '');
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const data = {};
Object.entries(COLL).forEach(([n, c]) => (data[n] = store.get(c.key, c.seed)));
function save(n) { store.set(COLL[n].key, data[n]); }
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800); }
const skeletons = n => Array.from({ length: n }, () => '<div class="sk"></div>').join('');
// Error boundary: a failing section shows a message with a retry button instead of breaking the page
function boundary(el, fn) {
  try { fn(); } catch (e) {
    console.error(e);
    el.innerHTML = '<div class="err"><span>Something went wrong in this section.</span><button class="btn ghost small" data-retry>Try again</button></div>';
    el.querySelector('[data-retry]').onclick = () => boundary(el, fn);
  }
}

/* ===== Theme, menu, typing, scroll helpers ===== */
let saved = null; try { saved = localStorage.getItem('theme'); } catch {}
function setTheme(t) { root.dataset.theme = t; $('theme').innerHTML = t === 'dark' ? '&#9728;' : '&#9790;'; try { localStorage.setItem('theme', t); } catch {} }
setTheme(saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
$('theme').onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
const burger = $('burger'), menu = $('menu');
burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
menu.onclick = e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } };
const words = ['Frontend Developer in the Making', 'Responsive Web Builder', 'JavaScript Learner'];
let w = 0, c = 0, del = false;
(function type() {
  const word = words[w]; $('typed').textContent = word.slice(0, c);
  if (!del && c < word.length) c++;
  else if (!del) { del = true; return setTimeout(type, 1500); }
  else if (c > 0) c--;
  else { del = false; w = (w + 1) % words.length; }
  setTimeout(type, del ? 35 : 80);
})();
$('more').onclick = e => { const o = $('more-text').hidden; $('more-text').hidden = !o; e.target.textContent = o ? 'Show less' : 'Read more'; e.target.setAttribute('aria-expanded', o); };
addEventListener('scroll', () => { $('top').hidden = scrollY < 500; }, { passive: true });
$('top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(CFG.email); toast('Email copied'); } catch { toast('Copy failed'); } };

/* ===== Modal + image preview ===== */
const modal = $('modal'), box = $('modal-box');
function openModal(html) { box.innerHTML = '<button class="x" aria-label="Close">&times;</button>' + html; modal.hidden = false; box.querySelector('.x').focus(); }
modal.onclick = e => { if (e.target === modal || e.target.classList.contains('x')) modal.hidden = true; };
document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.hidden = true; });
$('photo-btn').onclick = () => openModal('<img src="photo.jpg" alt="Portrait of Mahim Mahamud">');

/* ===== Skill bars (animate when visible) ===== */
$('bars').innerHTML = SKILLS.map(([n, v]) => `<div class="bar-row"><div><span>${esc(n)}</span><span>${v}%</span></div><div class="track"><div class="fill" data-w="${v}"></div></div></div>`).join('');
new IntersectionObserver((es, o) => es.forEach(en => { if (en.isIntersecting) { en.target.querySelectorAll('.fill').forEach(f => (f.style.width = f.dataset.w + '%')); o.unobserve(en.target); } }), { threshold: 0.3 }).observe($('bars'));

/* ===== Projects: dynamic cards, search, filter, pagination, skeleton ===== */
const P = { type: 'All', q: '', page: 1, per: 6, loading: true };
$('chips').innerHTML = ['All', 'HTML', 'JavaScript', 'React'].map((t, i) => `<button class="chip${i ? '' : ' on'}" data-t="${t}">${t}</button>`).join('');
$('chips').onclick = e => { if (!e.target.dataset.t) return; P.type = e.target.dataset.t; P.page = 1; document.querySelectorAll('#chips .chip').forEach(b => b.classList.toggle('on', b === e.target)); renderProjects(); };
$('psearch').oninput = e => { P.q = e.target.value.trim().toLowerCase(); P.page = 1; renderProjects(); };
function renderProjects() {
  boundary($('grid'), () => {
    if (P.loading) { $('grid').innerHTML = skeletons(3); $('pager').innerHTML = ''; return; }
    const list = data.projects.filter(p => (P.type === 'All' || p.type === P.type) && (p.name + ' ' + p.tech).toLowerCase().includes(P.q));
    const pages = Math.max(1, Math.ceil(list.length / P.per));
    P.page = Math.min(P.page, pages);
    const view = list.slice((P.page - 1) * P.per, P.page * P.per);
    $('grid').innerHTML = view.length ? view.map(p => `
      <article class="card">
        <div class="thumb" data-open="${p.id}" role="button" tabindex="0" aria-label="Details of ${esc(p.name)}" style="background:linear-gradient(135deg,hsl(${(p.id * 67) % 360} 60% 30%),hsl(${(p.id * 67 + 70) % 360} 80% 55%))">${esc(p.name[0] || '?')}</div>
        <h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
        <div class="tech">${p.tech.split(',').map(t => `<span>${esc(t.trim())}</span>`).join('')}</div>
        <div class="card-btns">
          <a class="btn primary" ${safeUrl(p.live) ? `href="${safeUrl(p.live)}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>${safeUrl(p.live) ? 'Live Demo' : 'Demo soon'}</a>
          <a class="btn ghost" ${safeUrl(p.github) ? `href="${safeUrl(p.github)}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>GitHub</a>
        </div>
      </article>`).join('') : `<p class="empty">${P.type === 'React' ? 'React projects are coming next, once I finish learning React.' : 'No projects match your search.'}</p>`;
    $('pager').innerHTML = pages > 1 ? pagerHTML(P.page, pages) : '';
  });
}
function pagerHTML(cur, pages) {
  let s = `<button data-pg="${cur - 1}" ${cur === 1 ? 'disabled' : ''} aria-label="Previous page">&lsaquo;</button>`;
  for (let i = 1; i <= pages; i++) s += `<button data-pg="${i}" class="${i === cur ? 'on' : ''}">${i}</button>`;
  return s + `<button data-pg="${cur + 1}" ${cur === pages ? 'disabled' : ''} aria-label="Next page">&rsaquo;</button>`;
}
$('pager').onclick = e => { const p = +e.target.dataset.pg; if (p) { P.page = p; renderProjects(); $('projects').scrollIntoView(); } };
function projectModal(e) {
  const t = e.target.closest('[data-open]'); if (!t || (e.type === 'keydown' && e.key !== 'Enter')) return;
  const p = data.projects.find(x => x.id == t.dataset.open); if (!p) return;
  openModal(`<h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="tech">${p.tech.split(',').map(x => `<span>${esc(x.trim())}</span>`).join('')}</div>${safeUrl(p.github) ? `<a class="btn primary full" href="${safeUrl(p.github)}" target="_blank" rel="noopener">View on GitHub</a>` : ''}`);
}
$('grid').onclick = projectModal; $('grid').onkeydown = projectModal;
setTimeout(() => { P.loading = false; renderProjects(); }, 700);
renderProjects();

/* ===== GitHub API ===== */
async function loadGitHub() {
  const g = $('gh-grid'); g.innerHTML = skeletons(3);
  try {
    const r = await fetch(`https://api.github.com/users/${CFG.github}/repos?sort=updated&per_page=6`);
    if (!r.ok) throw new Error(r.status === 403 ? 'GitHub rate limit reached. Try again later.' : 'GitHub returned an error (' + r.status + ').');
    const repos = await r.json();
    g.innerHTML = repos.length ? repos.map(x => `
      <article class="card"><h3>${esc(x.name)}</h3><p>${esc(x.description || 'No description yet.')}</p>
        <div class="meta"><span>${esc(x.language || 'Mixed')}</span><span>&#9733; ${x.stargazers_count}</span></div>
        <div class="card-btns"><a class="btn primary" href="${safeUrl(x.html_url)}" target="_blank" rel="noopener">Open repo</a></div></article>`).join('')
      : '<p class="empty">No public repositories yet.</p>';
  } catch (e) {
    g.innerHTML = `<div class="err"><span>${esc(e.message || 'Could not reach GitHub. Check your internet connection.')}</span><button class="btn ghost small" data-retry>Try again</button></div>`;
    g.querySelector('[data-retry]').onclick = loadGitHub;
  }
}
loadGitHub();

/* ===== Blog ===== */
function renderBlog() {
  boundary($('blog-grid'), () => {
    const list = [...data.posts].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    $('blog-grid').innerHTML = list.length ? list.map(p => `
      <article class="card"><small style="color:var(--accent)">${esc(p.tag)}</small><h3>${esc(p.title)}</h3>
        <div class="meta"><span>${esc(p.date)}</span></div><p>${esc(p.body.slice(0, 110))}${p.body.length > 110 ? '...' : ''}</p>
        <div class="card-btns" style="margin-top:14px"><button class="btn ghost read" data-post="${p.id}">Read post</button></div></article>`).join('') : '<p class="empty">No posts yet.</p>';
  });
}
$('blog-grid').onclick = e => {
  const id = e.target.dataset.post; if (!id) return;
  const p = data.posts.find(x => x.id == id);
  if (p) openModal(`<small style="color:var(--accent)">${esc(p.tag)} | ${esc(p.date)}</small><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p>`);
};
renderBlog();

/* ===== Contact form: validation, persistent draft, email integration ===== */
const fields = ['name', 'email', 'msg'];
const draft = store.get('pf-draft', {});
fields.forEach(id => { $(id).value = draft[id] || ''; $(id).addEventListener('input', () => store.set('pf-draft', Object.fromEntries(fields.map(f => [f, $(f).value])))); });
$('form').onsubmit = async e => {
  e.preventDefault();
  let ok = true;
  fields.forEach(id => { const v = $(id).value.trim(); const good = v && (id !== 'email' || /^\S+@\S+\.\S+$/.test(v)); $(id).classList.toggle('bad', !good); if (!good) ok = false; });
  const note = $('note');
  if (!ok) { note.className = 'err'; note.textContent = 'Please fill in every field with a valid email.'; return; }
  const body = { name: $('name').value.trim(), email: $('email').value.trim(), message: $('msg').value.trim() };
  try {
    if (CFG.formEndpoint) {
      const r = await fetch(CFG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error('send failed');
    } else {
      location.href = `mailto:${CFG.email}?subject=${encodeURIComponent('Portfolio message from ' + body.name)}&body=${encodeURIComponent(body.message + '\n\nFrom: ' + body.email)}`;
    }
    note.className = 'ok'; note.textContent = 'Thank you! Your message is on its way.';
    e.target.reset(); store.set('pf-draft', {});
  } catch { note.className = 'err'; note.textContent = 'Could not send. Please email me directly.'; }
};

/* ===== Chatbot (rule based, works offline) ===== */
const BOT = [
  [/hi|hello|hey|salam/, 'Hi! I can tell you about Mahim\'s skills, projects, education or how to contact him.'],
  [/skill|tech|learn|stack/, 'Mahim is learning HTML5, CSS3, Tailwind CSS, JavaScript and Git & GitHub. Next he plans React, Next.js, TypeScript, Node.js, Express and MongoDB.'],
  [/project|work|portfolio|built/, 'Projects: Foodi Restaurant site, Newspaper site, this portfolio, To-Do app, Calculator and Weather app. See the Projects section.'],
  [/contact|email|hire|reach|whatsapp|phone/, `Email: ${CFG.email} | WhatsApp: 01872280827. You can also use the contact form.`],
  [/age|old|educat|hsc|study/, 'Mahim is 20 and has completed his HSC. He is learning web development on his own.'],
  [/where|live|location|dhaka|address/, 'Mahim lives in Dhaka, Bangladesh.'],
  [/github|code|repo/, `His GitHub is ${GH}`]
];
function say(t, me) { const d = document.createElement('div'); d.className = 'msg' + (me ? ' me' : ''); d.textContent = t; $('chat-log').appendChild(d); $('chat-log').scrollTop = 1e6; }
say('Hi! Ask me about Mahim\'s skills, projects or contact details.');
$('chat-fab').onclick = () => { $('chat').hidden = !$('chat').hidden; if (!$('chat').hidden) $('chat-in').focus(); };
$('chat-x').onclick = () => ($('chat').hidden = true);
$('chat-form').onsubmit = e => {
  e.preventDefault();
  const q = $('chat-in').value.trim(); if (!q) return;
  say(q, true); $('chat-in').value = '';
  const hit = BOT.find(([re]) => re.test(q.toLowerCase()));
  setTimeout(() => say(hit ? hit[1] : 'I am a simple assistant. Try asking about skills, projects, education or contact.'), 350);
};

/* ===== Admin dashboard: login, protected route, full CRUD, search, pagination ===== */
const A = { tab: 'projects', q: '', page: 1, edit: null, adding: false };
const authed = () => { try { return sessionStorage.getItem('pf-auth') === '1'; } catch { return false; } };
function route() {
  const on = location.hash === '#admin';
  $('admin').hidden = !on; document.body.style.overflow = on ? 'hidden' : '';
  if (on) renderAdmin();
}
function renderAdmin() {
  const b = $('admin-box');
  if (!authed()) {
    b.innerHTML = `<form class="login" id="login"><h2>Admin login</h2><label>Password<input type="password" id="ap" required autocomplete="current-password"></label>
      <button class="btn primary">Login</button><p id="ae" class="err" style="padding:0;border:0;background:none" role="status"></p><a href="#home" class="note-s">Back to portfolio</a>
      <p class="note-s">Demo login stored in the browser. It is not real security.</p></form>`;
    $('login').onsubmit = e => { e.preventDefault(); if ($('ap').value === CFG.adminPassword) { try { sessionStorage.setItem('pf-auth', '1'); } catch {} renderAdmin(); } else $('ae').textContent = 'Wrong password.'; };
    return;
  }
  boundary(b, () => {
    const cfg = COLL[A.tab], list = data[A.tab].filter(x => (x[cfg.title] + ' ' + x[cfg.sub]).toLowerCase().includes(A.q));
    const per = 5, pages = Math.max(1, Math.ceil(list.length / per)); A.page = Math.min(A.page, pages);
    const view = list.slice((A.page - 1) * per, A.page * per);
    const item = A.adding ? {} : data[A.tab].find(x => x.id === A.edit);
    b.innerHTML = `<div class="a-top"><h2>Dashboard</h2><div><a class="btn ghost small" href="#home">View site</a> <button class="btn ghost small" id="logout">Logout</button></div></div>
      <div class="chips"><button class="chip ${A.tab === 'projects' ? 'on' : ''}" data-tab="projects">Projects (${data.projects.length})</button><button class="chip ${A.tab === 'posts' ? 'on' : ''}" data-tab="posts">Blog posts (${data.posts.length})</button></div>
      <div class="a-top" style="margin-top:18px"><input id="aq" type="search" placeholder="Search ${cfg.label.toLowerCase()}" value="${esc(A.q)}" style="max-width:280px"><button class="btn primary small" id="add">Add new</button></div>
      ${(A.adding || A.edit) && item ? `<form class="a-form" id="aform"><h3>${A.adding ? 'Add' : 'Edit'} item</h3>${cfg.fields.map(([k, l, area]) => `<label>${l}${area ? `<textarea name="${k}" rows="4">${esc(item[k])}</textarea>` : `<input name="${k}" value="${esc(item[k])}">`}</label>`).join('')}
        <p id="af" class="note-s" role="status"></p><div><button class="btn primary small">Save</button> <button type="button" class="btn ghost small" id="cancel">Cancel</button></div></form>` : ''}
      ${view.map(x => `<div class="a-row"><div><b>${esc(x[cfg.title])}</b><small>${esc(x[cfg.sub])}</small></div><div><button class="btn ghost small" data-ed="${x.id}">Edit</button><button class="btn ghost small" data-del="${x.id}">Delete</button></div></div>`).join('') || '<p class="empty">Nothing found.</p>'}
      <div class="pager">${pages > 1 ? pagerHTML(A.page, pages) : ''}</div>`;
    $('logout').onclick = () => { try { sessionStorage.removeItem('pf-auth'); } catch {} renderAdmin(); };
    $('aq').oninput = e => { A.q = e.target.value.trim().toLowerCase(); A.page = 1; renderAdmin(); $('aq').focus(); $('aq').setSelectionRange(1e3, 1e3); };
    $('add').onclick = () => { A.adding = true; A.edit = null; renderAdmin(); };
    if ($('cancel')) $('cancel').onclick = () => { A.adding = false; A.edit = null; renderAdmin(); };
    if ($('aform')) $('aform').onsubmit = e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      if (!(f[cfg.title] || '').trim()) { $('af').textContent = cfg.title === 'name' ? 'Name is required.' : 'Title is required.'; return; }
      if (A.tab === 'projects' && !['HTML', 'JavaScript', 'React'].includes(f.type)) { $('af').textContent = 'Type must be HTML, JavaScript or React (exact spelling).'; return; }
      if (A.adding) data[A.tab].push({ id: Date.now(), date: new Date().toISOString().slice(0, 10), ...f });
      else Object.assign(data[A.tab].find(x => x.id === A.edit), f);
      save(A.tab); A.adding = false; A.edit = null; renderAdmin(); renderProjects(); renderBlog(); toast('Saved');
    };
  });
}
$('admin-box').onclick = e => {
  const d = e.target.dataset;
  if (d.tab) { A.tab = d.tab; A.q = ''; A.page = 1; A.edit = null; A.adding = false; renderAdmin(); }
  if (d.pg) { A.page = +d.pg; renderAdmin(); }
  if (d.ed) { A.edit = +d.ed; A.adding = false; renderAdmin(); }
  if (d.del && confirm('Delete this item?')) { data[A.tab] = data[A.tab].filter(x => x.id !== +d.del); save(A.tab); renderAdmin(); renderProjects(); renderBlog(); toast('Deleted'); }
};
addEventListener('hashchange', route);

/* ===== Reveal + active navbar + footer year ===== */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['home', 'about', 'skills', 'projects', 'blog', 'contact'].forEach(id => spy.observe($(id)));
$('year').textContent = new Date().getFullYear();
route();
