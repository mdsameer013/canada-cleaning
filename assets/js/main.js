// Remove loading overlay
window.addEventListener('load', () => {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.5s ease';
        setTimeout(() => overlay.style.display = 'none', 500);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Scroll progress bar
    const progressBar = document.getElementById('progress');
    const updateProgress = () => {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (progressBar) progressBar.style.width = ((scrollTop / scrollHeight) * 100) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // Mobile hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            hamburger.classList.toggle('active');
        });
        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburger.classList.remove('active');
            });
        });
    }

    // Back to top button
    const backBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (backBtn) backBtn.style.display = window.scrollY > 400 ? 'flex' : 'none';
    }, { passive: true });
    if (backBtn) backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Fade-in on scroll
    const fadeElems = document.querySelectorAll('[data-fade]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => entry.target.classList.add('visible'), delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    fadeElems.forEach(el => observer.observe(el));

    // FAQ Accordion
    document.querySelectorAll('.faq-item').forEach(item => {
        const summary = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (summary && answer) {
            summary.addEventListener('click', () => {
                const isOpen = item.classList.contains('open');
                document.querySelectorAll('.faq-item').forEach(i => {
                    i.classList.remove('open');
                    i.querySelector('.faq-answer').style.maxHeight = null;
                });
                if (!isOpen) {
                    item.classList.add('open');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        }
    });

    // Image comparison slider
    const sliders = document.querySelectorAll('.comparison-slider');
    sliders.forEach(slider => {
        const handle = slider.querySelector('.slider-handle');
        const overlay = slider.querySelector('.after-img');
        let isDragging = false;

        const setSliderPos = (x) => {
            const rect = slider.getBoundingClientRect();
            let pos = ((x - rect.left) / rect.width) * 100;
            pos = Math.max(5, Math.min(95, pos));
            if (overlay) overlay.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
            if (handle) handle.style.left = pos + '%';
        };

        if (handle) {
            handle.addEventListener('mousedown', () => isDragging = true);
            handle.addEventListener('touchstart', () => isDragging = true, { passive: true });
        }
        window.addEventListener('mouseup', () => isDragging = false);
        window.addEventListener('touchend', () => isDragging = false);
        slider.addEventListener('mousemove', (e) => { if (isDragging) setSliderPos(e.clientX); });
        slider.addEventListener('touchmove', (e) => { if (isDragging) setSliderPos(e.touches[0].clientX); }, { passive: true });

        // Initialize at 50%
        if (overlay) overlay.style.clipPath = 'inset(0 50% 0 0)';
        if (handle) handle.style.left = '50%';
    });

    // Testimonials carousel
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.carousel-dot');
    const showTestimonial = (idx) => {
        testimonials.forEach((t, i) => t.classList.toggle('active', i === idx));
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };
    if (testimonials.length > 0) {
        showTestimonial(0);
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 4000);
        dots.forEach((dot, i) => dot.addEventListener('click', () => {
            currentTestimonial = i;
            showTestimonial(i);
        }));
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Stats counter animation
    const statNums = document.querySelectorAll('.stat-num');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                let count = 0;
                const step = Math.ceil(target / 60);
                const timer = setInterval(() => {
                    count = Math.min(count + step, target);
                    el.textContent = count + (el.dataset.suffix || '');
                    if (count >= target) clearInterval(timer);
                }, 25);
                statsObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    statNums.forEach(el => statsObserver.observe(el));
});
