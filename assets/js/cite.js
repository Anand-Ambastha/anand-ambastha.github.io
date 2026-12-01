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
    else s += t + ' [' + r.type + ']' + (r.institution ? '. ' + r.institution : '') + '.';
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

  /* ---- other styles ---- */
  function nm(a) { var i = a.indexOf(','); return i < 0 ? { last: a, ini: '' } : { last: a.slice(0, i), ini: a.slice(i + 1).trim() }; }
  function ini0(x) { return x.ini ? x.ini + ' ' : ''; }                       // "A. "
  function tidy(s) { return s.replace(/,\s*\]/g, ']').replace(/,\s*,/g, ',').replace(/\. \./g, '.').replace(/\. ,/g, ',').replace(/\u201D ,\s*/g, '\u201D ').replace(/\s+/g, ' ').replace(/\.\.+/g, '.').replace(/ ,/g, ',').replace(/,\s*\./g, '.').replace(/,\s*$/, '').replace(/\s+\./g, '.').replace(/\.\s*\.$/, '.').trim(); }
  function pg(r) { return r.pages ? r.pages.replace('-', '–') : ''; }
  function kindOf(r) { return r.kind === 'article' ? 'j' : r.kind === 'incollection' ? 'c' : (r.kind === 'inproceedings' && r.book) ? 'p' : r.kind === 'inproceedings' ? 'k' : 'r'; }
  function when(r) { return (r.month ? r.month + ' ' : '') + r.year; }

  function mla(r) {
    var A = r.authors.map(nm), au = A.length === 1 ? A[0].last + (A[0].ini ? ', ' + A[0].ini : '') : A.length === 2 ? A[0].last + ', ' + A[0].ini + ', and ' + ini0(A[1]) + A[1].last : A[0].last + ', ' + A[0].ini + ', et al.';
    var k = kindOf(r), t = '“' + r.title + '.” ', L = link(r);
    var x = k === 'j' ? t + r.journal + ', ' + r.year + ', ' + L : k === 'c' ? t + r.book + ', edited by ' + r.editor + ', ' + r.publisher + ', ' + r.year + ', ch. ' + r.chapter
      : k === 'p' ? t + r.book + ', ' + r.publisher + ', ' + r.year + ', pp. ' + pg(r) + ', ' + L : k === 'k' ? t + r.venue + ', ' + when(r) + (r.place ? ', ' + r.place : '')
      : r.title + '. ' + r.type + ', ' + r.institution + ', ' + r.year + (L ? ', ' + L : '');
    return tidy(au + '. ' + x + '.');
  }
  function chicago(r) {
    var A = r.authors.map(nm), au = A.map(function (a, i) { return i === 0 ? a.last + (a.ini ? ', ' + a.ini : '') : ini0(a) + a.last; });
    au = au.length === 1 ? au[0] : au.slice(0, -1).join(', ') + (au.length > 2 ? ',' : '') + ' and ' + au[au.length - 1];
    var k = kindOf(r), t = '“' + r.title + '.” ', L = link(r);
    var x = k === 'j' ? t + r.journal + ' (' + r.year + '). ' + L : k === 'c' ? t + 'In ' + r.book + ', edited by ' + r.editor + ', ch. ' + r.chapter + '. ' + r.publisher + ', ' + r.year
      : k === 'p' ? t + 'In ' + r.book + ', ' + pg(r) + '. ' + r.address + ': ' + r.publisher + ', ' + r.year + '. ' + L : k === 'k' ? t + 'Paper presented at ' + r.venue + (r.place ? ', ' + r.place : '') + ', ' + when(r)
      : r.title + '. ' + r.type + '. ' + r.institution + ', ' + r.year + '. ' + L;
    return tidy(au + '. ' + x + '.');
  }
  function harvard(r) {
    var A = r.authors.map(nm).map(function (a) { return a.last + (a.ini ? ', ' + a.ini : ''); });
    var au = A.length === 1 ? A[0] : A.slice(0, -1).join(', ') + ' and ' + A[A.length - 1];
    var k = kindOf(r), L = link(r), t = '‘' + r.title + '’';
    var x = k === 'j' ? t + ', ' + r.journal + '. ' + L : k === 'c' ? t + ', in ' + r.editor + ' (ed.) ' + r.book + '. ' + r.publisher + ', ch. ' + r.chapter
      : k === 'p' ? t + ', in ' + r.book + '. ' + r.address + ': ' + r.publisher + ', pp. ' + pg(r) + '. ' + L : k === 'k' ? t + ', ' + r.venue + (r.place ? ', ' + r.place : '') + ', ' + when(r)
      : r.title + '. ' + r.type + '. ' + r.institution + '. ' + L;
    return tidy(au + ' (' + r.year + ') ' + x + '.');
  }
  function ieee(r) {
    var A = r.authors.map(nm).map(function (a) { return ini0(a) + a.last; });
    var au = A.length === 1 ? A[0] : A.length === 2 ? A[0] + ' and ' + A[1] : A.slice(0, -1).join(', ') + ', and ' + A[A.length - 1];
    var k = kindOf(r), t = '“' + r.title + ',” ', d = r.doi ? ', doi: ' + r.doi : '';
    var x = k === 'j' ? t + r.journal + ', ' + r.year + d : k === 'c' ? t + 'in ' + r.book + ', ' + r.editor + ', Ed. ' + r.publisher + ', ' + r.year + ', ch. ' + r.chapter
      : k === 'p' ? t + 'in ' + r.book + ', ' + r.address + ': ' + r.publisher + ', ' + r.year + ', pp. ' + pg(r) + d : k === 'k' ? t + 'presented at ' + r.venue + (r.place ? ', ' + r.place : '') + ', ' + when(r)
      : t + r.institution + ', ' + r.type + ', ' + r.year + (r.doi ? ', doi: ' + r.doi : r.url ? '. [Online]. Available: ' + r.url : '');
    return tidy(au + ', ' + x + '.');
  }
  function vancouver(r) {
    var A = r.authors.map(nm).map(function (a) { return a.last + (a.ini ? ' ' + a.ini.replace(/[.\s]/g, '') : ''); });
    var au = A.join(', '), k = kindOf(r), L = r.doi ? 'doi:' + r.doi : r.url ? 'Available from: ' + r.url : '';
    var x = k === 'j' ? r.title + '. ' + r.journal + '. ' + r.year + '. ' + L : k === 'c' ? r.title + '. In: ' + r.editor + ', editor. ' + r.book + '. ' + r.publisher + '; ' + r.year + '. Chapter ' + r.chapter
      : k === 'p' ? r.title + '. In: ' + r.book + '. ' + r.address + ': ' + r.publisher + '; ' + r.year + '. p. ' + pg(r) + '. ' + L : k === 'k' ? r.title + '. Paper presented at: ' + r.venue + '; ' + when(r) + (r.place ? '; ' + r.place : '')
      : r.title + ' [' + r.type + ']. ' + (r.institution ? r.institution + '; ' : '') + r.year + '. ' + L;
    return tidy(au + '. ' + x + (/[.\w]$/.test(x.trim()) && !/\.$/.test(x.trim()) ? '.' : ''));
  }
  function acs(r) {
    var au = r.authors.map(nm).map(function (a) { return a.last + (a.ini ? ', ' + a.ini : ''); }).join('; ');
    var k = kindOf(r), L = link(r);
    var x = k === 'j' ? r.title + '. ' + r.journal + ' ' + r.year + '. ' + L : k === 'c' ? r.title + '. In ' + r.book + '; ' + r.editor + ', Ed.; ' + r.publisher + ', ' + r.year + '; Chapter ' + r.chapter
      : k === 'p' ? r.title + '. In ' + r.book + '; ' + r.publisher + ': ' + r.address + ', ' + r.year + '; pp ' + pg(r) + '. ' + L : k === 'k' ? r.title + '. Presented at ' + r.venue + (r.place ? ', ' + r.place : '') + ', ' + when(r)
      : r.title + '; ' + r.type + ', ' + (r.institution ? r.institution + ', ' : '') + r.year + '. ' + L;
    return tidy(au + (/\.$/.test(au) ? '' : '.') + ' ' + x + (/\.$/.test(x.trim()) ? '' : '.'));
  }
  function ris(r) {
    var k = kindOf(r), ty = { j: 'JOUR', c: 'CHAP', p: 'CPAPER', k: 'CPAPER', r: /^Manuscript/.test(r.type || '') ? 'UNPB' : r.kind === 'misc' ? 'SLIDE' : 'RPRT' }[k], o = ['TY  - ' + ty];
    r.authors.forEach(function (a) { o.push('AU  - ' + a); });
    o.push('TI  - ' + r.title); o.push('PY  - ' + r.year);
    var c = r.journal || r.book || r.venue; if (c) o.push('T2  - ' + c);
    if (r.editor) o.push('ED  - ' + r.editor);
    if (r.pages) { var q = r.pages.split('-'); o.push('SP  - ' + q[0]); if (q[1]) o.push('EP  - ' + q[1]); }
    if (r.publisher) o.push('PB  - ' + r.publisher);
    if (r.address || r.place) o.push('CY  - ' + (r.address || r.place));
    if (r.institution && !r.publisher) o.push('PB  - ' + r.institution);
    if (r.isbn) o.push('SN  - ' + r.isbn);
    if (r.doi) o.push('DO  - ' + r.doi); if (r.url) o.push('UR  - ' + r.url);
    if (r.type) o.push('M3  - ' + r.type);
    o.push('ER  - '); return o.join('\n');
  }
  var FORMATS = [
    { id: 'apa', label: 'APA 7', fn: apa }, { id: 'mla', label: 'MLA 9', fn: mla }, { id: 'chicago', label: 'Chicago 17', fn: chicago },
    { id: 'harvard', label: 'Harvard', fn: harvard }, { id: 'ieee', label: 'IEEE', fn: ieee }, { id: 'vancouver', label: 'Vancouver', fn: vancouver },
    { id: 'acs', label: 'ACS', fn: acs }, { id: 'bibtex', label: 'BibTeX', fn: bibtex }, { id: 'ris', label: 'RIS (EndNote, Zotero, Mendeley)', fn: ris }
  ];

  var css = '#ct{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.72)}#ct.on{display:flex}' +
    '#ct .box{width:min(720px,100%);max-height:88vh;overflow:auto;background:#0b0d12;border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:22px 24px;color:#e6e8ee}' +
    '#ct h4{margin:0 0 4px;font:500 17px/1.35 var(--font-sans,system-ui)}#ct .lab{margin:16px 0 6px;font:500 11.5px var(--font-mono,monospace);letter-spacing:.08em;text-transform:uppercase;color:var(--accent,#8ab4ff)}' +
    '#ct pre{margin:0;padding:12px 14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:10px;font:13px/1.55 var(--font-mono,monospace);white-space:pre-wrap;word-break:break-word;user-select:all}' +
    '#ct .cr{display:flex;gap:10px;margin-top:8px}#ct button{font:inherit;font-size:13px;color:#fff;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:6px 14px;cursor:pointer}#ct button:hover{background:rgba(255,255,255,.17)}' +
    '#ct .top{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}#ct select{font:inherit;font-size:14px;color:#fff;background:#14171f;border:1px solid rgba(255,255,255,.28);border-radius:10px;padding:8px 12px;max-width:100%;cursor:pointer}#ct select:focus-visible{outline:2px solid var(--accent,#8ab4ff);outline-offset:2px}';
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);
  var m = d.createElement('div'); m.id = 'ct'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Cite this work');
  m.innerHTML = '<div class="box"><div class="top"><h4></h4><button type="button" data-x>Close</button></div><div class="lab"><label for="ct-fmt">Format</label></div><select id="ct-fmt"></select><pre data-o style="margin-top:12px"></pre><div class="cr"><button type="button" data-copy>Copy</button></div></div>';
  d.body.appendChild(m);
  var last = null;
  function close() { m.classList.remove('on'); d.documentElement.style.overflow = ''; if (last && last.focus) last.focus(); }
  var sel = m.querySelector('#ct-fmt'), out = m.querySelector('[data-o]'), cur = null;
  FORMATS.forEach(function (f) { var o = d.createElement('option'); o.value = f.id; o.textContent = f.label; sel.appendChild(o); });
  try { var sv = localStorage.getItem('cite-fmt'); if (sv && FORMATS.some(function (f) { return f.id === sv; })) sel.value = sv; } catch (e) {}
  function show() { var f = FORMATS.filter(function (x) { return x.id === sel.value; })[0]; out.textContent = cur ? f.fn(cur) : ''; }
  sel.addEventListener('change', function () { try { localStorage.setItem('cite-fmt', sel.value); } catch (e) {} show(); });
  function copy(btn) {
    var done = function () { var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1400); };
    var text = out.textContent;
    var pick = function () { var r = d.createRange(); r.selectNodeContents(out); var g = getSelection(); g.removeAllRanges(); g.addRange(r); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, pick); else pick();
  }
  m.addEventListener('click', function (e) {
    var t = e.target;
    if (t === m || (t.hasAttribute && t.hasAttribute('data-x'))) return close();
    if (t.hasAttribute && t.hasAttribute('data-copy')) copy(t);
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('on')) close(); });
  function open(id, btn) {
    var r = byId[id]; if (!r) return; last = btn; cur = r;
    m.querySelector('h4').textContent = r.title; show();
    m.classList.add('on'); d.documentElement.style.overflow = 'hidden'; sel.focus();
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
