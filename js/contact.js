// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showStatus('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showStatus('Please enter a valid email address.', 'error');
            return;
        }
        
        // Show loading status
        showStatus('Sending your message...', 'loading');
        
        // Simulate form submission (replace with actual backend integration)
        setTimeout(() => {
            // In a real implementation, you would send this data to a backend service
            // For now, we'll simulate a successful submission
            console.log('Form submission:', { name, email, subject, message });
            
            showStatus('Thank you for your message! I\'ll get back to you within 24-48 hours.', 'success');
            contactForm.reset();
            
            // In a real implementation, you would integrate with:
            // - Email service (EmailJS, Formspree, Netlify Forms)
            // - Backend API
            // - Database for storing messages
            // - Notification system
            
        }, 2000);
    });
    
    function showStatus(message, type) {
        formStatus.innerHTML = message;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        }
    }
    
    // Add input field animations
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
    });
});