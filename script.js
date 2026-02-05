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
    var courseItems = document.querySelectorAll('.core-courses .course-item');
    var courseImages = document.querySelectorAll('.courses-image img');

    if (courseItems.length === 0) return;

    function setActiveImage(targetSrc) {
        if (!targetSrc || courseImages.length === 0) return;
        courseImages.forEach(function(img) {
            if (img.getAttribute('src') === targetSrc) {
                img.classList.add('active');
            } else {
                img.classList.remove('active');
            }
        });
    }

    function closeAllPanels() {
        courseItems.forEach(function(item) {
            var panelId = item.getAttribute('data-panel');
            var panel = panelId ? document.getElementById(panelId) : null;
            item.setAttribute('aria-expanded', 'false');
            if (panel) panel.hidden = true;
        });
    }

    function togglePanel(item) {
        var panelId = item.getAttribute('data-panel');
        var panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        var expanded = item.getAttribute('aria-expanded') === 'true';
        closeAllPanels();

        if (!expanded) {
            item.setAttribute('aria-expanded', 'true');
            panel.hidden = false;
        }

        setActiveImage(item.getAttribute('data-image'));
    }

    courseItems.forEach(function(item) {
        item.addEventListener('mouseenter', function() {
            setActiveImage(item.getAttribute('data-image'));
        });

        item.addEventListener('click', function() {
            togglePanel(item);
        });

        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePanel(item);
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
  var toggles = document.querySelectorAll('.nav-toggle');
  var menu = document.getElementById('primary-menu');
  if (!toggles || toggles.length === 0 || !menu) return;

  function showMenu() {
    menu.classList.add('open');
    toggles.forEach(btn => btn.setAttribute('aria-expanded', 'true'));
  }

  function hideMenu() {
    menu.classList.remove('open');
    toggles.forEach(btn => btn.setAttribute('aria-expanded', 'false'));
  }

  toggles.forEach(function (btn) {
    btn.addEventListener('mouseenter', showMenu);
    btn.addEventListener('mouseleave', function(e) {
       // Give a small delay or check if moving to menu
       setTimeout(function() {
         if (!menu.matches(':hover') && !btn.matches(':hover')) {
           hideMenu();
         }
       }, 100);
    });
  });

  menu.addEventListener('mouseleave', function() {
    setTimeout(function() {
      // Check if any toggle is hovered
      var isToggleHovered = Array.from(toggles).some(btn => btn.matches(':hover'));
      if (!isToggleHovered) {
        hideMenu();
      }
    }, 100);
  });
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

// Schools image drag stack interaction
document.addEventListener('DOMContentLoaded', function () {
    var stacks = document.querySelectorAll('.image-stack');
    if (!stacks.length) return;
    if (!window.gsap || !window.Draggable) return;

    window.gsap.registerPlugin(window.Draggable);

    stacks.forEach(function (stack) {
        var cards = Array.from(stack.querySelectorAll('.stack-card'));
        if (!cards.length) return;
        var initialPeekOffset = 28;
        var hoverExpandOffset = 52;

        function layoutStack(animated) {
            var currentCards = Array.from(stack.querySelectorAll('.stack-card'));
            currentCards.forEach(function (card, index) {
                var tweenProps = {
                    x: index * initialPeekOffset,
                    y: index * 1.5,
                    scale: 1 - index * 0.04,
                    rotation: 0,
                    opacity: 1,
                    duration: 0.35,
                    ease: 'power2.out'
                };
                card.style.zIndex = String(currentCards.length - index);
                if (animated) {
                    window.gsap.to(card, tweenProps);
                } else {
                    window.gsap.set(card, tweenProps);
                }
            });
        }

        function enableTopCardDrag() {
            var currentCards = Array.from(stack.querySelectorAll('.stack-card'));
            currentCards.forEach(function (card, index) {
                var drag = window.Draggable.get(card);
                var isTop = index === 0;

                if (!drag && isTop) {
                    window.Draggable.create(card, {
                        type: 'x,y',
                        edgeResistance: 0.7,
                        zIndexBoost: false,
                        onDragEnd: function () {
                            var threshold = 110;
                            if (Math.abs(this.x) > threshold) {
                                var direction = this.x > 0 ? 1 : -1;
                                window.gsap.to(this.target, {
                                    x: direction * 520,
                                    opacity: 0,
                                    duration: 0.25,
                                    onComplete: function () {
                                        stack.appendChild(card);
                                        window.gsap.set(card, { x: 0, y: 0, scale: 0.8, opacity: 0 });
                                        layoutStack(true);
                                        enableTopCardDrag();
                                    }
                                });
                            } else {
                                window.gsap.to(this.target, {
                                    x: 0,
                                    y: 0,
                                    duration: 0.25,
                                    ease: 'power2.out'
                                });
                            }
                        }
                    });
                } else if (drag) {
                    if (isTop) drag.enable();
                    else drag.disable();
                }
            });
        }

        stack.addEventListener('mouseenter', function () {
            var currentCards = Array.from(stack.querySelectorAll('.stack-card'));
            currentCards.forEach(function (card, index) {
                if (index === 0) return;
                window.gsap.to(card, {
                    x: index * hoverExpandOffset,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });

        stack.addEventListener('mouseleave', function () {
            layoutStack(true);
        });

        layoutStack(false);
        enableTopCardDrag();
    });
});
