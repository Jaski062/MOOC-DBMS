// JavaScript for MOOC DBMS Front-end

document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation
    document.body.classList.add('loading');

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Login functionality with animation
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Add loading state
            const submitBtn = this.querySelector('.btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;

            // Simulate login delay
            setTimeout(() => {
                if (username && password) {
                    // Success animation
                    submitBtn.textContent = '✓ Success!';
                    submitBtn.style.background = '#27ae60';
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1000);
                } else {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    alert('Please enter both username and password.');
                    // Shake animation
                    loginForm.classList.add('shake');
                    setTimeout(() => loginForm.classList.remove('shake'), 500);
                }
            }, 1500);
        });
    }

    // Enrollment form with animation
    const enrollmentForm = document.getElementById('enrollmentForm');
    if (enrollmentForm) {
        enrollmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const course = document.getElementById('course').value;
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            if (course && name && email) {
                // Success animation
                const submitBtn = this.querySelector('.btn');
                submitBtn.textContent = '✓ Enrolled!';
                submitBtn.style.background = '#27ae60';
                setTimeout(() => {
                    alert(`Enrollment successful for ${course}!`);
                    this.reset();
                    submitBtn.textContent = 'Enroll Now';
                    submitBtn.style.background = '';
                }, 2000);
            } else {
                alert('Please fill in all fields.');
                // Shake animation
                enrollmentForm.classList.add('shake');
                setTimeout(() => enrollmentForm.classList.remove('shake'), 500);
            }
        });
    }

    // Register form with animation
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('regUsername').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;

            if (username && email && password) {
                // Success animation
                const submitBtn = this.querySelector('.btn');
                submitBtn.textContent = '✓ Registered!';
                submitBtn.style.background = '#27ae60';
                setTimeout(() => {
                    alert('Registration successful! Please login.');
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                alert('Please fill in all fields.');
                // Shake animation
                registerForm.classList.add('shake');
                setTimeout(() => registerForm.classList.remove('shake'), 500);
            }
        });
    }

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logged out successfully!');
                window.location.href = 'login.html';
            }
        });
    }

    // Add hover effects to cards
    const cards = document.querySelectorAll('.card, .course-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add stagger animation to cards on page load
    const cardElements = document.querySelectorAll('.card, .course-card');
    cardElements.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Add input focus effects
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });

    // Add scroll-based animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.card, .course-card, .login-form, .register-form, .enrollment-form').forEach(el => {
        observer.observe(el);
    });
});