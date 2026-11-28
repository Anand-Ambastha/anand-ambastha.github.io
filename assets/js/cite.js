/* "Cite" buttons for the Publications page: builds APA and BibTeX from the data in #cite-data and shows them in a small dialog with copy buttons. */
(function () {
  'use strict';
  var d = document, node = d.getElementById('cite-data'); if (!node) return;
  var data; try { data = JSON.parse(node.textContent); } catch (e) { return; }
  var byId = {}; data.forEach(function (r) { byId[r.id] = r; });

  function apaAuthors(a) { var t = a.length === 1 ? a[0] : a.slice(0, -1).join(', ') + ', & ' + a[a.length - 1]; return /\.$/.test(t) ? t : t + '.'; }
  function dateApa(r) { return r.month && r.kind !== 'article' ? '(' + r.year + ', ' + r.month + ')' : '(' + r.year + ')'; }
  function link(r) { return r.doi ? 'https://doi.org/' + r.doi : (r.url || ''); }
  function apa(r) {
    var s = apaAuthors(r.authors) + ' ' + dateApa(r) + '. ', t = r.apaTitle;
    if (r.kind === 'article') s += t + '. ' + r.journal + '.';
    else if (r.kind === 'incollection') s += t + '. In ' + r.editor + ' (Ed.), ' + r.bookApa + ' (Chap. ' + r.chapter + '). ' + r.publisher + '. ISBN ' + r.isbn + '.';
    else if (r.kind === 'inproceedings' && r.book) s += t + '. In ' + r.bookApa + ' (pp. ' + r.pages.replace('-', '–') + '). ' + r.publisher + '.';
    else if (r.kind === 'inproceedings') s += t + (r.note ? ' [' + r.note + ']' : '') + '. ' + r.venue + (r.place ? ', ' + r.place : '') + '.';
    else if (r.kind === 'techreport') s += t + ' [' + r.type + ', ' + r.institution + ']' + (r.publisher ? '. ' + r.publisher : '') + '.';
    else s += t + ' [' + r.type + ']. ' + r.institution + '.';
    var l = link(r); return l ? s + ' ' + l : s;
  }
  function key(r) { return r.authors[0].split(',')[0].toLowerCase() + r.year + r.id.split('-')[0].replace(/[^a-z]/g, ''); }
  function bibtex(r) {
    var f = [], add = function (k, v) { if (v) f.push('  ' + k + ' = {' + v + '}'); };
    var type = { article: 'article', inproceedings: 'inproceedings', incollection: 'incollection', techreport: 'techreport', misc: 'misc' }[r.kind];
    add('author', r.authors.join(' and ')); add('title', '{' + r.title + '}'); add('year', r.year);
    if (r.month) add('month', r.month.toLowerCase());
    if (r.kind === 'article') { add('journal', r.journal); add('publisher', r.publisher); }
    if (r.kind === 'incollection') { add('booktitle', r.book); add('editor', r.editor); add('chapter', r.chapter); add('publisher', r.publisher); add('isbn', r.isbn); }
    if (r.kind === 'inproceedings') { add('booktitle', r.book || r.venue); add('address', r.address || r.place); add('pages', r.pages && r.pages.replace('-', '--')); add('publisher', r.publisher); add('note', r.note); }
    if (r.kind === 'techreport') { add('type', r.type); add('institution', r.institution); if (r.publisher) add('howpublished', r.publisher); }
    if (r.kind === 'misc') { add('howpublished', r.type); add('organization', r.institution); }
    add('doi', r.doi); if (!r.doi) add('url', r.url);
    return '@' + type + '{' + key(r) + ',\n' + f.join(',\n') + '\n}';
  }

  var css = '#ct{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.72)}#ct.on{display:flex}' +
    '#ct .box{width:min(720px,100%);max-height:88vh;overflow:auto;background:#0b0d12;border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:22px 24px;color:#e6e8ee}' +
    '#ct h4{margin:0 0 4px;font:500 17px/1.35 var(--font-sans,system-ui)}#ct .lab{margin:16px 0 6px;font:500 11.5px var(--font-mono,monospace);letter-spacing:.08em;text-transform:uppercase;color:var(--accent,#8ab4ff)}' +
    '#ct pre{margin:0;padding:12px 14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;font:13px/1.55 var(--font-mono,monospace);white-space:pre-wrap;word-break:break-word;user-select:all}' +
    '#ct .cr{display:flex;gap:10px;margin-top:8px}#ct button{font:inherit;font-size:13px;color:#fff;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:6px 14px;cursor:pointer}#ct button:hover{background:rgba(255,255,255,.17)}' +
    '#ct .top{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);
  var m = d.createElement('div'); m.id = 'ct'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Cite this work');
  m.innerHTML = '<div class="box"><div class="top"><h4></h4><button type="button" data-x>Close</button></div><div class="lab">APA</div><pre data-a></pre><div class="cr"><button type="button" data-c="a">Copy APA</button></div><div class="lab">BibTeX</div><pre data-b></pre><div class="cr"><button type="button" data-c="b">Copy BibTeX</button></div></div>';
  d.body.appendChild(m);
  var last = null;
  function close() { m.classList.remove('on'); d.documentElement.style.overflow = ''; if (last && last.focus) last.focus(); }
  function copy(text, btn) {
    var done = function () { var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { sel(btn); });
    else sel(btn);
  }
  function sel(btn) { var p = m.querySelector(btn.getAttribute('data-c') === 'a' ? '[data-a]' : '[data-b]'), r = d.createRange(); r.selectNodeContents(p); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  m.addEventListener('click', function (e) {
    var t = e.target;
    if (t === m || t.hasAttribute('data-x')) return close();
    var c = t.getAttribute && t.getAttribute('data-c');
    if (c) copy(m.querySelector(c === 'a' ? '[data-a]' : '[data-b]').textContent, t);
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('on')) close(); });
  function open(id, btn) {
    var r = byId[id]; if (!r) return; last = btn;
    m.querySelector('h4').textContent = r.title;
    m.querySelector('[data-a]').textContent = apa(r); m.querySelector('[data-b]').textContent = bibtex(r);
    m.classList.add('on'); d.documentElement.style.overflow = 'hidden'; m.querySelector('[data-x]').focus();
  }
  d.querySelectorAll('article.row[data-cite-id]').forEach(function (row) {
    var id = row.getAttribute('data-cite-id'); if (!byId[id]) return;
    var b = d.createElement('button'); b.type = 'button'; b.className = 'vbtn inline-link'; b.style.marginTop = '0'; b.textContent = 'Cite';
    b.addEventListener('click', function () { open(id, b); });
    var p = row.querySelector('p[style*="flex"]');
    if (!p) {
      p = d.createElement('p'); p.setAttribute('style', 'margin-top:10px; display:flex; flex-wrap:wrap; gap:6px 20px');
      var anchor = row.querySelector('.authors'); (anchor && anchor.parentNode ? anchor.parentNode : row).appendChild(p);
      var res = row.querySelector('.restricted'); if (res) res.parentNode.insertBefore(p, res);
    }
    p.appendChild(b);
  });
})();
