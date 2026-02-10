# 🏥 Sri Kethana Multi Speciality Hospital

> A visually stunning, high-performance hospital website featuring the "Aqueous Life & Flow" design language inspired by Oppo ColorOS Liquid aesthetics.

![Hospital Website](https://img.shields.io/badge/Status-Production%20Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=white)

## 🌊 Design Philosophy

**"Healing with Flow"** - The website embodies fluidity, organic motion, and life through water-inspired animations and glassmorphic design elements.

### Core Design Elements
- **Glassmorphism**: Extensive use of `backdrop-filter: blur(16px)` with white transparency
- **Liquid Buttons**: Gooey blob effect using SVG filters
- **Water Metaphors**: Droplets, ripples, and flowing gradients
- **Smooth Animations**: GSAP-powered scroll triggers and transitions
- **Interactive Canvas**: Particle network background simulation

## 🎨 Color Palette

```css
Primary:    #006994  /* Deep Ocean Blue */
Secondary:  #00BCD4  /* Clinical Cyan */
Accent:     #4CAF50  /* Life Green */
Light BG:   #F5F7FA  /* Off-white */
Dark BG:    #0F1419  /* Deep Midnight Blue */
```

## ✨ Features

### 🎯 Core Sections
- **Hero Section** - Interactive liquid canvas with animated particles and statistics
- **About Us** - Hospital history with glassmorphic feature cards
- **Services** - 12 medical specialties with glass cards (Emergency, ICU, Cardiology, etc.)
- **Doctors** - 30+ specialist profiles with 3D flip cards and filterable specialties
- **Testimonials** - Horizontal scrolling patient reviews
- **Resources** - Tabbed interface (Gallery, Health Tips, FAQs)
- **Contact** - Glass-styled form with embedded map
- **Footer** - Newsletter, social links, and quick navigation

### 🚀 Advanced Interactions
- ✅ Liquid blob buttons with gooey hover effect
- ✅ Dark/Light mode with animated liquid fill transition
- ✅ 3D flip cards for doctor profiles (hover to flip)
- ✅ Scroll-triggered fade-in animations (GSAP ScrollTrigger)
- ✅ Interactive particle network in hero background
- ✅ Vanilla Tilt 3D effects on cards
- ✅ Floating WhatsApp button with pulse animation
- ✅ Emergency call button with shake animation
- ✅ Sticky glassmorphic navigation
- ✅ Doctor specialty filtering system
- ✅ FAQ accordion with smooth transitions
- ✅ Testimonial slider with navigation
- ✅ Animated counters (15000+ patients, 30+ doctors, etc.)

### 📱 Responsive Design
- Mobile-first approach with CSS Grid & Flexbox
- Hamburger menu for mobile navigation
- Optimized animations for mobile performance
- Touch-friendly interactions
- Breakpoints: 1024px, 768px, 480px

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure |
| **CSS3** | Custom properties, Grid, Flexbox, Glassmorphism |
| **JavaScript ES6+** | Interactive functionality and dynamic rendering |
| **GSAP 3.12** | Complex animations and scroll triggers |
| **Vanilla Tilt.js** | 3D tilt effects on cards |
| **Font Awesome 6.4** | Icon library |
| **Google Fonts (Poppins)** | Typography |

## 📂 Project Structure

```
sri-kethana-hospital/
├── index.html          # Main HTML structure
├── style.css           # All styling and glassmorphism effects
├── script.js           # JavaScript logic, GSAP animations, data arrays
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required - pure HTML/CSS/JS

### Installation

1. **Clone or Download**
   ```bash
   git clone <repository-url>
   cd sri-kethana-hospital
   ```

2. **Open in Browser**
   ```bash
   # Simply open index.html in your browser
   open index.html  # macOS
   start index.html # Windows
   xdg-open index.html # Linux
   ```

3. **Or Use a Local Server**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx serve
   ```

   Then navigate to `http://localhost:8000`

## 🎭 Key Animations Explained

### 1. Liquid Blob Button
The signature button effect uses SVG filters to create a gooey, liquid appearance:
```css
.blob-btn__blobs {
    filter: url('#goo'); /* SVG filter creates the liquid merge effect */
}
```

### 2. Liquid Fill Theme Transition
When switching themes, a liquid overlay sweeps across the screen:
```javascript
gsap.to(liquidFill, {
    y: 0,
    duration: 0.8,
    ease: 'power2.inOut',
    onComplete: () => toggleTheme()
});
```

### 3. Scroll-Triggered Animations
Elements fade in and float up as you scroll:
```javascript
gsap.from(element, {
    scrollTrigger: { trigger: element, start: 'top 80%' },
    opacity: 0, y: 50, duration: 0.8
});
```

### 4. Interactive Canvas Background
Particle network simulating liquid flow using HTML5 Canvas API.

## 📊 Data Management

All content is managed through JavaScript arrays for easy updates:

### Services Array
```javascript
const services = [
    { icon: 'fa-ambulance', title: 'Emergency Care', ... },
    // 12 medical services
];
```

### Doctors Array (30 Profiles)
```javascript
const doctors = [
    {
        name: 'Dr. Rajesh Kumar',
        specialty: 'cardiology',
        experience: '15 years',
        qualification: 'MD, DM (Cardiology)',
        image: 'url',
        availability: 'Mon-Sat: 9AM-5PM'
    },
    // 30 doctor profiles
];
```

## 🎨 Customization Guide

### Change Color Scheme
Edit CSS custom properties in `style.css`:
```css
:root {
    --primary-color: #006994;    /* Your primary color */
    --secondary-color: #00BCD4;  /* Your secondary color */
    --accent-color: #4CAF50;     /* Your accent color */
}
```

### Add More Doctors
Edit the `doctors` array in `script.js`:
```javascript
doctors.push({
    name: 'Dr. New Doctor',
    specialty: 'cardiology',
    // ... other properties
});
```

### Modify Services
Edit the `services` array in `script.js`:
```javascript
services.push({
    icon: 'fa-new-icon',
    title: 'New Service',
    description: 'Description here',
    badge: 'New!'
});
```

## 🔧 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |

**Note**: `backdrop-filter` requires modern browsers. Fallback styles are provided.

## ⚡ Performance Optimizations

- **Hardware-accelerated CSS**: Using `transform: translate3d()` and `will-change`
- **Debounced scroll events**: Reducing event listener overhead
- **RequestAnimationFrame**: For smooth canvas animations
- **CSS Custom Properties**: Instant theme switching without repaints
- **Lazy loading**: Images load as they enter viewport
- **Optimized GSAP**: Only animating visible elements

## 🌐 SEO & Accessibility

- ✅ Semantic HTML5 elements
- ✅ ARIA labels on interactive elements
- ✅ Alt text on all images
- ✅ Keyboard navigation support
- ✅ High contrast mode compatible
- ✅ Screen reader friendly
- ✅ Meta tags for social sharing (ready to add)

## 📸 Screenshots

### Light Mode
- Hero section with liquid canvas background
- Glassmorphic navigation and cards
- 3D flip cards for doctors

### Dark Mode
- Deep midnight blue background
- Enhanced glass effects
- Smooth liquid fill transition

## 🎯 Future Enhancements

- [ ] Online appointment booking system integration
- [ ] Patient portal login
- [ ] Real-time bed availability
- [ ] Telemedicine video consultation
- [ ] Multi-language support
- [ ] Progressive Web App (PWA) capabilities
- [ ] Blog section for health articles
- [ ] Live chat integration
- [ ] Insurance verification system

## 📝 License

This project is created for **Sri Kethana Multi Speciality Hospital**. All rights reserved.

## 👨‍💻 Development

Built with ❤️ using vanilla HTML, CSS, and JavaScript with modern animation libraries.

### Key Libraries Used:
- **GSAP 3.12.2** - Professional-grade animation
- **ScrollTrigger** - Scroll-based animations
- **Vanilla Tilt 1.8.1** - 3D tilt effects
- **Font Awesome 6.4.0** - Icon library
- **Google Fonts** - Poppins typeface

## 🤝 Credits

- **Design Inspiration**: Oppo ColorOS Liquid Design Language
- **Animation Framework**: GreenSock Animation Platform (GSAP)
- **Images**: Unsplash (placeholder images - replace with actual hospital photos)

## 📞 Contact

**Sri Kethana Multi Speciality Hospital**
- 📍 Address: 123 Medical District, Bangalore, Karnataka 560001
- 📞 Phone: +91 123 456 7890
- 📧 Email: info@srikethana.com
- 🌐 Website: www.srikethana.com (coming soon)

---

**Made with 💧 (liquid love) for better healthcare experiences**
