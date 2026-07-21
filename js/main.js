/**
 * Maleesha Nanayakkara - Portfolio Core JavaScript
 * Contains modular ES6+ clean logic for theme toggling, scroll actions,
 * interactive counters, dynamic typing effects, form validations, and modals.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Vector Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Responsive Hamburger Menu Logic
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !isExpanded);
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('mobile-active');
        });

        // Close mobile menu on links clicks
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.setAttribute('aria-expanded', 'false');
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('mobile-active');
            });
        });
    }

    // 3. Theme Toggle Switcher (Default: Dark Mode)
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Apply initial theme settings
    if (currentTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (document.body.classList.contains('dark-theme')) {
                document.body.classList.remove('dark-theme');
                document.body.classList.add('light-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.body.classList.remove('light-theme');
                document.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // 4. Hero Section Animated Typing Effect
    const typedTextSpan = document.getElementById('typed-text');
    const keywords = ['Manual Tester', 'QA Engineer', 'API Tester', 'SQL Enthusiast', 'Front-End Developer'];
    let keywordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function handleTyping() {
        if (!typedTextSpan) return;

        const currentKeyword = keywords[keywordIndex];

        if (isDeleting) {
            // Removing characters
            typedTextSpan.textContent = currentKeyword.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Speed up erasing
        } else {
            // Typing characters
            typedTextSpan.textContent = currentKeyword.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // State switching logic
        if (!isDeleting && charIndex === currentKeyword.length) {
            // Pause at complete word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            keywordIndex = (keywordIndex + 1) % keywords.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(handleTyping, typingSpeed);
    }

    if (typedTextSpan) {
        setTimeout(handleTyping, 1000);
    }

    // 5. Scroll Reveals, Active Nav Links, and Counter Actions
    const sections = document.querySelectorAll('section');
    const backToTopBtn = document.getElementById('back-to-top-btn');
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;

    // Intersection Observer for Scroll Reveals
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Apply a slight delay transition if provided
                const delay = entry.target.getAttribute('data-delay');
                if (delay) {
                    entry.target.style.transitionDelay = `${delay}ms`;
                }
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, revealOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Intersection Observer for Active Link Highlighting
    const navHighlightOptions = {
        threshold: 0.5, // Section must be 50% visible in view
        rootMargin: '-70px 0px 0px 0px' // Offset navbar height
    };

    const navHighlightObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    }, navHighlightOptions);

    sections.forEach(section => navHighlightObserver.observe(section));

    // Intersection Observer for Animated Counter Statistics
    const metricsOptions = {
        threshold: 0.8,
        rootMargin: '0px 0px -20px 0px'
    };

    const metricObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, metricsOptions);

    document.querySelectorAll('.metric-val').forEach(val => metricObserver.observe(val));

    function animateCounter(counterElement) {
        const targetValue = parseInt(counterElement.getAttribute('data-target'), 10);
        const duration = 2000; // 2 seconds total animation time
        const startTimestamp = performance.now();

        function step(timestamp) {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentValue = Math.floor(progress * targetValue);
            
            // Add custom trailing '+' or '%' indicators depending on values
            if (targetValue >= 1000) {
                counterElement.textContent = `${currentValue}+`;
            } else if (targetValue === 95) {
                counterElement.textContent = `${currentValue}%`;
            } else {
                counterElement.textContent = currentValue;
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                // Ensure target value is explicitly displayed at end
                if (targetValue >= 1000) {
                    counterElement.textContent = `${targetValue}+`;
                } else if (targetValue === 95) {
                    counterElement.textContent = `${targetValue}%`;
                } else {
                    counterElement.textContent = targetValue;
                }
            }
        }

        window.requestAnimationFrame(step);
    }

    // 6. Navigation Control & Back-To-Top Actions
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;

        // Shadow toggle on scroll
        if (scrollTop > 50) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }

        // Hide/Show navbar on scroll down/up
        if (scrollTop > 200) {
            if (scrollTop > lastScrollTop) {
                navbar.classList.add('nav-hidden');
            } else {
                navbar.classList.remove('nav-hidden');
            }
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

        // Floating action button visibility
        if (scrollTop > 500) {
            backToTopBtn.classList.add('btn-visible');
        } else {
            backToTopBtn.classList.remove('btn-visible');
        }
    }, { passive: true });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 7. Contact Form Validation Logic
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('form-toast');
    const recipientEmail = 'maleeshananayakkara80@gmail.com';

    if (contactForm) {
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const subjectInput = document.getElementById('contact-subject');
        const messageInput = document.getElementById('contact-message');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Reset validation errors
            resetValidationErrors();

            // Name verification
            if (nameInput.value.trim() === '') {
                showInputError(nameInput, 'name-error');
                isValid = false;
            }

            // Email verification
            if (emailInput.value.trim() === '') {
                showInputError(emailInput, 'email-error', 'Email is required');
                isValid = false;
            } else if (!validateEmail(emailInput.value.trim())) {
                showInputError(emailInput, 'email-error', 'Enter a valid email address');
                isValid = false;
            }

            // Subject verification
            if (subjectInput.value.trim() === '') {
                showInputError(subjectInput, 'subject-error');
                isValid = false;
            }

            // Message verification
            if (messageInput.value.trim() === '') {
                showInputError(messageInput, 'message-error');
                isValid = false;
            }

            if (isValid) {
                const submitBtn = contactForm.querySelector('.submit-btn');
                const origText = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span>Opening Email...</span> <i data-lucide="loader-2" class="animate-spin"></i>`;
                if (typeof lucide !== 'undefined') lucide.createIcons();

                const subject = `Portfolio Contact: ${subjectInput.value.trim()}`;
                const body = [
                    `Name: ${nameInput.value.trim()}`,
                    `Email: ${emailInput.value.trim()}`,
                    '',
                    'Message:',
                    messageInput.value.trim()
                ].join('\n');

                const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

                setTimeout(() => {
                    toast.className = "form-toast toast-success";
                    toast.textContent = "Your email app is opening with your message ready. Please send it to reach Maleesha.";
                    toast.style.display = "block";
                    
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = origText;
                    if (typeof lucide !== 'undefined') lucide.createIcons();

                    window.location.href = mailtoLink;

                    setTimeout(() => {
                        toast.className = "form-toast";
                        toast.style.display = "none";
                    }, 5000);
                }, 800);
            } else {
                // Error triggers
                toast.className = "form-toast toast-error";
                toast.textContent = "Please correct the highlighted input errors before submitting.";
                
                setTimeout(() => {
                    toast.className = "form-toast";
                    toast.style.display = "none";
                }, 4000);
            }
        });

        // Event listeners to clear errors on typing
        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            input.addEventListener('input', () => {
                const group = input.parentElement;
                if (group.classList.contains('invalid-input')) {
                    group.classList.remove('invalid-input');
                }
            });
        });
    }

    function showInputError(inputEl, errorId, message = null) {
        const group = inputEl.parentElement;
        group.classList.add('invalid-input');
        if (message) {
            document.getElementById(errorId).textContent = message;
        }
    }

    function resetValidationErrors() {
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('invalid-input');
        });
        toast.className = "form-toast";
        toast.style.display = "none";
    }

    function validateEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // 8. Project Mock Demonstration Modal Popup
    const demoTriggers = document.querySelectorAll('.demo-trigger');
    const demoModal = document.getElementById('demo-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalConfirmBtn = document.getElementById('modal-confirm-btn');

    if (demoTriggers && demoModal) {
        demoTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                // Extract card title to customize modal description dynamically
                const card = trigger.closest('.project-card');
                const projectTitle = card ? card.querySelector('.project-title').textContent : 'Project';
                
                document.getElementById('modal-title').textContent = `${projectTitle} Demo Sandbox`;
                demoModal.classList.add('modal-active');
                document.body.style.overflow = 'hidden'; // Lock scrolling
            });
        });

        const closeModal = () => {
            demoModal.classList.remove('modal-active');
            document.body.style.overflow = ''; // Release scroll
        };

        modalCloseBtn.addEventListener('click', closeModal);
        modalConfirmBtn.addEventListener('click', closeModal);
        
        // Close modal when clicking outside content area
        demoModal.addEventListener('click', (e) => {
            if (e.target === demoModal) {
                closeModal();
            }
        });

        // ESC key modal dismissal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && demoModal.classList.contains('modal-active')) {
                closeModal();
            }
        });
    }

    // 9. JavaScript-Powered Resume Download Handler
    // The HTML `download` attribute is blocked by Chrome when opening files via
    // the file:// protocol. This handler uses fetch + Blob to force the file-save
    // dialog reliably on both local servers and GitHub Pages.
    const downloadBtn = document.getElementById('download-btn');

    if (downloadBtn) {
        downloadBtn.addEventListener('click', async (e) => {
            e.preventDefault();

            const fileUrl = downloadBtn.getAttribute('href');
            const fileName = downloadBtn.getAttribute('download') || 'Maleesha_Nanayakkara_CV.pdf';

            // Show a brief loading state
            const originalHTML = downloadBtn.innerHTML;
            downloadBtn.innerHTML = `<span>Downloading...</span>`;
            downloadBtn.style.opacity = '0.7';
            downloadBtn.style.pointerEvents = 'none';

            try {
                // Fetch the PDF as a binary Blob
                const response = await fetch(fileUrl);

                if (!response.ok) {
                    throw new Error(`Could not fetch file: ${response.status}`);
                }

                const blob = await response.blob();

                // Create a temporary object URL and trigger click on a hidden anchor
                const blobUrl = URL.createObjectURL(blob);
                const tempLink = document.createElement('a');
                tempLink.href = blobUrl;
                tempLink.download = fileName;
                document.body.appendChild(tempLink);
                tempLink.click();

                // Clean up immediately after triggering download
                document.body.removeChild(tempLink);
                URL.revokeObjectURL(blobUrl);

            } catch (err) {
                // Fallback: open in new tab if fetch fails (e.g. strict file:// restrictions)
                console.warn('Download via fetch failed, falling back to new tab:', err);
                window.open(fileUrl, '_blank');
            } finally {
                // Restore button state
                downloadBtn.innerHTML = originalHTML;
                downloadBtn.style.opacity = '';
                downloadBtn.style.pointerEvents = '';
                if (typeof lucide !== 'undefined') lucide.createIcons();
            }
        });
    }
});
