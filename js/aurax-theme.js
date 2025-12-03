(function() {
    'use strict';
    
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;
    
    const currentTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    function hideLoader() {
        const loader = document.getElementById('loader-wrapper');
        if (loader) {
            loader.style.display = 'none';
        }
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hideLoader);
    } else {
        hideLoader();
    }
    
    window.addEventListener('load', function() {
        const lazyLoadElements = document.querySelectorAll('.lazy-load');
        if (lazyLoadElements.length > 0 && 'IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const element = entry.target;
                        element.classList.add('loaded');
                        
                        if (element.hasAttribute('data-instagram-url')) {
                            loadInstagramEmbed(element);
                        }
                        
                        observer.unobserve(element);
                    }
                });
            }, { rootMargin: '100px' });
            
            lazyLoadElements.forEach(function(el) {
                observer.observe(el);
            });
        } else {
            lazyLoadElements.forEach(function(el) {
                el.classList.add('loaded');
                if (el.hasAttribute('data-instagram-url')) {
                    loadInstagramEmbed(el);
                }
            });
        }
        
        setTimeout(function() {
            if (typeof instgrm !== 'undefined') {
                instgrm.Embeds.process();
            } else {
                const script = document.createElement('script');
                script.src = '//www.instagram.com/embed.js';
                script.async = true;
                document.body.appendChild(script);
            }
        }, 500);
    });
    
    function loadInstagramEmbed(element) {
        const url = element.getAttribute('data-instagram-url');
        const blockquote = element.querySelector('blockquote');
        if (blockquote && !blockquote.hasAttribute('data-loaded')) {
            blockquote.setAttribute('data-loaded', 'true');
        }
    }
})();


