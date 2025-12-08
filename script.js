document.addEventListener('DOMContentLoaded', function () {
  var container = document.querySelector('.syllabus-list-container');
  if (!container) return;
  var lists = container.querySelectorAll('.course-list');
  lists.forEach(function (list) {
    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.course-toggle');
      if (!btn) return;
      var panelId = btn.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        btn.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
        return;
      }
      var openButtons = list.querySelectorAll('.course-toggle[aria-expanded="true"]');
      openButtons.forEach(function (b) {
        var pid = b.getAttribute('aria-controls');
        var p = pid ? document.getElementById(pid) : null;
        if (p) p.hidden = true;
        b.setAttribute('aria-expanded', 'false');
      });
      btn.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    });
  });
});


