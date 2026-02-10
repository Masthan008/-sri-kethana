// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle Functionality
    const themeBtn = document.getElementById('theme-btn');
    const body = document.body;
    
    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        body.setAttribute('data-theme', 'dark');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    // Theme toggle click handler
    themeBtn.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    mobileMenuBtn.addEventListener('click', function() {
        nav.classList.toggle('active');
    });
    
    // Services Data
    const services = [
        {
            icon: 'fas fa-heartbeat',
            title: 'Cardiology',
            description: 'Comprehensive heart care with advanced diagnostic and treatment options for all cardiovascular conditions.'
        },
        {
            icon: 'fas fa-brain',
            title: 'Neurology',
            description: 'Expert care for neurological disorders including stroke, epilepsy, and neurodegenerative diseases.'
        },
        {
            icon: 'fas fa-bone',
            title: 'Orthopedics',
            description: 'Specialized treatment for bone and joint conditions, sports injuries, and surgical interventions.'
        },
        {
            icon: 'fas fa-baby',
            title: 'Pediatrics',
            description: 'Compassionate care for infants, children, and adolescents with a child-friendly approach.'
        },
        {
            icon: 'fas fa-female',
            title: 'Gynecology',
            description: 'Comprehensive women\'s health services including prenatal care, obstetrics, and reproductive health.'
        },
        {
            icon: 'fas fa-ambulance',
            title: 'Emergency',
            description: '24/7 emergency care with rapid response teams and state-of-the-art emergency facilities.'
        },
        {
            icon: 'fas fa-procedures',
            title: 'ICU',
            description: 'Intensive care unit with advanced life support systems and specialized critical care teams.'
        },
        {
            icon: 'fas fa-lungs',
            title: 'Pulmonology',
            description: 'Diagnosis and treatment of respiratory conditions including asthma, COPD, and lung diseases.'
        },
        {
            icon: 'fas fa-kidneys',
            title: 'Nephrology',
            description: 'Comprehensive kidney care including dialysis, transplantation, and chronic kidney disease management.'
        }
    ];
    
    // Render Services
    const servicesGrid = document.getElementById('services-grid');
    services.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card glass-card';
        serviceCard.innerHTML = `
            <i class="${service.icon}"></i>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        servicesGrid.appendChild(serviceCard);
    });
    
    // Doctors Data (30 profiles)
    const doctors = [
        { name: 'Dr. Sarah Johnson', specialty: 'Cardiology', qualification: 'MD, FACC', image: 'https://randomuser.me/api/portraits/women/1.jpg' },
        { name: 'Dr. Michael Chen', specialty: 'Neurology', qualification: 'MD, PhD', image: 'https://randomuser.me/api/portraits/men/1.jpg' },
        { name: 'Dr. Emily Wilson', specialty: 'Pediatrics', qualification: 'MD, FAAP', image: 'https://randomuser.me/api/portraits/women/2.jpg' },
        { name: 'Dr. Robert Davis', specialty: 'Orthopedics', qualification: 'MD, FAAOS', image: 'https://randomuser.me/api/portraits/men/2.jpg' },
        { name: 'Dr. Jessica Lee', specialty: 'Gynecology', qualification: 'MD, FACOG', image: 'https://randomuser.me/api/portraits/women/3.jpg' },
        { name: 'Dr. David Miller', specialty: 'Emergency Medicine', qualification: 'MD, FACEP', image: 'https://randomuser.me/api/portraits/men/3.jpg' },
        { name: 'Dr. Amanda Brown', specialty: 'Pulmonology', qualification: 'MD, FCCP', image: 'https://randomuser.me/api/portraits/women/4.jpg' },
        { name: 'Dr. Christopher Taylor', specialty: 'Nephrology', qualification: 'MD, FASN', image: 'https://randomuser.me/api/portraits/men/4.jpg' },
        { name: 'Dr. Olivia Anderson', specialty: 'Cardiology', qualification: 'MD, FACC', image: 'https://randomuser.me/api/portraits/women/5.jpg' },
        { name: 'Dr. Daniel Thomas', specialty: 'Neurology', qualification: 'MD, PhD', image: 'https://randomuser.me/api/portraits/men/5.jpg' },
        { name: 'Dr. Sophia Martinez', specialty: 'Pediatrics', qualification: 'MD, FAAP', image: 'https://randomuser.me/api/portraits/women/6.jpg' },
        { name: 'Dr. Matthew Hernandez', specialty: 'Orthopedics', qualification: 'MD, FAAOS', image: 'https://randomuser.me/api/portraits/men/6.jpg' },
        { name: 'Dr. Isabella Lopez', specialty: 'Gynecology', qualification: 'MD, FACOG', image: 'https://randomuser.me/api/portraits/women/7.jpg' },
        { name: 'Dr. James Gonzalez', specialty: 'Emergency Medicine', qualification: 'MD, FACEP', image: 'https://randomuser.me/api/portraits/men/7.jpg' },
        { name: 'Dr. Ava Wilson', specialty: 'Pulmonology', qualification: 'MD, FCCP', image: 'https://randomuser.me/api/portraits/women/8.jpg' },
        { name: 'Dr. Benjamin Moore', specialty: 'Nephrology', qualification: 'MD, FASN', image: 'https://randomuser.me/api/portraits/men/8.jpg' },
        { name: 'Dr. Mia Taylor', specialty: 'Cardiology', qualification: 'MD, FACC', image: 'https://randomuser.me/api/portraits/women/9.jpg' },
        { name: 'Dr. Samuel Lee', specialty: 'Neurology', qualification: 'MD, PhD', image: 'https://randomuser.me/api/portraits/men/9.jpg' },
        { name: 'Dr. Charlotte Davis', specialty: 'Pediatrics', qualification: 'MD, FAAP', image: 'https://randomuser.me/api/portraits/women/10.jpg' },
        { name: 'Dr. Alexander Martin', specialty: 'Orthopedics', qualification: 'MD, FAAOS', image: 'https://randomuser.me/api/portraits/men/10.jpg' },
        { name: 'Dr. Amelia Garcia', specialty: 'Gynecology', qualification: 'MD, FACOG', image: 'https://randomuser.me/api/portraits/women/11.jpg' },
        { name: 'Dr. William Rodriguez', specialty: 'Emergency Medicine', qualification: 'MD, FACEP', image: 'https://randomuser.me/api/portraits/men/11.jpg' },
        { name: 'Dr. Harper Martinez', specialty: 'Pulmonology', qualification: 'MD, FCCP', image: 'https://randomuser.me/api/portraits/women/12.jpg' },
        { name: 'Dr. Henry Wilson', specialty: 'Nephrology', qualification: 'MD, FASN', image: 'https://randomuser.me/api/portraits/men/12.jpg' },
        { name: 'Dr. Evelyn Thompson', specialty: 'Cardiology', qualification: 'MD, FACC', image: 'https://randomuser.me/api/portraits/women/13.jpg' },
        { name: 'Dr. Jack Anderson', specialty: 'Neurology', qualification: 'MD, PhD', image: 'https://randomuser.me/api/portraits/men/13.jpg' },
        { name: 'Dr. Abigail Thomas', specialty: 'Pediatrics', qualification: 'MD, FAAP', image: 'https://randomuser.me/api/portraits/women/14.jpg' },
        { name: 'Dr. Daniel Jackson', specialty: 'Orthopedics', qualification: 'MD, FAAOS', image: 'https://randomuser.me/api/portraits/men/14.jpg' },
        { name: 'Dr. Victoria White', specialty: 'Gynecology', qualification: 'MD, FACOG', image: 'https://randomuser.me/api/portraits/women/15.jpg' },
        { name: 'Dr. Lucas Harris', specialty: 'Emergency Medicine', qualification: 'MD, FACEP', image: 'https://randomuser.me/api/portraits/men/15.jpg' },
        { name: 'Dr. Grace Clark', specialty: 'Pulmonology', qualification: 'MD, FCCP', image: 'https://randomuser.me/api/portraits/women/16.jpg' },
        { name: 'Dr. Owen Lewis', specialty: 'Nephrology', qualification: 'MD, FASN', image: 'https://randomuser.me/api/portraits/men/16.jpg' }
    ];
    
    // Render Doctors
    const doctorsGrid = document.getElementById('doctors-grid');
    doctors.forEach(doctor => {
        const doctorCard = document.createElement('div');
        doctorCard.className = 'doctor-card';
        doctorCard.innerHTML = `
            <div class="doctor-card-inner">
                <div class="doctor-card-front">
                    <img src="${doctor.image}" alt="${doctor.name}" class="doctor-image">
                    <h3 class="doctor-name">${doctor.name}</h3>
                    <p class="doctor-specialty">${doctor.specialty}</p>
                </div>
                <div class="doctor-card-back">
                    <h3 class="doctor-name">${doctor.name}</h3>
                    <p class="doctor-specialty">${doctor.specialty}</p>
                    <p class="doctor-qualification">${doctor.qualification}</p>
                    <button class="book-btn">Book Appointment</button>
                </div>
            </div>
        `;
        doctorsGrid.appendChild(doctorCard);
    });
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            item.classList.toggle('active');
        });
    });
    
    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero Section Animation
    gsap.from('.hero-content', {
        duration: 1.5,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-content h2', {
        duration: 2,
        scale: 0.8,
        opacity: 0,
        delay: 0.5,
        ease: 'elastic.out(1, 0.5)'
    });
    
    // Section Animations on Scroll
    gsap.utils.toArray('section').forEach((section, i) => {
        if (i > 0) { // Skip hero section
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power2.out'
            });
        }
    });
    
    // Service Cards Animation
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '.services-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'back.out(1.7)'
    });
    
    // Doctor Cards Animation
    gsap.from('.doctor-card', {
        scrollTrigger: {
            trigger: '.doctors-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'back.out(1.7)'
    });
    
    // Testimonial Cards Animation
    gsap.from('.testimonial-card', {
        scrollTrigger: {
            trigger: '.testimonials-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power2.out'
    });
    
    // Vanilla Tilt for Doctor Cards
    VanillaTilt.init(document.querySelectorAll(".doctor-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2
    });
    
    // Liquid Canvas Animation (Simple Water Effect)
    const canvas = document.getElementById('liquid-canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    // Create water droplets
    const droplets = [];
    const dropletCount = 20;
    
    function createDroplets() {
        for (let i = 0; i < dropletCount; i++) {
            droplets.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 5 + 2,
                speedX: Math.random() * 2 - 1,
                speedY: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }
    
    function drawDroplets() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, 'rgba(0, 105, 148, 0.1)');
        gradient.addColorStop(1, 'rgba(0, 188, 212, 0.1)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw droplets
        droplets.forEach(droplet => {
            ctx.beginPath();
            ctx.arc(droplet.x, droplet.y, droplet.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 188, 212, ${droplet.opacity})`;
            ctx.fill();
            
            // Update position
            droplet.x += droplet.speedX;
            droplet.y += droplet.speedY;
            
            // Bounce off edges
            if (droplet.x <= 0 || droplet.x >= canvas.width) {
                droplet.speedX *= -1;
            }
            
            if (droplet.y <= 0 || droplet.y >= canvas.height) {
                droplet.speedY *= -1;
            }
        });
        
        requestAnimationFrame(drawDroplets);
    }
    
    createDroplets();
    drawDroplets();
    
    // Form Submission
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});