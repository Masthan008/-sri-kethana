// ===========================
// DATA ARRAYS
// ===========================

// Services Data
const services = [
    {
        icon: 'fa-ambulance',
        title: 'Emergency Care',
        description: '24/7 emergency medical services with rapid response team and advanced life support.',
        badge: 'Available 24/7'
    },
    {
        icon: 'fa-procedures',
        title: 'Intensive Care Unit',
        description: 'State-of-the-art ICU with continuous monitoring and critical care specialists.',
        badge: 'Level 3 ICU'
    },
    {
        icon: 'fa-heartbeat',
        title: 'Cardiology',
        description: 'Comprehensive cardiac care including diagnostics, interventions, and rehabilitation.',
        badge: 'Expert Care'
    },
    {
        icon: 'fa-brain',
        title: 'Neurology',
        description: 'Advanced neurological diagnostics and treatment for brain and nervous system disorders.',
        badge: 'Specialized'
    },
    {
        icon: 'fa-bone',
        title: 'Orthopedics',
        description: 'Complete orthopedic care including joint replacement and sports medicine.',
        badge: 'Latest Tech'
    },
    {
        icon: 'fa-baby',
        title: 'Pediatrics',
        description: 'Specialized care for infants, children, and adolescents with child-friendly environment.',
        badge: 'Child Friendly'
    },
    {
        icon: 'fa-venus',
        title: 'Gynecology',
        description: 'Comprehensive women\'s health services including maternity and reproductive care.',
        badge: 'Women\'s Health'
    },
    {
        icon: 'fa-lungs',
        title: 'Pulmonology',
        description: 'Specialized treatment for respiratory disorders and lung diseases.',
        badge: 'Respiratory Care'
    },
    {
        icon: 'fa-pills',
        title: 'Pharmacy',
        description: '24/7 in-house pharmacy with wide range of medications and expert consultation.',
        badge: 'Always Open'
    },
    {
        icon: 'fa-x-ray',
        title: 'Radiology',
        description: 'Advanced imaging services including MRI, CT Scan, X-Ray, and Ultrasound.',
        badge: 'HD Imaging'
    },
    {
        icon: 'fa-vial',
        title: 'Laboratory',
        description: 'Comprehensive diagnostic laboratory with accurate and fast test results.',
        badge: 'Quick Results'
    },
    {
        icon: 'fa-user-md',
        title: 'General Medicine',
        description: 'Primary healthcare services for diagnosis and treatment of common illnesses.',
        badge: 'Primary Care'
    }
];

// Doctors Data (30 Profiles)
const doctors = [
    {
        name: 'Dr. Rajesh Kumar',
        specialty: 'cardiology',
        specialtyDisplay: 'Cardiologist',
        experience: '15 years',
        qualification: 'MD, DM (Cardiology)',
        availability: 'Mon-Sat: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400'
    },
    {
        name: 'Dr. Priya Sharma',
        specialty: 'neurology',
        specialtyDisplay: 'Neurologist',
        experience: '12 years',
        qualification: 'MD, DM (Neurology)',
        availability: 'Mon-Fri: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400'
    },
    {
        name: 'Dr. Amit Patel',
        specialty: 'orthopedics',
        specialtyDisplay: 'Orthopedic Surgeon',
        experience: '18 years',
        qualification: 'MS (Ortho), MCh',
        availability: 'Tue-Sat: 8AM-4PM',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400'
    },
    {
        name: 'Dr. Sneha Reddy',
        specialty: 'pediatrics',
        specialtyDisplay: 'Pediatrician',
        experience: '10 years',
        qualification: 'MD (Pediatrics)',
        availability: 'Mon-Sat: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400'
    },
    {
        name: 'Dr. Vikram Singh',
        specialty: 'cardiology',
        specialtyDisplay: 'Cardiac Surgeon',
        experience: '20 years',
        qualification: 'MS, MCh (Cardiothoracic)',
        availability: 'Mon-Fri: 11AM-7PM',
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400'
    },
    {
        name: 'Dr. Anjali Menon',
        specialty: 'gynecology',
        specialtyDisplay: 'Gynecologist',
        experience: '14 years',
        qualification: 'MD (OB/GYN)',
        availability: 'Mon-Sat: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400'
    },
    {
        name: 'Dr. Arjun Nair',
        specialty: 'neurology',
        specialtyDisplay: 'Neurosurgeon',
        experience: '16 years',
        qualification: 'MS, MCh (Neurosurgery)',
        availability: 'Tue-Sat: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400'
    },
    {
        name: 'Dr. Kavya Iyer',
        specialty: 'dermatology',
        specialtyDisplay: 'Dermatologist',
        experience: '8 years',
        qualification: 'MD (Dermatology)',
        availability: 'Mon-Fri: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400'
    },
    {
        name: 'Dr. Suresh Babu',
        specialty: 'orthopedics',
        specialtyDisplay: 'Spine Surgeon',
        experience: '17 years',
        qualification: 'MS (Ortho), Fellowship',
        availability: 'Mon-Sat: 8AM-4PM',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400'
    },
    {
        name: 'Dr. Meera Krishnan',
        specialty: 'pediatrics',
        specialtyDisplay: 'Neonatologist',
        experience: '11 years',
        qualification: 'MD, DM (Neonatology)',
        availability: 'Mon-Sat: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400'
    },
    {
        name: 'Dr. Karthik Rajan',
        specialty: 'cardiology',
        specialtyDisplay: 'Interventional Cardiologist',
        experience: '13 years',
        qualification: 'MD, DM, FESC',
        availability: 'Mon-Fri: 11AM-7PM',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400'
    },
    {
        name: 'Dr. Divya Pillai',
        specialty: 'ophthalmology',
        specialtyDisplay: 'Ophthalmologist',
        experience: '9 years',
        qualification: 'MS (Ophthalmology)',
        availability: 'Tue-Sat: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400'
    },
    {
        name: 'Dr. Ramesh Choudhary',
        specialty: 'pulmonology',
        specialtyDisplay: 'Pulmonologist',
        experience: '15 years',
        qualification: 'MD, DM (Pulmonology)',
        availability: 'Mon-Fri: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400'
    },
    {
        name: 'Dr. Lakshmi Devi',
        specialty: 'gynecology',
        specialtyDisplay: 'Fertility Specialist',
        experience: '12 years',
        qualification: 'MD, Fellowship (IVF)',
        availability: 'Mon-Sat: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400'
    },
    {
        name: 'Dr. Aditya Varma',
        specialty: 'nephrology',
        specialtyDisplay: 'Nephrologist',
        experience: '14 years',
        qualification: 'MD, DM (Nephrology)',
        availability: 'Mon-Fri: 11AM-7PM',
        image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400'
    },
    {
        name: 'Dr. Pooja Agarwal',
        specialty: 'pediatrics',
        specialtyDisplay: 'Pediatric Surgeon',
        experience: '10 years',
        qualification: 'MS, MCh (Pediatric Surgery)',
        availability: 'Tue-Sat: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400'
    },
    {
        name: 'Dr. Manoj Kumar',
        specialty: 'gastroenterology',
        specialtyDisplay: 'Gastroenterologist',
        experience: '16 years',
        qualification: 'MD, DM (Gastro)',
        availability: 'Mon-Sat: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400'
    },
    {
        name: 'Dr. Swathi Rao',
        specialty: 'dermatology',
        specialtyDisplay: 'Cosmetologist',
        experience: '7 years',
        qualification: 'MD (Dermatology), FCCS',
        availability: 'Mon-Fri: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400'
    },
    {
        name: 'Dr. Prakash Joshi',
        specialty: 'orthopedics',
        specialtyDisplay: 'Joint Replacement Surgeon',
        experience: '19 years',
        qualification: 'MS, DNB, FRCS',
        availability: 'Mon-Sat: 8AM-4PM',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400'
    },
    {
        name: 'Dr. Nandini Shah',
        specialty: 'psychiatry',
        specialtyDisplay: 'Psychiatrist',
        experience: '11 years',
        qualification: 'MD (Psychiatry)',
        availability: 'Mon-Fri: 11AM-7PM',
        image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400'
    },
    {
        name: 'Dr. Harish Bhat',
        specialty: 'cardiology',
        specialtyDisplay: 'Cardiac Electrophysiologist',
        experience: '13 years',
        qualification: 'MD, DM, Fellowship',
        availability: 'Tue-Sat: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400'
    },
    {
        name: 'Dr. Ritu Malhotra',
        specialty: 'endocrinology',
        specialtyDisplay: 'Endocrinologist',
        experience: '10 years',
        qualification: 'MD, DM (Endocrinology)',
        availability: 'Mon-Sat: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400'
    },
    {
        name: 'Dr. Sanjay Desai',
        specialty: 'urology',
        specialtyDisplay: 'Urologist',
        experience: '17 years',
        qualification: 'MS, MCh (Urology)',
        availability: 'Mon-Fri: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400'
    },
    {
        name: 'Dr. Asha Kumari',
        specialty: 'obstetrics',
        specialtyDisplay: 'Obstetrician',
        experience: '15 years',
        qualification: 'MD (OB/GYN)',
        availability: 'Mon-Sat: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400'
    },
    {
        name: 'Dr. Vivek Mehta',
        specialty: 'oncology',
        specialtyDisplay: 'Medical Oncologist',
        experience: '14 years',
        qualification: 'MD, DM (Oncology)',
        availability: 'Mon-Fri: 11AM-7PM',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400'
    },
    {
        name: 'Dr. Shweta Gupta',
        specialty: 'radiology',
        specialtyDisplay: 'Interventional Radiologist',
        experience: '9 years',
        qualification: 'MD (Radiology), FRCR',
        availability: 'Tue-Sat: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400'
    },
    {
        name: 'Dr. Naveen Kumar',
        specialty: 'anesthesiology',
        specialtyDisplay: 'Anesthesiologist',
        experience: '12 years',
        qualification: 'MD (Anesthesia)',
        availability: 'Mon-Sat: 8AM-4PM',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400'
    },
    {
        name: 'Dr. Preeti Jain',
        specialty: 'pathology',
        specialtyDisplay: 'Pathologist',
        experience: '13 years',
        qualification: 'MD (Pathology)',
        availability: 'Mon-Fri: 9AM-5PM',
        image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400'
    },
    {
        name: 'Dr. Rahul Saxena',
        specialty: 'general',
        specialtyDisplay: 'General Physician',
        experience: '8 years',
        qualification: 'MBBS, MD (General Medicine)',
        availability: 'Mon-Sat: 10AM-6PM',
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400'
    },
    {
        name: 'Dr. Smita Verma',
        specialty: 'nutrition',
        specialtyDisplay: 'Clinical Nutritionist',
        experience: '6 years',
        qualification: 'MSc (Nutrition), RD',
        availability: 'Mon-Fri: 11AM-7PM',
        image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400'
    }
];

// Testimonials Data
const testimonials = [
    {
        name: 'Ramesh Kumar',
        title: 'Heart Surgery Patient',
        avatar: 'https://i.pravatar.cc/150?img=12',
        text: 'The cardiac care team at Sri Kethana saved my life. The facilities are world-class and the doctors are extremely skilled and caring. I am forever grateful.',
        rating: 5
    },
    {
        name: 'Lakshmi Devi',
        title: 'Maternity Patient',
        avatar: 'https://i.pravatar.cc/150?img=5',
        text: 'I had a wonderful experience during my delivery. The gynecology department and nursing staff made me feel comfortable and safe throughout.',
        rating: 5
    },
    {
        name: 'Arun Prakash',
        title: 'Orthopedic Patient',
        avatar: 'https://i.pravatar.cc/150?img=33',
        text: 'After my knee replacement surgery, I can walk without pain again. Dr. Amit Patel and his team did an excellent job. Highly recommended!',
        rating: 5
    },
    {
        name: 'Priya Sharma',
        title: 'Pediatric Patient\'s Parent',
        avatar: 'https://i.pravatar.cc/150?img=9',
        text: 'The pediatric department is amazing! They treated my daughter with so much care and patience. The child-friendly environment helped her recover quickly.',
        rating: 5
    },
    {
        name: 'Vikram Singh',
        title: 'Neurology Patient',
        avatar: 'https://i.pravatar.cc/150?img=14',
        text: 'I was diagnosed with a complex neurological condition. The expertise and advanced technology at Sri Kethana gave me a new lease on life.',
        rating: 5
    }
];

// Gallery Data
const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600', title: 'Modern Hospital Building' },
    { url: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600', title: 'Advanced ICU Facilities' },
    { url: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600', title: 'Operation Theater' },
    { url: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600', title: 'Patient Room' },
    { url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600', title: 'Radiology Department' },
    { url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600', title: 'Laboratory Services' },
    { url: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600', title: 'Medical Team' },
    { url: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600', title: 'Reception Area' },
    { url: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600', title: 'Emergency Services' }
];

// Health Tips Data
const healthTips = [
    {
        icon: 'fa-heart',
        title: 'Heart Health',
        description: 'Exercise for 30 minutes daily, eat a balanced diet low in saturated fats, and manage stress to keep your heart healthy.'
    },
    {
        icon: 'fa-apple-alt',
        title: 'Nutrition',
        description: 'Include plenty of fruits, vegetables, whole grains, and lean proteins in your diet. Stay hydrated by drinking 8-10 glasses of water daily.'
    },
    {
        icon: 'fa-running',
        title: 'Physical Activity',
        description: 'Regular exercise strengthens bones and muscles, improves mental health, and helps maintain a healthy weight.'
    },
    {
        icon: 'fa-bed',
        title: 'Quality Sleep',
        description: 'Aim for 7-9 hours of quality sleep each night. Good sleep improves concentration, productivity, and overall health.'
    },
    {
        icon: 'fa-smile',
        title: 'Mental Wellness',
        description: 'Practice mindfulness, meditation, or yoga. Don\'t hesitate to seek professional help for mental health concerns.'
    },
    {
        icon: 'fa-hand-holding-medical',
        title: 'Preventive Care',
        description: 'Schedule regular health check-ups and screenings. Prevention is always better than cure.'
    }
];

// FAQs Data
const faqs = [
    {
        question: 'What are your visiting hours?',
        answer: 'Visiting hours are from 4 PM to 8 PM daily. However, ICU visiting hours are restricted and only allowed during specific times with prior permission.'
    },
    {
        question: 'Do you accept health insurance?',
        answer: 'Yes, we accept all major health insurance plans. Our billing department can help you with cashless treatment and claim processing.'
    },
    {
        question: 'How do I book an appointment?',
        answer: 'You can book an appointment by calling our helpline, using our website booking form, or visiting the hospital reception directly.'
    },
    {
        question: 'Is emergency care available 24/7?',
        answer: 'Yes, our emergency department is open 24/7 with a full team of doctors, nurses, and support staff ready to handle any medical emergency.'
    },
    {
        question: 'Do you provide ambulance services?',
        answer: 'Yes, we have a fleet of fully-equipped ambulances available 24/7 for emergency transport. Call our emergency helpline for immediate assistance.'
    },
    {
        question: 'What COVID-19 precautions are in place?',
        answer: 'We follow strict COVID-19 protocols including mandatory masking, temperature checks, sanitization, and limited visitors to ensure patient and staff safety.'
    }
];

// ===========================
// GSAP ANIMATIONS & SCROLL TRIGGERS
// ===========================

gsap.registerPlugin(ScrollTrigger);

// Initialize all animations after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    initScrollAnimations();
    renderServices();
    renderDoctors();
    renderTestimonials();
    renderGallery();
    renderHealthTips();
    renderFAQs();
    initInteractivity();
    initNavigation();
    initLiquidCanvas();
    initVanillaTilt();
});

// ===========================
// INITIALIZATION FUNCTIONS
// ===========================

function initAnimations() {
    // Hero Section Animation
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    heroTl
        .from('.hero__subtitle', { opacity: 0, y: 30, duration: 0.8 })
        .from('.hero__title', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4')
        .from('.hero__description', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4')
        .from('.hero__buttons', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4')
        .from('.hero__stats', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4');

    // Floating elements animation
    gsap.to('.water-drop', {
        y: '+=30',
        duration: 3,
        ease: 'power1.inOut',
        stagger: 0.5,
        repeat: -1,
        yoyo: true
    });

    // Counter Animation
    animateCounters();
}

function initScrollAnimations() {
    // Fade in elements on scroll
    const fadeElements = gsap.utils.toArray('.glass-card, .service-card, .doctor-card, .testimonial-card, .tip-card');
    
    fadeElements.forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Section titles animation
    const sectionTitles = gsap.utils.toArray('.section__title');
    
    sectionTitles.forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%'
            },
            opacity: 0,
            y: 30,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // Parallax effect for hero decorations
    gsap.to('.water-drop', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 200,
        opacity: 0
    });
}

// ===========================
// RENDER FUNCTIONS
// ===========================

function renderServices() {
    const servicesGrid = document.getElementById('services-grid');
    
    services.forEach(service => {
        const serviceCard = `
            <div class="service-card glass-card">
                <i class="fas ${service.icon} service-card__icon"></i>
                ${service.badge ? `<span class="service-card__badge">${service.badge}</span>` : ''}
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <a href="#contact" class="service-card__link">
                    Learn More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        servicesGrid.innerHTML += serviceCard;
    });
}

function renderDoctors() {
    const doctorsGrid = document.getElementById('doctors-grid');
    
    doctors.forEach(doctor => {
        const doctorCard = `
            <div class="doctor-card" data-specialty="${doctor.specialty}">
                <div class="doctor-card__inner">
                    <div class="doctor-card__front">
                        <img src="${doctor.image}" alt="${doctor.name}" class="doctor-card__image">
                        <div class="doctor-card__info">
                            <h3 class="doctor-card__name">${doctor.name}</h3>
                            <p class="doctor-card__specialty">${doctor.specialtyDisplay}</p>
                        </div>
                    </div>
                    <div class="doctor-card__back">
                        <h3>${doctor.name}</h3>
                        <div class="doctor-card__details">
                            <p><i class="fas fa-stethoscope"></i> ${doctor.specialtyDisplay}</p>
                            <p><i class="fas fa-graduation-cap"></i> ${doctor.qualification}</p>
                            <p><i class="fas fa-clock"></i> ${doctor.experience} Experience</p>
                            <p><i class="fas fa-calendar-alt"></i> ${doctor.availability}</p>
                        </div>
                        <button class="doctor-card__btn">Book Appointment</button>
                    </div>
                </div>
            </div>
        `;
        doctorsGrid.innerHTML += doctorCard;
    });
}

function renderTestimonials() {
    const testimonialsSlider = document.getElementById('testimonials-slider');
    
    testimonials.forEach(testimonial => {
        const stars = '<i class="fas fa-star"></i>'.repeat(testimonial.rating);
        const testimonialCard = `
            <div class="testimonial-card glass-card">
                <img src="${testimonial.avatar}" alt="${testimonial.name}" class="testimonial-card__avatar">
                <p class="testimonial-card__text">"${testimonial.text}"</p>
                <h4 class="testimonial-card__name">${testimonial.name}</h4>
                <p class="testimonial-card__title">${testimonial.title}</p>
                <div class="testimonial-card__rating">${stars}</div>
            </div>
        `;
        testimonialsSlider.innerHTML += testimonialCard;
    });
}

function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    
    galleryImages.forEach(image => {
        const galleryItem = `
            <div class="gallery__item">
                <img src="${image.url}" alt="${image.title}">
                <div class="gallery__overlay">
                    <h4>${image.title}</h4>
                </div>
            </div>
        `;
        galleryGrid.innerHTML += galleryItem;
    });
}

function renderHealthTips() {
    const tipsGrid = document.getElementById('tips-grid');
    
    healthTips.forEach(tip => {
        const tipCard = `
            <div class="tip-card glass-card">
                <div class="tip-card__icon">
                    <i class="fas ${tip.icon}"></i>
                </div>
                <h4>${tip.title}</h4>
                <p>${tip.description}</p>
            </div>
        `;
        tipsGrid.innerHTML += tipCard;
    });
}

function renderFAQs() {
    const faqsContainer = document.getElementById('faqs-container');
    
    faqs.forEach((faq, index) => {
        const faqItem = `
            <div class="faq-item">
                <button class="faq-question" data-index="${index}">
                    ${faq.question}
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="faq-answer">
                    <div class="faq-answer__content">
                        ${faq.answer}
                    </div>
                </div>
            </div>
        `;
        faqsContainer.innerHTML += faqItem;
    });
}

// ===========================
// INTERACTIVITY
// ===========================

function initInteractivity() {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const liquidFill = document.querySelector('.liquid-fill-overlay');
    
    themeToggle.addEventListener('click', () => {
        // Liquid fill animation
        gsap.to(liquidFill, {
            y: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => {
                document.documentElement.dataset.theme = 
                    document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
                
                // Update icon
                const icon = themeToggle.querySelector('i');
                icon.className = document.documentElement.dataset.theme === 'dark' 
                    ? 'fas fa-sun' 
                    : 'fas fa-moon';
                
                gsap.to(liquidFill, {
                    y: '100%',
                    duration: 0.8,
                    ease: 'power2.inOut'
                });
            }
        });
    });

    // Doctor Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const doctorCards = document.querySelectorAll('.doctor-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter doctors
            doctorCards.forEach(card => {
                if (filter === 'all' || card.dataset.specialty === filter) {
                    gsap.to(card, { opacity: 1, scale: 1, duration: 0.5 });
                    card.style.display = 'block';
                } else {
                    gsap.to(card, { 
                        opacity: 0, 
                        scale: 0.8, 
                        duration: 0.5,
                        onComplete: () => card.style.display = 'none'
                    });
                }
            });
        });
    });

    // Testimonials Slider
    const testimonialsSlider = document.getElementById('testimonials-slider');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    
    prevBtn.addEventListener('click', () => {
        testimonialsSlider.scrollBy({ left: -350, behavior: 'smooth' });
    });
    
    nextBtn.addEventListener('click', () => {
        testimonialsSlider.scrollBy({ left: 350, behavior: 'smooth' });
    });

    // Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Show content
            tabContents.forEach(content => {
                if (content.id === tab) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });

    // FAQs Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isActive = question.classList.contains('active');
            
            // Close all
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            // Open clicked (if it wasn't active)
            if (!isActive) {
                question.classList.add('active');
                answer.classList.add('active');
            }
        });
    });

    // Form Submission
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success message (in real app, send data to server)
        gsap.to(contactForm, {
            opacity: 0,
            y: -20,
            duration: 0.5,
            onComplete: () => {
                contactForm.innerHTML = `
                    <div style="text-align: center; padding: 3rem;">
                        <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--accent-color); margin-bottom: 1rem;"></i>
                        <h3>Thank You!</h3>
                        <p>Your message has been sent successfully. We'll get back to you soon.</p>
                    </div>
                `;
                gsap.to(contactForm, { opacity: 1, y: 0, duration: 0.5 });
            }
        });
    });
}

function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    
    // Show/hide menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }
    
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }
    
    // Close menu when clicking link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });
    
    // Sticky header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav__link[href*=' + sectionId + ']')?.classList.add('active-link');
            } else {
                document.querySelector('.nav__link[href*=' + sectionId + ']')?.classList.remove('active-link');
            }
        });
    });
}

// ===========================
// LIQUID CANVAS BACKGROUND
// ===========================

function initLiquidCanvas() {
    const canvas = document.getElementById('liquid-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > width || this.x < 0) this.speedX *= -1;
            if (this.y > height || this.y < 0) this.speedY *= -1;
        }
        
        draw() {
            ctx.fillStyle = `rgba(0, 188, 212, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    function init() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    ctx.strokeStyle = `rgba(0, 105, 148, ${0.2 - distance / 750})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    init();
    animate();
}

// ===========================
// VANILLA TILT (3D EFFECT)
// ===========================

function initVanillaTilt() {
    // Wait for cards to be rendered
    setTimeout(() => {
        const cards = document.querySelectorAll('.service-card, .contact__card, .feature-item');
        
        if (window.VanillaTilt && cards.length > 0) {
            VanillaTilt.init(cards, {
                max: 5,
                speed: 400,
                glare: true,
                'max-glare': 0.2
            });
        }
    }, 1000);
}

// ===========================
// COUNTER ANIMATION
// ===========================

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        // Trigger on scroll
        ScrollTrigger.create({
            trigger: counter,
            start: 'top 80%',
            onEnter: () => updateCounter(),
            once: true
        });
    });
}

// ===========================
// SMOOTH SCROLL POLYFILL
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: target,
                    offsetY: 80
                },
                ease: 'power3.inOut'
            });
        }
    });
});
