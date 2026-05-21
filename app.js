document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Sticky & Scroll State
    const navbar = document.getElementById('navbar');
    const scrollThreshold = 50;

    const handleScroll = () => {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once in case page loads scrolled down

    // 2. Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-btn');

    const toggleMobileNav = () => {
        mobileToggle.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    const closeMobileNav = () => {
        mobileToggle.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    mobileToggle.addEventListener('click', toggleMobileNav);
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    // Close mobile nav when clicking outside links or toggle (on the overlay background)
    mobileOverlay.addEventListener('click', (e) => {
        if (e.target === mobileOverlay) {
            closeMobileNav();
        }
    });

    // 3. Navigation Links Active State tracking on Scroll
    const sections = document.querySelectorAll('section, footer');
    const navLinks = document.querySelectorAll('.nav-link');

    const updateActiveLink = () => {
        let currentSectionId = 'hero';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            // Trigger active state slightly before section enters viewport center
            if (window.scrollY >= sectionTop - 150) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    // 4. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve once revealed to keep layout performant
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 5. Interactive Menu Filtering with Animations
    const menuTabs = document.querySelectorAll('.menu-tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    const menuGrid = document.getElementById('menu-grid');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs
            menuTabs.forEach(btn => btn.classList.remove('active'));
            // Add active to current
            tab.classList.add('active');

            const category = tab.getAttribute('data-category');

            // Apply fade-out animation first
            menuGrid.style.opacity = '0';
            menuGrid.style.transform = 'translateY(10px)';

            setTimeout(() => {
                menuItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    if (category === 'all' || itemCategory === category) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Apply fade-in animation
                menuGrid.style.opacity = '1';
                menuGrid.style.transform = 'translateY(0)';
            }, 300);
        });
    });

    // 6. Simulated Reservation Booking
    const resForm = document.getElementById('reservation-form');
    const submitBtn = document.getElementById('submit-reservation');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    const successPanel = document.getElementById('reservation-success');
    const resetBtn = document.getElementById('reset-res-btn');

    // Default reservation date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowString = tomorrow.toISOString().split('T')[0];
    document.getElementById('res-date').setAttribute('min', tomorrowString);
    document.getElementById('res-date').value = tomorrowString;

    resForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Retrieve form values
        const name = document.getElementById('res-name').value;
        const email = document.getElementById('res-email').value;
        const dateInput = document.getElementById('res-date').value;
        const time = document.getElementById('res-time').value;
        const guests = document.getElementById('res-guests').value;

        // Show Loading State
        btnText.classList.add('hidden');
        btnLoader.classList.remove('hidden');
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Hide Loader
            btnText.classList.remove('hidden');
            btnLoader.classList.add('hidden');
            submitBtn.disabled = false;

            // Format date for success summary
            const dateObj = new Date(dateInput);
            const options = { month: 'long', day: 'numeric', year: 'numeric' };
            const formattedDate = dateObj.toLocaleDateString('en-US', options);

            // Populate summary details
            document.getElementById('summary-name').textContent = name;
            document.getElementById('summary-email').textContent = email;
            document.getElementById('summary-date').textContent = formattedDate;
            document.getElementById('summary-time').textContent = time;
            document.getElementById('summary-guests').textContent = guests === '1' ? '1 Guest' : `${guests} Guests`;

            // Transition Form out, success panel in
            resForm.classList.add('hidden');
            successPanel.classList.remove('hidden');
        }, 1800);
    });

    resetBtn.addEventListener('click', () => {
        resForm.reset();
        // Reset date to tomorrow again
        document.getElementById('res-date').value = tomorrowString;
        
        successPanel.classList.add('hidden');
        resForm.classList.remove('hidden');
    });

    // 7. Newsletter Submission
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterToast = document.getElementById('newsletter-toast');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const input = newsletterForm.querySelector('input');
        input.disabled = true;
        newsletterForm.querySelector('button').disabled = true;

        setTimeout(() => {
            newsletterToast.classList.remove('hidden');
            newsletterToast.style.opacity = '1';
            
            setTimeout(() => {
                newsletterToast.style.opacity = '0';
                setTimeout(() => {
                    newsletterToast.classList.add('hidden');
                    input.disabled = false;
                    newsletterForm.querySelector('button').disabled = false;
                    newsletterForm.reset();
                }, 400);
            }, 4000);
        }, 800);
    });
});
