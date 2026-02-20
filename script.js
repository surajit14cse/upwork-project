document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });

    // Mock Form Submission
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data (for prototype display)
            const formData = new FormData(contactForm);
            const name = formData.get('Full Name') || 'Leader';

            // Show success state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';

            // Simulate API delay
            setTimeout(() => {
                contactForm.innerHTML = `
                    <div class="text-center py-5 animate__animated animate__fadeIn">
                        <i class="bi bi-check-circle-fill display-1 text-gold mb-4 d-block"></i>
                        <h3 class="fw-bold mb-3">Inquiry Received, ${name.split(' ')[0]}.</h3>
                        <p class="text-muted mb-4">Our executive assistant will reach out within 24 hours to schedule your strategy session.</p>
                        <button onclick="location.reload()" class="btn btn-outline-navy px-4">Send Another Message</button>
                    </div>
                `;
            }, 1500);
        });
    }

    // Dedicated Contact Form (contact.html)
    const dedicatedForm = document.getElementById('dedicatedContactForm');
    const successMessage = document.getElementById('formSuccessMessage');

    if (dedicatedForm && successMessage) {
        dedicatedForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = dedicatedForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';

            // Simulate API delay
            setTimeout(() => {
                dedicatedForm.classList.add('d-none');
                successMessage.classList.remove('d-none');
                successMessage.classList.add('animate__animated', 'animate__fadeIn');
            }, 1500);
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
            navbar.style.padding = '0.75rem 0';
        } else {
            navbar.classList.remove('shadow-lg');
            navbar.style.padding = '1.25rem 0';
        }
    });
});
