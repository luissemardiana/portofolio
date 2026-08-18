document.addEventListener('DOMContentLoaded', () => {
    // 0. Intro Screen Logic
    const introScreen = document.getElementById('intro-screen');
    const btnExplore = document.getElementById('btn-explore');
    
    if (introScreen && btnExplore) {
        btnExplore.addEventListener('click', () => {
            introScreen.classList.add('hidden-intro');
            document.body.classList.remove('overflow-hidden');
            
            // Remove from DOM after transition (1s)
            setTimeout(() => {
                introScreen.remove();
            }, 1000);
        });
    }


    // 1. Mobile Menu Toggle (Placeholder logic)
    const menuBtn = document.querySelector('button.md\\:hidden');
    const navLinks = document.querySelector('.md\\:flex');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('hidden');
            navLinks.classList.toggle('flex');
            navLinks.classList.toggle('flex-col');
            navLinks.classList.toggle('absolute');
            navLinks.classList.toggle('top-full');
            navLinks.classList.toggle('left-0');
            navLinks.classList.toggle('w-full');
            navLinks.classList.toggle('bg-beige-light');
            navLinks.classList.toggle('p-6');
            navLinks.classList.toggle('rounded-2xl');
            navLinks.classList.toggle('shadow-xl');
            navLinks.classList.toggle('mt-4');
        });
    }

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (navLinks && navLinks.classList.contains('absolute')) {
                    menuBtn.click();
                }
            }
        });
    });

    // 3. Navbar Shrink on Scroll
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('py-2', 'shadow-md');
            navbar.classList.remove('py-3');
        } else {
            navbar.classList.add('py-3');
            navbar.classList.remove('py-2', 'shadow-md');
        }
    });
});
