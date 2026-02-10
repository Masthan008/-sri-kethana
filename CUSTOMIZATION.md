# 🎨 Customization Guide - Sri Kethana Hospital Website

Complete guide to customize every aspect of the website without breaking anything.

## 📋 Table of Contents
1. [Updating Content](#updating-content)
2. [Changing Colors](#changing-colors)
3. [Modifying Animations](#modifying-animations)
4. [Adding New Sections](#adding-new-sections)
5. [Updating Images](#updating-images)
6. [Form Configuration](#form-configuration)

---

## 📝 Updating Content

### 1. Hospital Information

**File: `index.html`**

#### Update Hospital Name
```html
<!-- Line ~40 -->
<div class="nav__logo">
    <i class="fas fa-heartbeat"></i>
    <span>Your Hospital Name</span>  <!-- CHANGE THIS -->
</div>
```

#### Update Contact Information
```html
<!-- Line ~300 in Contact Section -->
<div class="contact__card glass-card">
    <i class="fas fa-map-marker-alt"></i>
    <h4>Address</h4>
    <p>Your Address Here<br>City, State ZIP</p>  <!-- CHANGE THIS -->
</div>

<div class="contact__card glass-card">
    <i class="fas fa-phone"></i>
    <h4>Phone</h4>
    <p>+91 XXX XXX XXXX<br>+91 XXX XXX XXXX</p>  <!-- CHANGE THIS -->
</div>
```

#### Update Hero Section Text
```html
<!-- Line ~70 -->
<h1 class="hero__title">
    Your Custom Title <span class="gradient-text">Here</span>
</h1>
<p class="hero__description">
    Your custom description text goes here.
</p>
```

---

### 2. Doctors Data

**File: `script.js` - Lines 40-200**

#### Add a New Doctor
```javascript
const doctors = [
    // ... existing doctors
    {
        name: 'Dr. Your Name',
        specialty: 'cardiology', // Options: cardiology, neurology, orthopedics, pediatrics, etc.
        specialtyDisplay: 'Cardiologist',
        experience: '10 years',
        qualification: 'MD, DM (Cardiology)',
        availability: 'Mon-Sat: 9AM-5PM',
        image: 'https://your-image-url.com/doctor.jpg'
    }
];
```

#### Remove a Doctor
Simply delete or comment out the doctor object:
```javascript
/*
{
    name: 'Dr. To Remove',
    // ... rest of data
},
*/
```

#### Update Doctor Information
Find the doctor in the array and modify:
```javascript
{
    name: 'Dr. Rajesh Kumar',
    specialty: 'cardiology',
    specialtyDisplay: 'Senior Cardiologist', // UPDATED
    experience: '20 years',                    // UPDATED
    qualification: 'MD, DM, FRCP',            // UPDATED
    availability: 'Mon-Fri: 10AM-6PM',        // UPDATED
    image: 'new-image-url.jpg'                // UPDATED
}
```

---

### 3. Services Data

**File: `script.js` - Lines 10-40**

#### Add a New Service
```javascript
const services = [
    // ... existing services
    {
        icon: 'fa-stethoscope',        // Font Awesome icon (see fontawesome.com)
        title: 'Your Service Name',
        description: 'Description of your service here.',
        badge: 'New!'                   // Optional badge text
    }
];
```

#### Available Font Awesome Medical Icons
- `fa-ambulance` - Emergency
- `fa-heartbeat` - Cardiology
- `fa-brain` - Neurology
- `fa-bone` - Orthopedics
- `fa-baby` - Pediatrics
- `fa-procedures` - ICU
- `fa-x-ray` - Radiology
- `fa-pills` - Pharmacy
- `fa-lungs` - Pulmonology
- `fa-tooth` - Dental

Find more at: [fontawesome.com/icons](https://fontawesome.com/icons?d=gallery&c=medical)

---

### 4. Testimonials

**File: `script.js` - Lines 210-250**

#### Add New Testimonial
```javascript
const testimonials = [
    // ... existing testimonials
    {
        name: 'Patient Name',
        title: 'Treatment Type',
        avatar: 'https://i.pravatar.cc/150?img=XX',  // Replace XX with 1-70
        text: 'Your testimonial text here. Keep it under 200 characters for best display.',
        rating: 5  // 1-5 stars
    }
];
```

---

### 5. Health Tips

**File: `script.js` - Lines 260-300**

#### Add New Health Tip
```javascript
const healthTips = [
    // ... existing tips
    {
        icon: 'fa-heart',           // Font Awesome icon
        title: 'Your Tip Title',
        description: 'Detailed description of your health tip here.'
    }
];
```

---

### 6. FAQs

**File: `script.js` - Lines 310-350**

#### Add New FAQ
```javascript
const faqs = [
    // ... existing FAQs
    {
        question: 'Your question here?',
        answer: 'Your detailed answer here. Can be multiple sentences.'
    }
];
```

---

## 🎨 Changing Colors

**File: `style.css` - Lines 1-30**

### Main Color Scheme
```css
:root {
    /* PRIMARY COLORS - Change these for your brand */
    --primary-color: #006994;      /* Main brand color (buttons, headings) */
    --secondary-color: #00BCD4;    /* Accent color (highlights, links) */
    --accent-color: #4CAF50;       /* Success color (badges, success states) */
    
    /* BACKGROUND COLORS */
    --bg-color: #F5F7FA;           /* Light mode background */
    --bg-secondary: #E8EDF2;       /* Light mode secondary background */
    
    /* TEXT COLORS */
    --text-color: #1A1A2E;         /* Main text color */
    --text-light: #5A5A6E;         /* Secondary text color */
}
```

### Example: Change to Purple Theme
```css
:root {
    --primary-color: #6B46C1;      /* Purple */
    --secondary-color: #9F7AEA;    /* Light Purple */
    --accent-color: #48BB78;       /* Green (keep for success states) */
}
```

### Example: Change to Red Theme
```css
:root {
    --primary-color: #E53E3E;      /* Red */
    --secondary-color: #FC8181;    /* Light Red */
    --accent-color: #4CAF50;       /* Green (keep for success states) */
}
```

### Dark Mode Colors
```css
[data-theme="dark"] {
    --bg-color: #0F1419;           /* Dark background */
    --bg-secondary: #1A2028;       /* Dark secondary background */
    --text-color: #FFFFFF;         /* White text */
    --text-light: #B0B8C1;         /* Gray text */
}
```

---

## ✨ Modifying Animations

### 1. Speed Up/Slow Down Animations

**File: `style.css`**

```css
:root {
    /* ANIMATION SPEEDS - Change these values */
    --transition-fast: 0.3s ease;    /* Quick transitions (buttons, hovers) */
    --transition-normal: 0.5s ease;  /* Normal transitions (theme toggle) */
    --transition-slow: 0.8s ease;    /* Slow transitions (page loads) */
}
```

**Make everything faster:**
```css
:root {
    --transition-fast: 0.15s ease;
    --transition-normal: 0.25s ease;
    --transition-slow: 0.4s ease;
}
```

**Make everything slower:**
```css
:root {
    --transition-fast: 0.5s ease;
    --transition-normal: 0.8s ease;
    --transition-slow: 1.2s ease;
}
```

### 2. Disable Specific Animations

**Disable Floating Water Drops:**
```css
/* File: style.css - Find this section and comment out */
.water-drop {
    /* animation: float 6s ease-in-out infinite; */  /* COMMENTED OUT */
}
```

**Disable Scroll Animations:**
```javascript
// File: script.js - Comment out this function
function initScrollAnimations() {
    // Comment out entire function
}
```

### 3. Change Liquid Button Colors

**File: `style.css` - Lines 450-550**

```css
.blob-btn {
    color: var(--primary-color);          /* Text color */
    border-color: var(--primary-color);   /* Border color */
}

.blob-btn__blob {
    background: var(--primary-color);     /* Liquid blob color */
}

.blob-btn:hover {
    color: var(--white);                  /* Hover text color */
}
```

---

## 📐 Typography Changes

**File: `style.css` - Lines 1-30**

### Change Font Family
```css
:root {
    --font-family: 'Poppins', sans-serif;  /* Current font */
}
```

**Alternative Fonts:**
```css
/* Modern & Clean */
--font-family: 'Inter', sans-serif;

/* Professional */
--font-family: 'Roboto', sans-serif;

/* Elegant */
--font-family: 'Playfair Display', serif;

/* Tech-focused */
--font-family: 'Space Grotesk', sans-serif;
```

**Remember to update Google Fonts link in `index.html`:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### Change Font Sizes
```css
:root {
    --h1-size: 3.5rem;     /* Hero titles */
    --h2-size: 2.5rem;     /* Section titles */
    --h3-size: 1.75rem;    /* Card titles */
    --h4-size: 1.25rem;    /* Small headings */
    --normal-size: 1rem;   /* Body text */
    --small-size: 0.875rem; /* Small text */
}
```

---

## 🖼️ Updating Images

### 1. Hero Section Background
The hero uses an animated canvas. To add a static image instead:

```css
/* File: style.css */
.hero {
    background-image: url('your-hero-image.jpg');
    background-size: cover;
    background-position: center;
}

#liquid-canvas {
    display: none;  /* Hide animated canvas */
}
```

### 2. About Section Image

**File: `index.html` - Line ~140**
```html
<img src="your-hospital-image.jpg" alt="Hospital Building">
```

### 3. Gallery Images

**File: `script.js` - Lines 255-270**
```javascript
const galleryImages = [
    { url: 'images/gallery-1.jpg', title: 'Reception Area' },
    { url: 'images/gallery-2.jpg', title: 'Patient Room' },
    // Add more images
];
```

### 4. Doctor Photos

Update in the doctors array:
```javascript
{
    name: 'Dr. Name',
    image: 'images/doctors/dr-name.jpg'  // Your image path
}
```

### 5. Optimize Images

**Recommended image sizes:**
- Hero images: 1920x1080px
- Doctor photos: 400x400px
- Gallery images: 800x600px
- Service icons: Use Font Awesome (no images needed)

**Compress images online:**
- [TinyPNG](https://tinypng.com/)
- [Squoosh](https://squoosh.app/)
- [ImageOptim](https://imageoptim.com/) (Mac)

---

## 📞 Contact Form Configuration

### 1. Update Form Action (Connect to Backend)

**File: `index.html` - Line ~310**

#### Using Formspree (Easy, Free)
```html
<form class="contact__form glass-card" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- Form fields -->
</form>
```

#### Using Netlify Forms
```html
<form class="contact__form glass-card" name="contact" method="POST" data-netlify="true">
    <!-- Form fields -->
</form>
```

#### Using Custom Backend
```javascript
// File: script.js - In contact form event listener
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    
    try {
        const response = await fetch('https://your-backend.com/api/contact', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            // Show success message
        }
    } catch (error) {
        console.error('Error:', error);
    }
});
```

### 2. Add Email Notifications

**Using EmailJS (Free tier available):**

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Get your service ID and template ID
3. Add to `index.html` before `</body>`:

```html
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
<script>
    emailjs.init("YOUR_PUBLIC_KEY");
</script>
```

4. Update form submission in `script.js`:
```javascript
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm)
        .then(() => {
            alert('Message sent successfully!');
        }, (error) => {
            alert('Failed to send message.');
        });
});
```

---

## 🗺️ Update Google Maps

**File: `index.html` - Line ~340**

1. Go to [Google Maps](https://www.google.com/maps)
2. Find your location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace existing iframe:

```html
<iframe 
    src="YOUR_GOOGLE_MAPS_EMBED_URL_HERE"
    width="100%" 
    height="400" 
    style="border:0;" 
    allowfullscreen="" 
    loading="lazy">
</iframe>
```

---

## 📱 Social Media Links

**File: `index.html` - Line ~360**

```html
<div class="footer__social">
    <a href="https://facebook.com/yourpage" class="social-link">
        <i class="fab fa-facebook-f"></i>
    </a>
    <a href="https://twitter.com/yourhandle" class="social-link">
        <i class="fab fa-twitter"></i>
    </a>
    <a href="https://instagram.com/yourhandle" class="social-link">
        <i class="fab fa-instagram"></i>
    </a>
    <a href="https://linkedin.com/company/yourcompany" class="social-link">
        <i class="fab fa-linkedin-in"></i>
    </a>
    <a href="https://youtube.com/yourchannel" class="social-link">
        <i class="fab fa-youtube"></i>
    </a>
</div>
```

---

## 🎯 Advanced Customizations

### 1. Add New Section

```html
<!-- Add after existing sections in index.html -->
<section class="your-section section" id="your-section">
    <div class="container">
        <div class="section__header">
            <span class="section__subtitle">Subtitle</span>
            <h2 class="section__title">Your <span class="gradient-text">Title</span></h2>
        </div>
        
        <!-- Your content here -->
        
    </div>
</section>
```

Add to navigation:
```html
<li class="nav__item">
    <a href="#your-section" class="nav__link">Your Section</a>
</li>
```

### 2. Change Section Order

Simply cut and paste entire `<section>` blocks in `index.html` to reorder.

### 3. Remove a Section

Comment out or delete the entire section:
```html
<!-- 
<section class="testimonials section">
    ...entire section...
</section>
-->
```

---

## 🔍 Quick Reference

### Common Customization Locations

| What to Change | File | Line(s) |
|----------------|------|---------|
| Hospital Name | index.html | ~40, ~360 |
| Contact Info | index.html | ~300-320 |
| Hero Text | index.html | ~70-85 |
| Colors | style.css | 1-30 |
| Doctors Data | script.js | 40-200 |
| Services Data | script.js | 10-40 |
| Testimonials | script.js | 210-250 |
| Health Tips | script.js | 260-300 |
| FAQs | script.js | 310-350 |
| Gallery Images | script.js | 255-270 |
| Google Maps | index.html | ~340 |
| Social Links | index.html | ~360 |

---

## 💡 Tips for Safe Customization

1. **Always backup before making changes**
   ```bash
   cp index.html index.html.backup
   cp style.css style.css.backup
   cp script.js script.js.backup
   ```

2. **Test changes locally first**
   - Open in browser after each change
   - Check browser console for errors (F12)

3. **Use browser DevTools**
   - Right-click → Inspect
   - Try CSS changes live
   - Copy working styles to your file

4. **Keep backups of working versions**
   - Use Git version control
   - Commit after successful changes

5. **Make one change at a time**
   - Easier to identify issues
   - Can rollback individual changes

---

## 🆘 Troubleshooting

**Problem: Colors not changing**
- Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
- Check CSS custom properties syntax
- Verify no typos in color codes

**Problem: Animations not working**
- Check browser console for errors
- Verify GSAP library is loading
- Check internet connection (CDN resources)

**Problem: Images not displaying**
- Check file paths are correct
- Verify images exist in correct location
- Check image file permissions

**Problem: Forms not submitting**
- Check form action URL
- Verify backend is configured
- Check browser console for errors

---

**Need more help?** Check the main README.md or DEPLOYMENT.md files!

**Made with 💧 (liquid love) for easy customization**
