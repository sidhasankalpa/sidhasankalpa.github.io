(function () {
    const path = window.location.pathname.toLowerCase();
    let currentPage = 'home';

    if (path.includes('research')) currentPage = 'research';
    else if (path.includes('publications')) currentPage = 'publications';
    else if (path.includes('background')) currentPage = 'background';
	else if (path.includes('gallery')) currentPage = 'gallery';

    const navItems = [
        { id: 'home', label: 'Home', href: 'index.html' },
        { id: 'research', label: 'Research', href: 'research.html' },
        { id: 'publications', label: 'Publications', href: 'publications.html' },
        { id: 'background', label: 'Background', href: 'background.html' },
		{ id: 'gallery', label: 'Gallery', href: 'gallery.html' },
        { id: 'contact', label: 'Contact', href: currentPage === 'home' ? '#contact' : 'index.html#contact' }
    ];

    const desktopLinks = navItems.map(item => {
        const isActive = item.id === currentPage;
        const classes = isActive
            ? 'text-cyan-700 font-semibold px-3 py-2 rounded-md text-sm bg-cyan-50/70'
            : 'text-slate-600 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium transition';
        return `<a href="${item.href}" class="${classes}">${item.label}</a>`;
    }).join('');

    const mobileLinks = navItems.map(item => {
        const isActive = item.id === currentPage;
        const classes = isActive
            ? 'text-cyan-700 bg-cyan-50 block px-3 py-2 rounded-md text-base font-semibold'
            : 'text-slate-600 hover:text-cyan-600 block px-3 py-2 rounded-md text-base font-medium';
        return `<a href="${item.href}" class="${classes}">${item.label}</a>`;
    }).join('');

    // Inject Header
    const headerPlaceholder = document.getElementById('site-header');
    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = `
        <header id="main-header" class="bg-white/90 backdrop-blur-md sticky top-0 z-30 shadow-sm transition-transform duration-300">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-16">
                    <div class="flex-shrink-0">
                        <a href="index.html" class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Sidha Sankalpa Moharana</a>
                    </div>
                    <div class="hidden md:block">
                        <nav class="flex items-center space-x-2 lg:space-x-3">
                            ${desktopLinks}
                            <a href="/weather" class="ml-2 text-white bg-cyan-600 hover:bg-cyan-500 px-3.5 py-1.5 rounded-md text-sm font-semibold shadow-sm transition">Weather</a>
                        </nav>
                    </div>
                    <div class="md:hidden">
                        <button id="mobile-menu-button" class="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-500">
                            <span class="sr-only">Open main menu</span>
                            <svg class="h-6 w-6" id="menu-open-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
                            </svg>
                            <svg class="h-6 w-6 hidden" id="menu-close-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div class="md:hidden hidden" id="mobile-menu">
                <div class="px-3 pt-2 pb-4 space-y-1 bg-white border-t border-slate-100 shadow-md">
                    ${mobileLinks}
                    <a href="/weather" class="text-cyan-700 hover:text-cyan-800 block px-3 py-2 rounded-md text-base font-semibold">Weather</a>
                </div>
            </div>
        </header>`;
    }

    // Inject Footer & Scroll-to-Top Button
    const footerPlaceholder = document.getElementById('site-footer');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = `
        <footer class="bg-slate-900 mt-20 py-10 border-t border-slate-800">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
                <p>&copy; 2026 Sidha Sankalpa Moharana, Ph.D. All Rights Reserved.</p>
                <div class="flex flex-wrap justify-center gap-5">
                    <a href="index.html" class="hover:text-cyan-400 transition">Home</a>
                    <a href="research.html" class="hover:text-cyan-400 transition">Research</a>
                    <a href="publications.html" class="hover:text-cyan-400 transition">Publications</a>
                    <a href="background.html" class="hover:text-cyan-400 transition">Background</a>
					<a href="gallery.html" class="hover:text-cyan-400 transition">Gallery</a>
                    <a href="Assets/SSM_CV.pdf" target="_blank" rel="noopener noreferrer" class="hover:text-cyan-400 transition">CV (PDF)</a>
                </div>
            </div>
        </footer>
        <button id="scroll-to-top-btn" aria-label="Scroll to top" class="hidden fixed bottom-6 right-6 bg-cyan-600 text-white p-3 rounded-full shadow-lg hover:bg-cyan-700 focus:outline-none transition-opacity duration-300 z-30">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
            </svg>
        </button>`;
    }

    // Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuOpenIcon = document.getElementById('menu-open-icon');
    const menuCloseIcon = document.getElementById('menu-close-icon');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            menuOpenIcon.classList.toggle('hidden');
            menuCloseIcon.classList.toggle('hidden');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuOpenIcon.classList.remove('hidden');
                menuCloseIcon.classList.add('hidden');
            });
        });
    }

    // Hide Header on Scroll Down + Scroll-to-Top Visibility
    const header = document.getElementById('main-header');
    const scrollToTopBtn = document.getElementById('scroll-to-top-btn');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (header) {
            if (lastScrollY < window.scrollY && window.scrollY > 100) {
                header.classList.add('-translate-y-full');
            } else {
                header.classList.remove('-translate-y-full');
            }
        }
        lastScrollY = window.scrollY;

        if (scrollToTopBtn) {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.remove('hidden');
            } else {
                scrollToTopBtn.classList.add('hidden');
            }
        }
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();
