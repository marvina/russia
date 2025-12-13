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



document.addEventListener('DOMContentLoaded', function() {
    var courseItems = document.querySelectorAll('.course-item');
    var courseImages = document.querySelectorAll('.courses-image img');

    if (courseItems.length > 0 && courseImages.length > 0) {
        courseItems.forEach(function(item) {
            item.addEventListener('mouseenter', function() {
                var targetSrc = this.getAttribute('data-image');
                if (!targetSrc) return;

                courseImages.forEach(function(img) {
                    if (img.getAttribute('src') === targetSrc) {
                        img.classList.add('active');
                    } else {
                        img.classList.remove('active');
                    }
                });
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    var video = document.getElementById('hero-video');
    var controlBtn = document.getElementById('video-control');
    var iconPause = controlBtn ? controlBtn.querySelector('.icon-pause') : null;
    var iconPlay = controlBtn ? controlBtn.querySelector('.icon-play') : null;

    if (video && controlBtn) {
        // Toggle play/pause on button click
        controlBtn.addEventListener('click', function() {
            if (video.paused) {
                video.play().then(function() {
                    updateIcons(true);
                }).catch(function(error) {
                    console.error('Video play failed:', error);
                });
            } else {
                video.pause();
                updateIcons(false);
            }
        });

        // Update icons based on video state
        function updateIcons(isPlaying) {
            if (isPlaying) {
                if (iconPause) iconPause.style.display = 'block';
                if (iconPlay) iconPlay.style.display = 'none';
                controlBtn.setAttribute('aria-label', 'Pause Video');
            } else {
                if (iconPause) iconPause.style.display = 'none';
                if (iconPlay) iconPlay.style.display = 'block';
                controlBtn.setAttribute('aria-label', 'Play Video');
            }
        }

        // Handle autoplay failure or initial state
        var playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.then(function() {
                // Autoplay started
                updateIcons(true);
            }).catch(function(error) {
                // Autoplay was prevented
                console.warn('Autoplay prevented:', error);
                updateIcons(false);
                video.muted = true; // Ensure muted for autoplay retry
            });
        }
    }
});
