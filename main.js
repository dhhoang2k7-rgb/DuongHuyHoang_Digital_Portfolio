document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Single Page Application (SPA) Router
    // ----------------------------------------------------
    const views = document.querySelectorAll('.view');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    const router = () => {
        let hash = window.location.hash || '#intro';
        
        // Normalize hash (e.g. #intro, #exercises-anchor, #journey-anchor, #bai1...)
        const homeHashes = ['#home', '#intro', '#exercises-anchor', '#journey-anchor'];
        const validHashes = [...homeHashes, '#bai1', '#bai2', '#bai3', '#bai4', '#bai5', '#bai6'];
        if (!validHashes.includes(hash)) {
            hash = '#intro';
        }
        
        const isHome = homeHashes.includes(hash);
        const activeViewId = isHome ? 'view-home' : `view-${hash.substring(1)}`;
        
        // Deactivate all views and activate current view
        views.forEach(view => {
            if (view.id === activeViewId) {
                view.classList.add('active');
            } else {
                view.classList.remove('active');
            }
        });
        
        // Update Active Nav Link
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            let isActive = false;
            
            if (isHome) {
                if (href === hash) {
                    isActive = true;
                } else if ((hash === '#home' || hash === '#intro') && href === '#intro') {
                    isActive = true;
                } else if (hash === '#exercises-anchor' && href === '#exercises-anchor') {
                    isActive = true;
                } else if (hash === '#journey-anchor' && href === '#journey-anchor') {
                    isActive = true;
                }
            } else {
                // If on an exercise page, highlight the "Dự án" navbar link
                if (href === '#exercises-anchor') {
                    isActive = true;
                }
            }
            
            if (isActive) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Scroll handling
        if (isHome) {
            const targetId = (hash === '#home' || hash === '#intro') ? 'intro' : hash.substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                // Wait for the view transition to complete before scrolling
                setTimeout(() => {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        } else {
            // Scroll to top for detail views
            window.scrollTo(0, 0);
        }
        
        // Re-initialize slider if we are in #bai3
        if (hash === '#bai3') {
            const slider = document.querySelector('#view-bai3 .slider-container');
            if (slider && slider.goToSlide) {
                slider.goToSlide(0);
            }
        }
    };
    
    // Listen to hash changes and initial page load
    window.addEventListener('hashchange', router);
    
    // Direct link fix: change href of internal links in nav and cards
    document.querySelectorAll('a[href^="bai"]').forEach(link => {
        const file = link.getAttribute('href');
        // e.g. "bai1.html" -> "#bai1"
        const match = file.match(/^(bai\d+)\.html$/);
        if (match) {
            link.setAttribute('href', `#${match[1]}`);
        }
    });
    
    document.querySelectorAll('a[href="index.html"]').forEach(link => {
        link.setAttribute('href', '#intro');
    });

    // Run router for the first time
    router();

    // ----------------------------------------------------
    // 2. Theme Toggle (Light/Dark Mode)
    // ----------------------------------------------------
    const themeToggleBtn = document.querySelector('.theme-toggle');
    const root = document.documentElement;
    
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        root.setAttribute('data-theme', savedTheme);
        updateThemeToggleIcon(savedTheme);
    } else if (systemPrefersDark) {
        root.setAttribute('data-theme', 'dark');
        updateThemeToggleIcon('dark');
    }
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = root.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleIcon(newTheme);
        });
    }
    
    function updateThemeToggleIcon(theme) {
        if (!themeToggleBtn) return;
        if (theme === 'dark') {
            themeToggleBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
            `;
        } else {
            themeToggleBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>
            `;
        }
    }

    // ----------------------------------------------------
    // 3. Mobile Menu Toggle
    // ----------------------------------------------------
    const menuBtn = document.querySelector('.menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (menuBtn && navLinksContainer) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
        
        // Close menu on link click
        navLinksContainer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });
    }

    // ----------------------------------------------------
    // 4. Slider / Carousel Logic (Bài 3)
    // ----------------------------------------------------
    const sliders = document.querySelectorAll('.slider-container');
    
    sliders.forEach(slider => {
        const wrapper = slider.querySelector('.slider-wrapper');
        const slides = slider.querySelectorAll('.slide');
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        const dotsContainer = slider.querySelector('.slider-dots');
        
        let currentIndex = 0;
        const totalSlides = slides.length;
        
        if (totalSlides === 0) return;
        
        // Create dots
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('button');
                dot.classList.add('slider-dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            }
        }
        
        const updateDots = () => {
            if (!dotsContainer) return;
            const dots = dotsContainer.querySelectorAll('.slider-dot');
            dots.forEach((dot, idx) => {
                if (idx === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };
        
        const goToSlide = (index) => {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;
            currentIndex = index;
            wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            updateDots();
        };
        
        // Expose method to parent element so router can call it
        slider.goToSlide = goToSlide;
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
        }
    });

    // ----------------------------------------------------
    // 5. Lightbox Modal for Images
    // ----------------------------------------------------
    let lightboxImages = [];
    let activeLightboxIndex = 0;
    
    const zoomableElements = document.querySelectorAll('.gallery-item img, .slide-img-container img, .collab-card-img img, .rule-card img');
    
    if (zoomableElements.length > 0) {
        let lightboxModal = document.querySelector('.lightbox');
        if (!lightboxModal) {
            lightboxModal = document.createElement('div');
            lightboxModal.className = 'lightbox';
            lightboxModal.innerHTML = `
                <button class="lightbox-close">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>
                <button class="lightbox-nav lightbox-prev">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>
                </button>
                <img class="lightbox-content" src="" alt="Zoomed image">
                <div class="lightbox-caption"></div>
                <button class="lightbox-nav lightbox-next">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                </button>
            `;
            document.body.appendChild(lightboxModal);
        }
        
        const lightboxImg = lightboxModal.querySelector('.lightbox-content');
        const lightboxCaption = lightboxModal.querySelector('.lightbox-caption');
        const closeBtn = lightboxModal.querySelector('.lightbox-close');
        const prevBtn = lightboxModal.querySelector('.lightbox-prev');
        const nextBtn = lightboxModal.querySelector('.lightbox-next');
        
        zoomableElements.forEach((el, index) => {
            // Find parent title or caption
            let captionText = el.alt || 'Ảnh minh họa';
            const parentItem = el.closest('.gallery-item, .slide, .collab-card-img, .rule-card');
            if (parentItem) {
                const captionEl = parentItem.querySelector('.gallery-caption, .slide-caption, div');
                if (captionEl) {
                    captionText = captionEl.textContent;
                } else {
                    const titleText = parentItem.getAttribute('title');
                    if (titleText) captionText = titleText;
                }
            }
            
            lightboxImages.push({
                src: el.src,
                alt: captionText
            });
            
            el.addEventListener('click', (e) => {
                e.preventDefault();
                openLightbox(index);
            });
        });
        
        const openLightbox = (index) => {
            activeLightboxIndex = index;
            updateLightbox();
            lightboxModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        };
        
        const updateLightbox = () => {
            const currentImg = lightboxImages[activeLightboxIndex];
            lightboxImg.src = currentImg.src;
            lightboxCaption.textContent = currentImg.alt;
            
            if (lightboxImages.length <= 1) {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'none';
            } else {
                prevBtn.style.display = 'flex';
                nextBtn.style.display = 'flex';
            }
        };
        
        const closeLightbox = () => {
            lightboxModal.style.display = 'none';
            document.body.style.overflow = '';
        };
        
        const navigateLightbox = (direction) => {
            activeLightboxIndex += direction;
            if (activeLightboxIndex < 0) activeLightboxIndex = lightboxImages.length - 1;
            if (activeLightboxIndex >= lightboxImages.length) activeLightboxIndex = 0;
            updateLightbox();
        };
        
        closeBtn.addEventListener('click', closeLightbox);
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeLightbox();
        });
        
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox(-1);
        });
        
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox(1);
        });
        
        document.addEventListener('keydown', (e) => {
            if (lightboxModal.style.display === 'flex') {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') navigateLightbox(-1);
                if (e.key === 'ArrowRight') navigateLightbox(1);
            }
        });
    }

    // ----------------------------------------------------
    // 6. Search & Filter Table for Exercise 2 (AIoT bibliography)
    // ----------------------------------------------------
    const searchInput = document.getElementById('search-academic');
    const filterSelect = document.getElementById('filter-reliability');
    const academicTable = document.getElementById('academic-table');
    
    if (academicTable && (searchInput || filterSelect)) {
        const rows = academicTable.querySelectorAll('tbody tr');
        
        const filterTable = () => {
            const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
            const filterValue = filterSelect ? filterSelect.value : 'all';
            
            rows.forEach(row => {
                const textContent = row.textContent.toLowerCase();
                const reliability = row.getAttribute('data-reliability') || '';
                
                const matchesSearch = textContent.includes(searchQuery);
                const matchesFilter = filterValue === 'all' || reliability === filterValue;
                
                if (matchesSearch && matchesFilter) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        };
        
        if (searchInput) {
            searchInput.addEventListener('input', filterTable);
        }
        
        if (filterSelect) {
            filterSelect.addEventListener('change', filterTable);
        }
    }

    // ----------------------------------------------------
    // 7. Back to Top Button Logic
    // ----------------------------------------------------
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
