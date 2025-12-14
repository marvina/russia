/**
 * Scroll Animations Manager
 * Handles intersection observations for fade-in animations and other scroll-triggered effects.
 */

class AnimationManager {
    constructor() {
        this.observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };

        this.observer = new IntersectionObserver(this.handleIntersection.bind(this), this.observerOptions);
        this.init();
    }

    init() {
        // Target elements for animation
        // 1. Details block (existing logic) - now using generic class
        // (Removed specific .details-block selector as we will use .stagger-fade-in)
        
        // 2. Generic animate-on-scroll elements
        const scrollTargets = document.querySelectorAll('.animate-on-scroll');
        scrollTargets.forEach(target => {
            this.observer.observe(target);
        });

        // 3. Generic staggered fade-in elements
        const staggerTargets = document.querySelectorAll('.stagger-fade-in');
        staggerTargets.forEach(target => {
            this.observer.observe(target);
        });
    }

    handleIntersection(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            } else {
                // When scrolling away (up or down), remove the class to reset animation
                entry.target.classList.remove('in-view');
            }
        });
    }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (!prefersReducedMotion.matches) {
        window.animationManager = new AnimationManager();
    } else {
        // If reduced motion is preferred, ensure elements are visible immediately
        document.querySelectorAll('.details-block').forEach(el => el.classList.add('in-view'));
    }
});
