/* Keeps the headline numbers current: library counts come from library-data.js, citation
   counts from OpenAlex (looked up at most once a day; the figures below show if it can't be reached). */
(function () {
  var L = window.IDEAL_LIBRARY || [], countries = {}, topics = {};
  L.forEach(function (p) { p[9].forEach(function (c) { countries[c] = 1; }); p[8].forEach(function (t) { topics[t] = (topics[t] || 0) + 1; }); });
  var S = window.IDEAL = { papers: L.length, countries: Object.keys(countries).length, cites2009: 2101, citesDecide: 2173 };
  function paint() {
    document.querySelectorAll('[data-stat]').forEach(function (el) {
      var v = S[el.getAttribute('data-stat')].toLocaleString('en-GB'); if (el.textContent !== v) el.textContent = v;
    });
    document.querySelectorAll('a[href^="library.html#topic="] > span:last-child').forEach(function (el) {
      var v = String(topics[decodeURIComponent(el.parentNode.getAttribute('href').split('=')[1])] || 0); if (el.textContent !== v) el.textContent = v;
    });
  }
  var draw = window.render;
  window.render = function () { draw(); paint(); };
  function refresh() { if (window.component) window.component.setState({}); }
  function load(key, doi) {
    var saved; try { saved = JSON.parse(localStorage.getItem('ideal-' + key)); } catch (e) {}
    if (saved) S[key] = saved.n;
    if (saved && Date.now() - saved.at < 864e5) return;
    fetch('https://api.openalex.org/works/doi:' + doi + '?select=cited_by_count').then(function (r) { return r.json(); }).then(function (d) {
      if (!(d.cited_by_count > 0)) return;
      S[key] = d.cited_by_count; try { localStorage.setItem('ideal-' + key, JSON.stringify({ n: S[key], at: Date.now() })); } catch (e) {}
      refresh();
    }).catch(function () {});
  }
  load('cites2009', '10.1016/S0140-6736(09)61116-8');
  load('citesDecide', '10.1038/s41591-022-01772-9');
})();
