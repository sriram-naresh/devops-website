// ========== Navigation Smooth Scrolling ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== CTA Button Click ==========
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
    });
}

// ========== Enroll Button Click ==========
document.querySelectorAll('.enroll-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Check if this button has an onclick handler (for course navigation)
        if (this.onclick) return;
        
        const loggedInUser = localStorage.getItem('loggedInUser');
        if (!loggedInUser) {
            alert('Please log in to enroll in courses.');
            window.location.href = 'login.html';
            return;
        }
        
        const courseName = this.parentElement.querySelector('h3').textContent;
        alert(`You've enrolled in: ${courseName}\n\nCheck your email for course details!`);
    });
});

// ========== Contact Form Submission ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const form = this;
        const formData = new FormData(form);
        
        // Show success message
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Message Sent! ✓';
        submitBtn.style.background = '#10b981';
        
        // Reset after 2 seconds
        setTimeout(() => {
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.style.background = 'white';
        }, 2000);
    });
}

// ========== Resource Link Clicks ==========
document.querySelectorAll('.resource-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const resourceType = this.parentElement.querySelector('h3').textContent;
        alert(`Opening ${resourceType}...\n\nIn a real application, this would navigate to the resource.`);
    });
});

// ========== Scroll Animation for Cards ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe course cards and resource cards
document.querySelectorAll('.course-card, .resource-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ========== Navbar Background on Scroll ==========
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ========== Tool Items Hover Effect ==========
document.querySelectorAll('.tool-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.08) rotateY(5deg)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// ========== Simple Client-side Login Handling ==========
// Default credentials for demo
const DEFAULT_CREDENTIALS = {
    email: 'admin@example.com',
    password: 'admin123'
};

try {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        console.log('Login form found, attaching event listener...');
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Login form submitted');
            const form = e.target;
            const email = form.email.value.trim();
            const password = form.password.value.trim();

            console.log('Email:', email, 'Password length:', password.length);

            // Validate credentials
            if (email === DEFAULT_CREDENTIALS.email && password === DEFAULT_CREDENTIALS.password) {
                // Valid credentials
                console.log('Credentials valid, logging in...');
                localStorage.setItem('loggedInUser', email);

                const btn = form.querySelector('.login-btn');
                const original = btn.textContent;
                btn.textContent = 'Signing in...';
                btn.disabled = true;

                setTimeout(() => {
                    btn.textContent = 'Signed in ✓';
                    console.log('Redirecting to index.html');
                    window.location.href = 'index.html';
                }, 700);
            } else {
                // Invalid credentials
                console.log('Invalid credentials');
                alert(`Invalid email or password.\n\nUse:\nEmail: ${DEFAULT_CREDENTIALS.email}\nPassword: ${DEFAULT_CREDENTIALS.password}`);
            }
        });
    } else {
        console.log('Login form not found on this page');
    }
} catch (error) {
    console.error('Error in login form setup:', error);
}

// ========== Registration Form Handling ==========
try {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        console.log('Register form found, attaching event listener...');
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const form = e.target;
            const fullname = form.fullname.value.trim();
            const email = form.email.value.trim();
            const password = form.password.value.trim();
            const confirmPassword = form.confirmPassword.value.trim();

            // Validate inputs
            if (!fullname || !email || !password || !confirmPassword) {
                alert('All fields are required.');
                return;
            }

            if (password !== confirmPassword) {
                alert('Passwords do not match.');
                return;
            }

            if (password.length < 6) {
                alert('Password must be at least 6 characters.');
                return;
            }

            // Simulate saving user (in real app, this would go to a backend)
            const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            
            if (users.find(u => u.email === email)) {
                alert('Email already registered.');
                return;
            }

            users.push({ fullname, email, password });
            localStorage.setItem('registeredUsers', JSON.stringify(users));

            const btn = form.querySelector('.login-btn');
            const original = btn.textContent;
            btn.textContent = 'Account Created ✓';
            btn.disabled = true;
            btn.style.background = '#10b981';

            setTimeout(() => {
                alert(`Account created successfully!\n\nYou can now login with:\nEmail: ${email}`);
                window.location.href = 'login.html';
            }, 1000);
        });
    }
} catch (error) {
    console.error('Error in register form setup:', error);
}

// ========== Forgot Password Form Handling ==========
try {
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        console.log('Forgot password form found, attaching event listener...');
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const form = e.target;
            const email = form.email.value.trim();

            if (!email) {
                alert('Please enter your email.');
                return;
            }

            const btn = form.querySelector('.login-btn');
            const original = btn.textContent;
            btn.textContent = 'Sending email...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Email Sent ✓';
                btn.style.background = '#10b981';
                alert(`Password reset link sent to ${email}.\n\nIn a real application, check your email for reset instructions.`);
                window.location.href = 'login.html';
            }, 1500);
        });
    }
} catch (error) {
    console.error('Error in forgot password form setup:', error);
}

// Update nav Login link to Logout when signed in
function updateAuthLink() {
    const loginLink = document.querySelector('a[href="login.html"]');
    const user = localStorage.getItem('loggedInUser');
    if (!loginLink) return;

    if (user) {
        loginLink.textContent = 'Logout';
        loginLink.href = '#';
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('loggedInUser');
            location.reload();
        });
    } else {
        loginLink.textContent = 'Login';
        loginLink.href = 'login.html';
    }
}

updateAuthLink();

console.log('DevOps Tutorial Website loaded successfully! 🚀');

// ========== Infra Automation Modal ==========
const infraAutomationBtn = document.getElementById('infraAutomationBtn');
const automationModal = document.getElementById('automationModal');
const automationClose = document.getElementById('automationClose');
const terraformBtn = document.getElementById('terraformBtn');
const ansibleBtn = document.getElementById('ansibleBtn');
const cloudformationBtn = document.getElementById('cloudformationBtn');

if (infraAutomationBtn && automationModal && automationClose) {
    infraAutomationBtn.addEventListener('click', () => {
        automationModal.style.display = 'flex';
    });
    automationClose.addEventListener('click', () => {
        automationModal.style.display = 'none';
    });
    window.addEventListener('click', (e) => {
        if (e.target === automationModal) {
            automationModal.style.display = 'none';
        }
    });
}

if (terraformBtn) {
    terraformBtn.addEventListener('click', () => {
        window.location.href = 'course-iac.html';
    });
}
if (ansibleBtn) {
    ansibleBtn.addEventListener('click', () => {
        alert('Ansible automation coming soon!');
    });
}
if (cloudformationBtn) {
    cloudformationBtn.addEventListener('click', () => {
        alert('CloudFormation automation coming soon!');
    });
}
