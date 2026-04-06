// DOM Elements
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const contactForm = document.querySelector('.contact-form');
const projectCards = document.querySelectorAll('.project-card');

// Particle System
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = 100;
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 3 + 1,
                speedX: Math.random() * 2 - 1,
                speedY: Math.random() * 2 - 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Mouse interaction
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                const force = (100 - distance) / 100;
                particle.x -= (dx / distance) * force * 2;
                particle.y -= (dy / distance) * force * 2;
            }
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        // Draw connections
        this.particles.forEach((particle1, i) => {
            this.particles.slice(i + 1).forEach(particle2 => {
                const dx = particle1.x - particle2.x;
                const dy = particle1.y - particle2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle1.x, particle1.y);
                    this.ctx.lineTo(particle2.x, particle2.y);
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 150)})`;
                    this.ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize particle system
const particleCanvas = document.getElementById('particle-canvas');
if (particleCanvas) {
    new ParticleSystem(particleCanvas);
}

// Typing animation for subtitle
class TypeWriter {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }
        
        let typeSpeed = this.speed;
        
        if (this.isDeleting) {
            typeSpeed /= 2;
        }
        
        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(() => this.type(), typeSpeed);
    }
}

// Initialize typing animation
const typingElement = document.querySelector('.typing-text');
if (typingElement) {
    new TypeWriter(typingElement, [
        'Full-Stack Developer',
        'UI/UX Designer',
        'Digital Innovator',
        'Creative Problem Solver'
    ], 100);
}

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect with glassmorphism
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = 'none';
    }
});

// Active navigation link highlighting with smooth indicator
function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Advanced Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const createScrollAnimation = (element, animation, delay = 0) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px)';
    element.style.transition = `all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}s`;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    observer.observe(element);
};

// Apply animations to elements
document.addEventListener('DOMContentLoaded', () => {
    // Animate sections
    sections.forEach((section, index) => {
        createScrollAnimation(section, 'fade-in', index * 0.1);
    });

    // Animate project cards with stagger
    projectCards.forEach((card, index) => {
        createScrollAnimation(card, 'slide-in-up', index * 0.15);
    });

    // Animate skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        createScrollAnimation(item, 'slide-in-left', index * 0.05);
    });

    // Animate stats
    animateStats();
});

// Enhanced statistics animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateNumber = (element) => {
        const target = parseInt(element.textContent);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (element.textContent.includes('+')) {
                element.textContent = Math.floor(current) + '+';
            } else if (element.textContent.includes('%')) {
                element.textContent = Math.floor(current) + '%';
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => statsObserver.observe(stat));
}

// Enhanced project card interactions
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    // Add tilt effect on mouse move
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// Contact form handling with enhanced feedback
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const formObject = {};
    formData.forEach((value, key) => {
        formObject[key] = value;
    });
    
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Enhanced notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add enhanced styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 300px;
        transform: translateX(400px);
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        border-left: 4px solid ${type === 'success' ? '#10B981' : '#3B82F6'};
    `;
    
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
    `;
    
    const icon = content.querySelector('i');
    icon.style.cssText = `
        color: ${type === 'success' ? '#10B981' : '#3B82F6'};
        font-size: 18px;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: #6B7280;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        transition: all 0.2s;
    `;
    
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const shapes = document.querySelectorAll('.shape');
    
    if (hero && heroContent) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - scrolled / 600;
        
        // Animate floating shapes
        shapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    }
});

// Enhanced skill circles animation
function animateSkillCircles() {
    const circles = document.querySelectorAll('.circle');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                const progress = circle.style.getPropertyValue('--progress');
                
                // Animate the progress
                let currentProgress = 0;
                const targetProgress = parseInt(progress);
                const increment = targetProgress / 50;
                
                const animateProgress = () => {
                    currentProgress += increment;
                    if (currentProgress <= targetProgress) {
                        circle.style.background = `conic-gradient(#4F46E5 ${currentProgress}%, #E5E7EB ${currentProgress}% 0deg)`;
                        requestAnimationFrame(animateProgress);
                    }
                };
                
                animateProgress();
                skillObserver.unobserve(circle);
            }
        });
    }, { threshold: 0.5 });
    
    circles.forEach(circle => skillObserver.observe(circle));
}

document.addEventListener('DOMContentLoaded', animateSkillCircles);

// Performance optimization - Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
window.addEventListener('scroll', debounce(updateActiveNavLink, 10));

// Enhanced button functionality
function makeButtonsFunctional() {
    // Hero buttons
    const viewWorkBtn = document.querySelector('a[href="#projects"].btn-primary');
    const contactBtn = document.querySelector('a[href="#contact"].btn-secondary');
    
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showLoadingAnimation('Loading amazing projects...');
            setTimeout(() => {
                scrollToSection('projects');
                showNotification('Welcome to my projects gallery! 🚀', 'success');
            }, 1000);
        });
    }
    
    if (contactBtn) {
        contactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showLoadingAnimation('Opening contact form...');
            setTimeout(() => {
                scrollToSection('contact');
                showNotification('Ready to connect? Let\'s talk! 💬', 'info');
            }, 800);
        });
    }
    
    // Social media buttons
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const platforms = ['GitHub', 'LinkedIn', 'Twitter', 'Dribbble'];
            const urls = [
                'https://github.com',
                'https://linkedin.com',
                'https://twitter.com',
                'https://dribbble.com'
            ];
            
            showLoadingAnimation(`Opening ${platforms[index]}...`);
            setTimeout(() => {
                window.open(urls[index], '_blank');
                showNotification(`Check out my ${platforms[index]} profile! 🎨`, 'success');
            }, 600);
        });
    });
    
    // Project buttons
    const projectLinks = document.querySelectorAll('.project-link, .overlay-btn');
    projectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const isDemo = link.textContent.includes('Live Demo') || link.textContent.includes('Preview');
            const isCode = link.textContent.includes('GitHub') || link.textContent.includes('Code');
            
            if (isDemo) {
                showLoadingAnimation('Launching live demo...');
                setTimeout(() => {
                    showNotification('Demo launched! This is a preview of the amazing work. 🎯', 'success');
                    // In a real app, this would open the actual demo
                }, 1200);
            } else if (isCode) {
                showLoadingAnimation('Opening code repository...');
                setTimeout(() => {
                    window.open('https://github.com', '_blank');
                    showNotification('Code repository opened! Check out the clean code. 💻', 'success');
                }, 800);
            }
        });
    });
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const sectionNames = {
                'home': 'Welcome back to the start! 🏠',
                'about': 'Learn more about my journey! 📖',
                'projects': 'Explore my creative work! 🎨',
                'skills': 'Discover my technical expertise! 🛠️',
                'contact': 'Let\'s get in touch! 📧'
            };
            
            scrollToSection(targetId);
            showNotification(sectionNames[targetId] || 'Navigation successful! ✨', 'info');
        });
    });
    
    // Theme toggle button
    createThemeToggle();
}

function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function showLoadingAnimation(message = 'Loading...') {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <p>${message}</p>
        </div>
    `;
    
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(10px);
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const loadingContent = loadingOverlay.querySelector('.loading-content');
    loadingContent.style.cssText = `
        text-align: center;
        color: white;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;
    
    const spinner = loadingOverlay.querySelector('.loading-spinner');
    spinner.style.cssText = `
        width: 50px;
        height: 50px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top: 3px solid white;
        border-radius: 50%;
        margin: 0 auto 20px;
        animation: spin 1s linear infinite;
    `;
    
    const text = loadingOverlay.querySelector('p');
    text.style.cssText = `
        font-size: 1.1rem;
        margin: 0;
        font-weight: 500;
    `;
    
    document.body.appendChild(loadingOverlay);
    
    // Animate in
    setTimeout(() => {
        loadingOverlay.style.opacity = '1';
        loadingContent.style.transform = 'scale(1)';
    }, 10);
    
    // Auto remove after 2 seconds
    setTimeout(() => {
        loadingOverlay.style.opacity = '0';
        loadingContent.style.transform = 'scale(0.8)';
        setTimeout(() => loadingOverlay.remove(), 300);
    }, 2000);
}

function createThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-palette"></i>';
    themeToggle.setAttribute('title', 'Toggle Color Theme');
    
    themeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: var(--gradient-rainbow);
        background-size: 200% 200%;
        border: none;
        color: white;
        cursor: pointer;
        box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
        z-index: 1000;
        transition: all 0.3s ease;
        font-size: 1.3rem;
        animation: gradient-shift 3s ease infinite;
    `;
    
    themeToggle.addEventListener('mouseenter', () => {
        themeToggle.style.transform = 'scale(1.1) rotate(10deg)';
        themeToggle.style.boxShadow = '0 12px 35px rgba(99, 102, 241, 0.5)';
    });
    
    themeToggle.addEventListener('mouseleave', () => {
        themeToggle.style.transform = 'scale(1) rotate(0deg)';
        themeToggle.style.boxShadow = '0 8px 25px rgba(99, 102, 241, 0.4)';
    });
    
    const themes = [
        { name: 'rainbow', gradient: 'linear-gradient(-45deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3, #54a0ff, #5f27cd)' },
        { name: 'sunset', gradient: 'linear-gradient(-45deg, #ff6b6b, #feca57, #ff9ff3, #ff6b9d, #c44569)' },
        { name: 'ocean', gradient: 'linear-gradient(-45deg, #667eea, #764ba2, #4facfe, #00f2fe, #43e97b)' },
        { name: 'forest', gradient: 'linear-gradient(-45deg, #11998e, #38ef7d, #43e97b, #38f9d7, #30cfd0)' },
        { name: 'fire', gradient: 'linear-gradient(-45deg, #f83600, #f9d423, #ff6b6b, #ee5a24, #f79f1f)' }
    ];
    
    let currentTheme = 0;
    
    themeToggle.addEventListener('click', () => {
        currentTheme = (currentTheme + 1) % themes.length;
        const theme = themes[currentTheme];
        
        // Update CSS variables
        document.documentElement.style.setProperty('--gradient-rainbow', theme.gradient);
        
        // Add rotation animation
        themeToggle.style.transform = 'scale(1.2) rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
        
        showNotification(`Theme changed to ${theme.name}! 🎨`, 'success');
    });
    
    document.body.appendChild(themeToggle);
}

// Enhanced visual feedback and interactions
function addVisualFeedback() {
    // Add ripple effect to all clickable elements
    document.addEventListener('click', function(e) {
        const target = e.target.closest('.btn, .project-link, .overlay-btn, .nav-link, .social-link, .skill-item, .stat-item');
        if (target) {
            createRipple(e, target);
        }
    });
    
    // Add hover sound effects (visual feedback instead of actual sound)
    const interactiveElements = document.querySelectorAll('.btn, .project-link, .overlay-btn, .nav-link, .social-link');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = this.style.transform || '';
            const currentTransform = this.style.transform;
            this.style.transform = currentTransform + ' scale(1.05)';
            setTimeout(() => {
                this.style.transform = currentTransform;
            }, 200);
        });
    });
    
    // Add scroll progress indicator
    createScrollProgress();
    
    // Add cursor trail effect
    createCursorTrail();
    
    // Add page visibility effects
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            document.title = '👀 Come back to see amazing work!';
        } else {
            document.title = 'Portfolio - Creative Developer';
            showNotification('Welcome back! Ready to be impressed? ✨', 'info');
        }
    });
}

function createRipple(e, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.4);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        z-index: 1000;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: var(--gradient-rainbow);
        z-index: 10000;
        transition: width 0.1s ease;
        background-size: 200% 200%;
        animation: gradient-shift 3s ease infinite;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrollPercentage + '%';
    });
}

function createCursorTrail() {
    const trail = [];
    const trailLength = 12;
    const colors = [
        '#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', 
        '#54a0ff', '#5f27cd', '#00d2d3', '#ff9ff3',
        '#feca57', '#ff6b6b', '#48dbfb', '#54a0ff'
    ];
    
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail-dot';
        dot.style.cssText = `
            position: fixed;
            width: ${12 - i * 0.5}px;
            height: ${12 - i * 0.5}px;
            background: linear-gradient(135deg, ${colors[i]}, ${colors[(i + 1) % colors.length]});
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: ${1 - (i / trailLength)};
            transform: scale(${1 - (i / trailLength) * 0.5});
            transition: all 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 0 ${10 + i * 2}px ${colors[i]};
            filter: blur(${i * 0.3}px);
        `;
        document.body.appendChild(dot);
        trail.push(dot);
    }
    
    let mouseX = 0, mouseY = 0;
    let trailX = [], trailY = [];
    
    for (let i = 0; i < trailLength; i++) {
        trailX[i] = 0;
        trailY[i] = 0;
    }
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create colorful particles on mouse move
        if (Math.random() > 0.9) {
            createMouseParticle(mouseX, mouseY);
        }
    });
    
    function animateTrail() {
        trailX[0] = mouseX;
        trailY[0] = mouseY;
        
        for (let i = 1; i < trailLength; i++) {
            const ease = 0.3 + (i * 0.02);
            trailX[i] += (trailX[i - 1] - trailX[i]) * ease;
            trailY[i] += (trailY[i - 1] - trailY[i]) * ease;
            
            trail[i].style.left = trailX[i] - (12 - i * 0.5) / 2 + 'px';
            trail[i].style.top = trailY[i] - (12 - i * 0.5) / 2 + 'px';
        }
        
        requestAnimationFrame(animateTrail);
    }
    
    animateTrail();
}

function createMouseParticle(x, y) {
    const particle = document.createElement('div');
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 6 + 2;
    
    particle.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        z-index: 9998;
        opacity: 0.8;
        box-shadow: 0 0 10px ${color};
        animation: particleFade 1s ease-out forwards;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 1000);
}

// Add particle fade animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFade {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.8;
        }
        100% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Add keyboard navigation
function addKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Press 'h' for home, 'a' for about, 'p' for projects, 's' for skills, 'c' for contact
        const keyMap = {
            'h': 'home',
            'a': 'about',
            'p': 'projects',
            's': 'skills',
            'c': 'contact'
        };
        
        if (keyMap[e.key.toLowerCase()]) {
            e.preventDefault();
            scrollToSection(keyMap[e.key.toLowerCase()]);
            showNotification(`Navigated to ${keyMap[e.key.toLowerCase()]} section! 📍`, 'info');
        }
        
        // Press 't' to toggle theme
        if (e.key.toLowerCase() === 't') {
            const themeToggle = document.querySelector('.theme-toggle');
            if (themeToggle) {
                themeToggle.click();
            }
        }
        
        // Press 'Escape' to go to top
        if (e.key === 'Escape') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            showNotification('Back to top! ⬆️', 'info');
        }
    });
}

// Add touch gestures for mobile
function addTouchGestures() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            const sections = ['home', 'about', 'projects', 'skills', 'contact'];
            const currentSection = getCurrentSection();
            const currentIndex = sections.indexOf(currentSection);
            
            if (diff > 0 && currentIndex < sections.length - 1) {
                // Swipe left - next section
                scrollToSection(sections[currentIndex + 1]);
                showNotification(`Swiped to ${sections[currentIndex + 1]}! 👉`, 'info');
            } else if (diff < 0 && currentIndex > 0) {
                // Swipe right - previous section
                scrollToSection(sections[currentIndex - 1]);
                showNotification(`Swiped to ${sections[currentIndex - 1]}! 👈`, 'info');
            }
        }
    }
}

function getCurrentSection() {
    const scrollPosition = window.scrollY + 100;
    const sections = document.querySelectorAll('section');
    
    for (let section of sections) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            return section.getAttribute('id');
        }
    }
    
    return 'home';
}

// Add Easter eggs
function createMagic() {
    return '✨ Ruth\'s Amazing Projects ✨';
}

function addEasterEggs() {
    let konamiCode = [];
    const secretCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === secretCode.join(',')) {
            activateEasterEgg();
        }
    });
}

function activateEasterEgg() {
    // Create confetti effect
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${getRandomColor()};
            left: ${Math.random() * 100}%;
            top: -10px;
            opacity: 0.8;
            transform: rotate(${Math.random() * 360}deg);
            animation: fall ${2 + Math.random() * 2}s linear;
            z-index: 10000;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 4000);
    }
    
    showNotification('🎉 Ruth found the Easter egg! You\'re awesome! 🎊', 'success');
    
    // Add fall animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function getRandomColor() {
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9ff3', '#feca57'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Additional interactive effects
function addInteractiveEffects() {
    // Add magnetic effect to buttons
    addMagneticEffect();
    
    // Add parallax mouse effect
    addParallaxMouseEffect();
    
    // Add floating particles
    createFloatingParticles();
    
    // Add interactive hover cards
    enhanceHoverEffects();
    
    // Add sound visual feedback
    addSoundVisualFeedback();
}

function addMagneticEffect() {
    const magneticElements = document.querySelectorAll('.btn, .project-card, .skill-item, .stat-item');
    
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const distance = Math.sqrt(x * x + y * y);
            const maxDistance = 100;
            const force = Math.max(0, 1 - distance / maxDistance);
            
            const moveX = x * force * 0.3;
            const moveY = y * force * 0.3;
            
            element.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + force * 0.05})`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = '';
        });
    });
}

function addParallaxMouseEffect() {
    const parallaxElements = document.querySelectorAll('.floating-shapes .shape, .floating-icons .icon-item');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const x = mouseX * speed * 50;
            const y = mouseY * speed * 50;
            
            element.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'floating-particles-container';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        const size = Math.random() * 4 + 2;
        const color = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'][Math.floor(Math.random() * 6)];
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5 + 0.3};
            animation: float-particle ${10 + Math.random() * 20}s linear infinite;
            box-shadow: 0 0 ${size * 2}px ${color};
        `;
        
        particleContainer.appendChild(particle);
    }
    
    document.body.appendChild(particleContainer);
    
    // Add particle animation
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes float-particle {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);
}

function enhanceHoverEffects() {
    // Enhanced project card hover effects with impressive pop-up animations
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        // Add entrance animation with stagger
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.addEventListener('mouseenter', function() {
            // Add impressive glow effect
            this.style.boxShadow = '0 50px 100px rgba(99, 102, 241, 0.4), 0 0 80px rgba(139, 92, 246, 0.3), 0 0 120px rgba(236, 72, 153, 0.2)';
            this.style.zIndex = '1000';
            
            // Add floating effect to overlay
            const overlay = this.querySelector('.project-overlay');
            if (overlay) {
                overlay.style.transform = 'translateY(-30px) scale(1.1)';
            }
            
            // Animate tech tags with stagger
            const techTags = this.querySelectorAll('.project-tech span');
            techTags.forEach((tag, i) => {
                setTimeout(() => {
                    tag.style.transform = 'translateY(-5px) scale(1.2) rotate(5deg)';
                    tag.style.background = 'rgba(255, 255, 255, 0.3)';
                }, i * 100);
            });
            
            // Animate feature items
            const featureItems = this.querySelectorAll('.feature-item');
            featureItems.forEach((item, i) => {
                setTimeout(() => {
                    item.style.transform = 'translateX(10px) scale(1.1)';
                    item.style.background = 'rgba(99, 102, 241, 0.2)';
                }, i * 50);
            });
            
            // Animate stats
            const stats = this.querySelectorAll('.stat');
            stats.forEach((stat, i) => {
                setTimeout(() => {
                    stat.style.transform = 'scale(1.2) rotate(2deg)';
                }, i * 100);
            });
            
            // Create particle burst effect
            createParticleBurst(this);
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
            this.style.zIndex = '';
            
            const overlay = this.querySelector('.project-overlay');
            if (overlay) {
                overlay.style.transform = '';
            }
            
            // Reset tech tags
            const techTags = this.querySelectorAll('.project-tech span');
            techTags.forEach(tag => {
                tag.style.transform = '';
                tag.style.background = '';
            });
            
            // Reset feature items
            const featureItems = this.querySelectorAll('.feature-item');
            featureItems.forEach(item => {
                item.style.transform = '';
                item.style.background = '';
            });
            
            // Reset stats
            const stats = this.querySelectorAll('.stat');
            stats.forEach(stat => {
                stat.style.transform = '';
            });
        });
        
        // Add impressive 3D tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-25px) scale(1.05)`;
            
            // Add dynamic glow based on mouse position
            const glowIntensity = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)) / Math.max(centerX, centerY);
            this.style.boxShadow = `
                0 50px 100px rgba(99, 102, 241, ${0.4 + glowIntensity * 0.2}), 
                0 0 80px rgba(139, 92, 246, ${0.3 + glowIntensity * 0.2}), 
                0 0 120px rgba(236, 72, 153, ${0.2 + glowIntensity * 0.2})
            `;
        });
        
        // Add click effect with impressive animation
        card.addEventListener('click', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(-30px) scale(1.08)';
            this.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            setTimeout(() => {
                this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(-25px) scale(1.05)';
            }, 150);
            
            // Create explosion effect
            createExplosionEffect(e.clientX, e.clientY);
        });
    });
    
    // Enhanced skill item interactions
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('click', function() {
            // Create impressive ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 100%;
                height: 100%;
                background: radial-gradient(circle, rgba(255, 255, 255, 0.8), transparent);
                border-radius: 50%;
                transform: translate(-50%, -50%) scale(0);
                animation: skill-ripple 0.8s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 800);
            
            // Add floating particles
            createFloatingParticles(this);
            
            // Show notification with animation
            const skillName = this.querySelector('span').textContent;
            showNotification(`${skillName} skill activated! 🚀`, 'success');
        });
    });
    
    // Add skill ripple animation
    const skillRippleStyle = document.createElement('style');
    skillRippleStyle.textContent = `
        @keyframes skill-ripple {
            to {
                transform: translate(-50%, -50%) scale(3);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(skillRippleStyle);
}

function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    const particles = 15;
    
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        const color = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'][Math.floor(Math.random() * 6)];
        const size = Math.random() * 6 + 2;
        const angle = (Math.PI * 2 * i) / particles;
        const velocity = Math.random() * 100 + 50;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            pointer-events: none;
            z-index: 10000;
            opacity: 1;
            box-shadow: 0 0 ${size * 2}px ${color};
        `;
        
        document.body.appendChild(particle);
        
        // Animate particle burst
        const duration = 1000;
        const startTime = Date.now();
        
        function animateParticle() {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                const x = Math.cos(angle) * velocity * progress;
                const y = Math.sin(angle) * velocity * progress + (progress * progress * 100);
                const opacity = 1 - progress;
                
                particle.style.transform = `translate(${x}px, ${y}px) scale(${1 - progress * 0.5})`;
                particle.style.opacity = opacity;
                
                requestAnimationFrame(animateParticle);
            } else {
                particle.remove();
            }
        }
        
        requestAnimationFrame(animateParticle);
    }
}

function createExplosionEffect(x, y) {
    const explosion = document.createElement('div');
    explosion.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, #ff6b6b, #feca57, #48dbfb);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 10000;
    `;
    
    document.body.appendChild(explosion);
    
    // Animate explosion
    let scale = 1;
    let opacity = 1;
    
    function animateExplosion() {
        scale += 5;
        opacity -= 0.05;
        
        explosion.style.transform = `translate(-50%, -50%) scale(${scale})`;
        explosion.style.opacity = opacity;
        
        if (opacity > 0) {
            requestAnimationFrame(animateExplosion);
        } else {
            explosion.remove();
        }
    }
    
    requestAnimationFrame(animateExplosion);
}

function createFloatingParticles(element) {
    const rect = element.getBoundingClientRect();
    const particles = 8;
    
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        const color = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3'][Math.floor(Math.random() * 4)];
        const size = Math.random() * 4 + 2;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.8;
            box-shadow: 0 0 ${size * 2}px ${color};
        `;
        
        document.body.appendChild(particle);
        
        // Animate floating particles
        const angle = (Math.PI * 2 * i) / particles;
        const velocity = Math.random() * 50 + 30;
        const duration = 2000;
        const startTime = Date.now();
        
        function animateFloatingParticle() {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                const x = Math.cos(angle) * velocity * progress;
                const y = Math.sin(angle) * velocity * progress - (progress * progress * 100);
                const opacity = 0.8 * (1 - progress);
                
                particle.style.transform = `translate(${x}px, ${y}px) scale(${1 - progress * 0.3})`;
                particle.style.opacity = opacity;
                
                requestAnimationFrame(animateFloatingParticle);
            } else {
                particle.remove();
            }
        }
        
        requestAnimationFrame(animateFloatingParticle);
    }
}

function addSoundVisualFeedback() {
    // Create visual sound waves when clicking
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn, .project-link, .overlay-btn, .nav-link, .social-link')) {
            createSoundWave(e.clientX, e.clientY);
        }
    });
}

function createSoundWave(x, y) {
    const wave = document.createElement('div');
    wave.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 20px;
        height: 20px;
        border: 2px solid #54a0ff;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: sound-wave 0.8s ease-out;
        pointer-events: none;
        z-index: 10000;
    `;
    
    document.body.appendChild(wave);
    setTimeout(() => wave.remove(), 800);
    
    // Add sound wave animation
    if (!document.querySelector('#sound-wave-style')) {
        const style = document.createElement('style');
        style.id = 'sound-wave-style';
        style.textContent = `
            @keyframes sound-wave {
                to {
                    width: 100px;
                    height: 100px;
                    border-color: transparent;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Add more visual complexity
function addVisualComplexity() {
    // Add animated background patterns
    createBackgroundPatterns();
    
    // Add floating badges
    createFloatingBadges();
    
    // Add interactive background elements
    createInteractiveBackground();
}

function createBackgroundPatterns() {
    const patternContainer = document.createElement('div');
    patternContainer.className = 'background-patterns';
    patternContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        opacity: 0.1;
    `;
    
    // Create geometric patterns
    for (let i = 0; i < 15; i++) {
        const pattern = document.createElement('div');
        const shape = Math.random() > 0.5 ? 'circle' : 'square';
        const size = Math.random() * 100 + 50;
        
        pattern.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            border-radius: ${shape === 'circle' ? '50%' : '10px'};
            animation: float-pattern ${20 + Math.random() * 10}s ease-in-out infinite;
            opacity: ${Math.random() * 0.3 + 0.1};
        `;
        
        patternContainer.appendChild(pattern);
    }
    
    document.body.appendChild(patternContainer);
    
    // Add pattern animation
    const patternStyle = document.createElement('style');
    patternStyle.textContent = `
        @keyframes float-pattern {
            0%, 100% { 
                transform: translate(0, 0) rotate(0deg) scale(1); 
            }
            33% { 
                transform: translate(30px, -30px) rotate(120deg) scale(1.1); 
            }
            66% { 
                transform: translate(-20px, 20px) rotate(240deg) scale(0.9); 
            }
        }
    `;
    document.head.appendChild(patternStyle);
}

function createFloatingBadges() {
    const badges = [
        { text: 'React', color: '#61dafb' },
        { text: 'Vue', color: '#41b883' },
        { text: 'Node', color: '#3399ff' },
        { text: 'CSS', color: '#f7df1e' },
        { text: 'JS', color: '#ff6348' }
    ];
    
    badges.forEach((badge, index) => {
        const badgeElement = document.createElement('div');
        badgeElement.className = 'floating-badge';
        badgeElement.textContent = badge.text;
        badgeElement.style.cssText = `
            position: fixed;
            top: ${20 + (index * 80)}px;
            right: -100px;
            background: ${badge.color};
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 0.9rem;
            box-shadow: 0 4px 15px ${badge.color}40;
            animation: slide-badge ${10 + index * 2}s ease-in-out infinite;
            z-index: 100;
            transition: all 0.3s ease;
        `;
        
        badgeElement.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.boxShadow = `0 8px 25px ${badge.color}60`;
        });
        
        badgeElement.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = `0 4px 15px ${badge.color}40`;
        });
        
        document.body.appendChild(badgeElement);
    });
    
    // Add badge animation
    const badgeStyle = document.createElement('style');
    badgeStyle.textContent = `
        @keyframes slide-badge {
            0%, 100% { right: -100px; }
            50% { right: 100px; }
        }
    `;
    document.head.appendChild(badgeStyle);
}

function createInteractiveBackground() {
    // Create interactive gradient orbs
    const orbContainer = document.createElement('div');
    orbContainer.className = 'interactive-orbs';
    orbContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
    `;
    
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];
    
    for (let i = 0; i < 6; i++) {
        const orb = document.createElement('div');
        orb.style.cssText = `
            position: absolute;
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, ${colors[i]}40, transparent 70%);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-orb ${15 + i * 2}s ease-in-out infinite;
            filter: blur(20px);
        `;
        
        orbContainer.appendChild(orb);
    }
    
    document.body.appendChild(orbContainer);
    
    // Add orb animation
    const orbStyle = document.createElement('style');
    orbStyle.textContent = `
        @keyframes float-orb {
            0%, 100% { 
                transform: translate(0, 0) scale(1); 
                opacity: 0.3;
            }
            50% { 
                transform: translate(50px, -50px) scale(1.2); 
                opacity: 0.6;
            }
        }
    `;
    document.head.appendChild(orbStyle);
}

// Initialize all enhanced interactions
document.addEventListener('DOMContentLoaded', () => {
    addVisualFeedback();
    addKeyboardNavigation();
    addTouchGestures();
    addEasterEggs();
    addInteractiveEffects();
    addVisualComplexity();
    
    // Make sure cursor trail is initialized
    createCursorTrail();
    
    console.log('🚀 Enhanced interactions loaded! Try keyboard shortcuts: H, A, P, S, C, T, Escape');
    console.log('🎮 Mobile users: Try swiping left/right!');
    console.log('🥚 Secret: Try the Konami code! ↑↑↓↓←→←→BA');
    console.log('🎨 Enhanced visual effects loaded!');
    console.log('✨ Interactive elements activated!');
});
