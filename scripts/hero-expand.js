/**
 * Hero Video Scroll Expansion Manager
 * Expands the hero video to full width as user scrolls down.
 */

class HeroExpandManager {
    constructor() {
        this.heroSection = document.querySelector('.hero-section');
        this.heroImageWrapper = document.querySelector('.hero-image-wrapper');
        this.heroContent = document.querySelector('.hero-content');
        this.titleEl = document.querySelector('.hero-title');
        this.initialRect = null;
        this.fullbleedActive = false;
        this.fullbleedBaselineLeft = 0;
        this.fullbleedBaselineWidth = 0;
        this.fullbleedToggleThreshold = 0.06;
        this.autoScrolling = false;
        this.autoScrolled = false;
        this.fadeoutTriggered = false;
        this.heroDismissed = false;
        this.fixedStartScrollY = null;
        this.titlePinned = false;
        this.titleHoldDistance = 240;
        this.titlePinnedRect = null;
        
        if (!this.heroSection || !this.heroImageWrapper) return;

        this.ticking = false;
        this.windowHeight = window.innerHeight;
        this.expandThreshold = 300; // Pixels to scroll to complete expansion
        
        // Initial State Calculation
        // The wrapper starts at grid-column 4/13 (or similar).
        // We want it to expand to cover the full width (left: 0, width: 100vw).
        // Since we are using CSS grid, smooth interpolation is tricky with just grid properties.
        // We will use transforms or absolute positioning logic overrides.
        
        // Bind methods
        this.onScroll = this.onScroll.bind(this);
        this.onResize = this.onResize.bind(this);
        this.update = this.update.bind(this);
        
        this.init();
    }

    init() {
        window.addEventListener('scroll', this.onScroll, { passive: true });
        window.addEventListener('resize', this.onResize, { passive: true });
        this.initialRect = this.heroImageWrapper.getBoundingClientRect();
        this.onScroll();
    }

    onScroll() {
        if (!this.ticking) {
            window.requestAnimationFrame(this.update);
            this.ticking = true;
        }
    }

    onResize() {
        this.windowHeight = window.innerHeight;
        // Reset styles on resize to ensure calculations remain correct if layout changes
        this.heroImageWrapper.style.transform = '';
        this.heroImageWrapper.style.width = '';
        this.heroImageWrapper.style.marginLeft = '';
        this.heroImageWrapper.style.marginRight = '';
        this.heroContent.style.opacity = '';
        this.heroContent.style.transform = '';
        const _hc = this.heroContent.style;
        _hc.position = '';
        _hc.left = '';
        _hc.top = '';
        _hc.width = '';
        this.heroSection.classList.remove('hero-section--fullbleed');
        this.heroImageWrapper.classList.remove('hero-video--fixed');
        this.heroImageWrapper.classList.remove('hero-video--fadeout');
        this.fadeoutTriggered = false;
        this.heroDismissed = false;
        this.fullbleedActive = false;
        this.fullbleedBaselineLeft = 0;
        this.fullbleedBaselineWidth = 0;
        this.autoScrolling = false;
        this.autoScrolled = false;
        this.fixedStartScrollY = null;
        this.titlePinned = false;
        this.titlePinnedRect = null;
        this.initialRect = this.heroImageWrapper.getBoundingClientRect();
    }

    update() {
        const scrollY = window.scrollY;
        
        if (scrollY > this.windowHeight * 1.5) {
            this.ticking = false;
            return;
        }

        let progress = Math.min(Math.max(scrollY / this.expandThreshold, 0), 1);
        const easedProgress = progress * (2 - progress);

        if (window.innerWidth >= 1200) {
            // Desktop logic
            
            this.heroContent.style.opacity = 1;
            this.heroContent.style.transform = '';

            if (this.heroDismissed) {
                if (scrollY < 10) {
                    this.heroDismissed = false;
                    this.fadeoutTriggered = false;
                    this.autoScrolled = false;
                    this.autoScrolling = false;
                    this.heroImageWrapper.classList.remove('hero-video--fadeout');
                    this.heroImageWrapper.classList.remove('hero-video--fixed');
                    this.fullbleedActive = false;
                    this.fullbleedBaselineLeft = 0;
                    this.fullbleedBaselineWidth = 0;
                    this.fixedStartScrollY = null;
                    this.titlePinned = false;
                    this.titlePinnedRect = null;
                    const _hc2 = this.heroContent.style;
                    _hc2.position = '';
                    _hc2.left = '';
                    _hc2.top = '';
                    _hc2.width = '';
                    _hc2.transform = '';
                } else {
                    this.heroSection.classList.remove('hero-section--fullbleed');
                    this.heroImageWrapper.classList.remove('hero-video--fixed');
                    this.heroImageWrapper.classList.add('hero-video--fadeout');
                    this.ticking = false;
                    return;
                }
            }

            const threshold = this.fullbleedToggleThreshold;
            if (progress > threshold) {
                if (!this.fullbleedActive) {
                    this.heroSection.classList.add('hero-section--fullbleed');
                    const r0 = this.heroImageWrapper.getBoundingClientRect();
                    this.fullbleedBaselineLeft = r0.left;
                    this.fullbleedBaselineWidth = r0.width;
                    this.fullbleedActive = true;
                }
            } else {
                if (this.fullbleedActive) {
                    this.heroSection.classList.remove('hero-section--fullbleed');
                    this.fullbleedActive = false;
                    this.fullbleedBaselineLeft = 0;
                    this.fullbleedBaselineWidth = 0;
                }
            }

            // Expansion Logic: Use 'width' and 'margin-left' for layout accuracy.
            // Avoids transform distortion.
            // Initial: Width ~75%, Right Aligned (Grid 4-13)
            // Target: Width 100%, Left Aligned (Screen edge)
            
            // We need to calculate the initial left offset (gap) to remove it.
            // Grid columns 1-3 plus gaps.
            // Since we can't easily get computed grid values in JS efficiently on scroll,
            // we can approximate or use percentage logic if the grid is percentage based.
            
            // Better approach:
            // 1. Force the wrapper to be `position: absolute` or fixed? No, breaks flow.
            // 2. Use `width: calc(original_width + (difference * progress))`?
            // 3. Use `clip-path`?
            //    Start: clip-path: inset(0 0 0 25%); (Approx)
            //    End: clip-path: inset(0 0 0 0);
            //    But the element itself is physically placed in cols 4-13.
            
            // Let's modify style.css to make the element full width (cols 1-13) 
            // but internally pad/clip it to look like cols 4-13 initially?
            // That would require changing HTML structure or base CSS significantly.
            
            // Let's stick to modifying `width` and `margin-left` via JS.
            // It triggers reflows, but if we do it only for the first 300px, it might be acceptable on desktop.
            // Or use `transform: translateX` and `width`.
            
            // Correct approach for visual expansion without distortion:
            // 1. Expand width: width = 100% + (screen_width * 0.25 * progress)
            // 2. Move left: margin-left = -(screen_width * 0.25 * progress)
            
            // Let's use `calc` in JS to be safer.
            // Base width is roughly 75vw. Target is 100vw.
            // Actually, `width: 100%` refers to the grid area (cols 4-13).
            // We want it to be wider than its container.
            
            // Gap Calculation:
            // Left gap: Grid 1-3 + padding-left
            // Right gap: Already covered by initial CSS (width + padding-right)
            
            // To be robust, we want final state:
            // width: 100vw
            // margin-left: -(distance from left edge)
            
            // Calculate distance from left edge to current element's left edge
            // We can measure this once or assume layout stability.
            // Since we animate, live measurement is tricky.
            // Initial left offset = (Window Width - Content Width) / 2 + (Content Width * 3/12) ? No.
            
            // Best way: 100vw width and negative margin-left equal to bounding box left.
            // But we can't query bounding box easily during scroll without thrashing.
            
            // Approximate based on grid:
            // 12 cols. Gaps. 
            // Left side = 3 cols + 3 gaps + container padding.
            
            // Let's stick to the visual approximation that worked but needs right-side fix.
            // "视频右侧和浏览器有间距" -> likely scrollbar width or calculation error.
            // We should force width to `100vw` at the end.
            
            // Final State Target:
            // width: 100vw
            // margin-left: -(current_left_offset)
            
            // Current left offset approx 25% of screen width (cols 1-3).
            const clientWidth = document.documentElement.clientWidth;
            const lp = Math.min(Math.max((progress - this.fullbleedToggleThreshold) / (1 - this.fullbleedToggleThreshold), 0), 1);
            const lpE = lp * (2 - lp);
            if (!this.heroImageWrapper.classList.contains('hero-video--fixed')) {
                const baseW = this.fullbleedBaselineWidth || (this.initialRect ? this.initialRect.width : this.heroImageWrapper.getBoundingClientRect().width);
                const targetW = baseW + (clientWidth - baseW) * lpE;
                this.heroImageWrapper.style.marginRight = '0';
                this.heroImageWrapper.style.width = `${Math.min(targetW, clientWidth)}px`;
                this.heroImageWrapper.style.marginLeft = `-${this.fullbleedBaselineLeft * lpE}px`;
            }

            if (lpE >= 0.99 && !this.fadeoutTriggered && !this.heroDismissed) {
                if (!this.heroImageWrapper.classList.contains('hero-video--fixed')) {
                    this.heroImageWrapper.classList.add('hero-video--fixed');
                    this.heroImageWrapper.style.width = '';
                    this.heroImageWrapper.style.marginLeft = '';
                    this.heroImageWrapper.style.marginRight = '';
                }
            }

            if (this.heroImageWrapper.classList.contains('hero-video--fixed')) {
                if (this.fixedStartScrollY === null) {
                    this.fixedStartScrollY = scrollY;
                }
                const extra = scrollY - this.fixedStartScrollY;
                if (this.heroContent) {
                    if (extra < this.titleHoldDistance) {
                        if (!this.titlePinned) {
                            const r = this.heroContent.getBoundingClientRect();
                            this.titlePinnedRect = r;
                            const s = this.heroContent.style;
                            s.position = 'fixed';
                            s.left = r.left + 'px';
                            s.top = r.top + 'px';
                            s.width = r.width + 'px';
                            s.transform = '';
                            this.titlePinned = true;
                        }
                    } else if (this.titlePinned) {
                        const s = this.heroContent.style;
                        s.position = '';
                        s.left = '';
                        s.top = '';
                        s.width = '';
                        s.transform = '';
                        this.titlePinned = false;
                    }
                }
            }

            if (this.heroImageWrapper.classList.contains('hero-video--fixed') && this.titleEl && !this.autoScrolled) {
                const tr = this.titleEl.getBoundingClientRect();
                if (tr.bottom <= 0 && !this.autoScrolling) {
                    if (!this.fadeoutTriggered) {
                        this.fadeoutTriggered = true;
                        this.heroDismissed = true;
                        this.heroImageWrapper.classList.add('hero-video--fadeout');
                        if (this.titlePinned && this.heroContent) {
                            const s = this.heroContent.style;
                            s.position = '';
                            s.left = '';
                            s.top = '';
                            s.width = '';
                            s.transform = '';
                            this.titlePinned = false;
                        }
                        setTimeout(() => {
                            this.heroImageWrapper.classList.remove('hero-video--fixed');
                        }, 600);
                        this.heroSection.classList.remove('hero-section--fullbleed');
                    }
                    const next = document.querySelector('.schools-section');
                    if (next) {
                        this.autoScrolling = true;
                        const targetTop = next.offsetTop;
                        window.scrollTo({ top: targetTop, behavior: 'smooth' });
                    }
                }
                if (this.autoScrolling) {
                    const next = document.querySelector('.schools-section');
                    if (next) {
                        const targetTop = next.offsetTop;
                        if (Math.abs(window.scrollY - targetTop) < 5) {
                            this.autoScrolling = false;
                            this.autoScrolled = true;
                            this.heroImageWrapper.classList.remove('hero-video--fixed');
                        }
                    }
                }
            }
            
            // Force full viewport height if not already
            // CSS handles height: 100% of parent. Parent is 100vh.
            
        } else {
            this.heroImageWrapper.style.transform = `scale(${1 + easedProgress * 0.05})`;
        }

        this.ticking = false;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!prefersReducedMotion.matches) {
        window.heroExpandManager = new HeroExpandManager();
    }
});
