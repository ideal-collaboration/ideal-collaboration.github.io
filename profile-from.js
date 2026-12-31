/* One profile page per person. The team, project and Advisory pages link here with ?from=..., and this points the
   breadcrumb and the back button at the page the visitor came from. */
(function () {
  var teams = {
    'council': 'International Council',
    'executive-team': 'Executive team',
    'communications-team': 'Communications team',
    'extensions': 'Project members',
    'about': 'About us',
    'advisory': 'Advisory',
    'ideal-d': 'IDEAL-D',
    'decide-ai': 'DECIDE-AI',
    'robotics': 'IDEAL Robotics',
    'bci': 'IDEAL BCI',
    'ideal-t': 'IDEAL-T',
    'global': 'IDEAL Global',
    'sqa': 'IDEAL SQA'
  };
  var projects = ['ideal-d', 'decide-ai', 'robotics', 'bci', 'ideal-t', 'global', 'sqa'];
  var from = new URLSearchParams(location.search).get('from');
  if (!teams.hasOwnProperty(from)) return;
  var page = document.getElementById('page').content;
  var crumbs = page.querySelectorAll('nav[aria-label="Breadcrumb"] a');
  var team = crumbs[2];
  /* About us and Advisory sit directly under Home; projects sit under Framework. */
  if (from === 'about' || from === 'advisory') { team.nextElementSibling.remove(); team.remove(); team = crumbs[1]; }
  else if (projects.indexOf(from) > -1) { crumbs[1].href = 'framework.html'; crumbs[1].textContent = 'Framework'; }
  team.href = from + '.html';
  team.textContent = teams[from];
  var back = [].filter.call(page.querySelectorAll('a'), function (a) { return a.textContent.trim().charAt(0) === '←'; })[0];
  back.href = from + '.html';
  back.textContent = '← ' + teams[from];
})();
