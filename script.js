const toggle = document.querySelector('.nav-toggle')
const menu = document.querySelector('#primary-menu')

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open')
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    
    // Animate hamburger lines
    const lines = toggle.querySelectorAll('.line');
    if (open) {
        lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        lines[0].style.transform = 'none';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'none';
    }
  })
}

// Add scroll reveal effect
const revealElements = document.querySelectorAll('.hero-title, .hero-image-wrapper, .info-text, .info-image, .lecture-card, .course-item');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initial styles for reveal
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
});

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

const sliders = document.querySelectorAll('.image-slider')
sliders.forEach(slider => {
  const wrapper = slider.querySelector('.slider-wrapper')
  const slides = wrapper.querySelectorAll('img')
  const prevBtn = slider.querySelector('.prev')
  const nextBtn = slider.querySelector('.next')
  const autoplayDelay = parseInt(slider.dataset.autoplay) || 3000
  let currentIndex = 0
  const totalSlides = slides.length
  let autoplayInterval

  const updateSlider = () => {
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`
  }

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % totalSlides
    updateSlider()
  }

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides
    updateSlider()
  }

  const startAutoplay = () => {
    stopAutoplay()
    autoplayInterval = setInterval(nextSlide, autoplayDelay)
  }

  const stopAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval)
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay() })
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay() })

  slider.addEventListener('mouseenter', stopAutoplay)
  slider.addEventListener('mouseleave', startAutoplay)

  startAutoplay()
})

const lectureCards = document.querySelectorAll('.lectures-track .card-image')

const applyPosterRatio = (card, img) => {
  const nw = img.naturalWidth
  const nh = img.naturalHeight
  if (!nw || !nh) return
  const r = nw / nh
  const r23 = 2 / 3
  const r34 = 3 / 4
  const target = Math.abs(r - r34) < Math.abs(r - r23) ? r34 : r23
  if (target === r34) {
    card.classList.add('ratio-3-4')
  } else {
    card.classList.remove('ratio-3-4')
  }
  if (Math.abs(r - target) < 0.05) {
    img.style.objectFit = 'cover'
  } else {
    img.style.objectFit = 'contain'
    card.style.backgroundColor = '#F3F3F3'
  }
}

lectureCards.forEach(card => {
  const img = card.querySelector('img')
  if (!img) return
  if (img.complete) {
    applyPosterRatio(card, img)
  } else {
    img.addEventListener('load', () => applyPosterRatio(card, img))
  }
})

// Lectures Carousel Logic
const initLecturesCarousel = () => {
  const carousel = document.querySelector('.lectures-carousel')
  const track = document.querySelector('.lectures-track')
  const prevBtn = document.querySelector('.lectures-controls .prev')
  const nextBtn = document.querySelector('.lectures-controls .next')
  
  if (!carousel || !track) return

  let scrollAmount = 0
  
  const getCardWidth = () => {
    const isMobile = window.innerWidth <= 768
    const width = isMobile ? 280 : 300
    const gap = isMobile ? 24 : 48 // Assuming gap is smaller on mobile or needs to be checked
    // Check styles.css: .lectures-track gap is 48px. 
    // Mobile styles usually inherit or override. 
    // Let's check styles.css again. The gap: 48px is set in .lectures-track.
    // No override for gap in @media (max-width: 768px) seen in previous read.
    // So gap is likely 48px everywhere unless I missed it.
    // Wait, previous read showed gap: 48px in .lectures-track (line 597).
    // Mobile block (line 651) only changed width and margin-top.
    // So gap is 48px on mobile too.
    return width + 48
  }
  
  // Clone items for infinite scroll illusion if needed, 
  // or just simple scroll for now as requested "scroll to end loop back to start"
  // Implementation: Simple scroll with reset
  
  const scroll = (direction) => {
    const cardWidth = getCardWidth()
    const maxScroll = track.scrollWidth - carousel.clientWidth
    const currentScroll = carousel.scrollLeft
    
    // Round current scroll to nearest card width to avoid drift
    const alignedScroll = Math.round(currentScroll / cardWidth) * cardWidth
    
    if (direction === 'next') {
      if (alignedScroll >= maxScroll - 10) {
        carousel.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        carousel.scrollTo({ left: alignedScroll + cardWidth, behavior: 'smooth' })
      }
    } else {
      if (alignedScroll <= 10) {
        carousel.scrollTo({ left: maxScroll, behavior: 'smooth' })
      } else {
        carousel.scrollTo({ left: alignedScroll - cardWidth, behavior: 'smooth' })
      }
    }
  }
  
  if (nextBtn) nextBtn.addEventListener('click', () => scroll('next'))
  if (prevBtn) prevBtn.addEventListener('click', () => scroll('prev'))
  
  // Touch events
  let touchStartX = 0
  let touchEndX = 0
  
  carousel.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX
  }, { passive: true })
  
  carousel.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX
    handleSwipe()
  }, { passive: true })
  
  const handleSwipe = () => {
    if (touchEndX < touchStartX - 50) scroll('next')
    if (touchEndX > touchStartX + 50) scroll('prev')
  }
}

initLecturesCarousel()

// Core Courses Hover Interaction
const initCoursesHover = () => {
  const courseItems = document.querySelectorAll('.course-item')
  const courseImages = document.querySelectorAll('.courses-image img')
  const coursesImageWrapper = document.querySelector('.courses-image')
  const coursesList = document.querySelector('.courses-list')
  
  if (!courseItems.length || !courseImages.length || !coursesImageWrapper) return

  // Function to switch image
  const switchImage = (index) => {
    // Ensure index is valid
    if (index < 0 || index >= courseImages.length) return

    // Remove active class from all images
    courseImages.forEach(img => img.classList.remove('active'))
    
    // Add active class to target image
    courseImages[index].classList.add('active')
  }

  // Bind events to course items
  courseItems.forEach((item, index) => {
    // Mouse hover
    item.addEventListener('mouseenter', () => {
      switchImage(index)
    })

    // Touch support for mobile
    item.addEventListener('touchstart', () => {
      switchImage(index)
    }, { passive: true })
  })

  // Layout Alignment: Align image top with 2nd item top
  const alignImage = () => {
    if (window.innerWidth <= 768) {
      coursesImageWrapper.style.top = 'auto'
      return
    }
    
    if (courseItems.length >= 2) {
      const secondItem = courseItems[1]
      const listRect = coursesList.getBoundingClientRect()
      const itemRect = secondItem.getBoundingClientRect()
      const relativeTop = itemRect.top - listRect.top
      coursesImageWrapper.style.top = `${relativeTop}px`
    }
  }

  // Initialize alignment
  window.addEventListener('resize', alignImage)
  // Delay slightly to ensure layout is ready
  setTimeout(alignImage, 100)
  alignImage()
}

initCoursesHover()
