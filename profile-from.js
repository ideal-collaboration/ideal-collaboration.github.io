/* One profile page per person. The team pages link here with ?from=..., and this points the
   breadcrumb and the back button at the page the visitor came from. */
(function () {
  var teams = {
    'council': 'International Council',
    'executive-team': 'Executive team',
    'communications-team': 'Communications team',
    'extensions': 'Project members',
    'about': 'About us'
  };
  var from = new URLSearchParams(location.search).get('from');
  if (!teams.hasOwnProperty(from)) return;
  var page = document.getElementById('page').content;
  var crumbs = page.querySelectorAll('nav[aria-label="Breadcrumb"] a');
  var team = crumbs[2];
  if (from === 'about') { team.nextElementSibling.remove(); team.remove(); }
  else { team.href = from + '.html'; team.textContent = teams[from]; }
  var back = [].filter.call(page.querySelectorAll('a'), function (a) { return a.textContent.trim().charAt(0) === '←'; })[0];
  back.href = from + '.html';
  back.textContent = '← ' + teams[from];
})();
