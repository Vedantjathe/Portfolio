# Customization Guide

This guide will help you customize the portfolio website for your needs.

## 🎨 Change Color Scheme

Edit `src/index.css` and modify the CSS variables:

```css
:root {
  --primary: #6366f1;        /* Main brand color */
  --primary-dark: #4f46e5;   /* Darker shade */
  --secondary: #8b5cf6;      /* Secondary color */
  --accent: #06b6d4;         /* Accent color */
  --bg-dark: #0f172a;        /* Background */
  --bg-darker: #020617;      /* Darker background */
}
```

### Popular Color Schemes:

**Blue & Purple (Current)**
```css
--primary: #6366f1;
--secondary: #8b5cf6;
--accent: #06b6d4;
```

**Green & Teal**
```css
--primary: #10b981;
--secondary: #14b8a6;
--accent: #06b6d4;
```

**Orange & Red**
```css
--primary: #f97316;
--secondary: #ef4444;
--accent: #f59e0b;
```

## 👤 Update Personal Information

### Hero Section (`src/components/Hero.jsx`)
```javascript
<h1 className="hero-name">Your Name</h1>
<h2 className="hero-title">Your Title</h2>
<p className="hero-description">
  Your description highlighting your skills...
</p>
```

### Contact Information (`src/components/Contact.jsx`)
```javascript
const contactInfo = [
  { title: 'Email', value: 'your.email@example.com' },
  { title: 'Phone', value: '+1 234 567 8900' },
  { title: 'Location', value: 'Your City, Country' },
];
```

### Social Links (Multiple Files)
Update in:
- `src/components/Hero.jsx`
- `src/components/Contact.jsx`
- `src/components/Footer.jsx`

```javascript
const socialLinks = [
  { href: 'https://github.com/yourusername' },
  { href: 'https://linkedin.com/in/yourusername' },
  { href: 'mailto:your.email@example.com' },
];
```

## 💼 Add Your Experience

Edit `src/components/Experience.jsx`:

```javascript
const experiences = [
  {
    company: 'Company Name',
    role: 'Your Role',
    location: 'City, Country',
    period: 'Month Year – Present',
    playStore: 'https://play.google.com/...',  // Optional
    appStore: 'https://apps.apple.com/...',    // Optional
    achievements: [
      'Achievement 1 with metrics',
      'Achievement 2 with impact',
      'Achievement 3 with results',
    ],
    technologies: ['React', 'Node.js', 'MongoDB'],
  },
  // Add more experiences...
];
```

## 🚀 Add Your Projects

Edit `src/components/Projects.jsx`:

```javascript
const projects = [
  {
    title: 'Project Name',
    description: 'Brief description of the project...',
    image: 'https://images.unsplash.com/photo-...',
    technologies: [
      { name: 'React', icon: <FaReact /> },
      { name: 'Node.js', icon: <FaNodeJs /> },
    ],
    features: [
      'Feature 1',
      'Feature 2',
      'Feature 3',
    ],
    liveLink: 'https://your-project.com',
    githubLink: 'https://github.com/you/project',
    featured: true,  // Highlights the project
  },
  // Add more projects...
];
```

### Project Images
You can use:
1. **Unsplash** (free): `https://images.unsplash.com/photo-...`
2. **Local images**: Place in `public/` folder and reference as `/image.jpg`
3. **Screenshots**: Take screenshots of your projects

## 🛠️ Customize Skills

Edit `src/components/Skills.jsx`:

```javascript
const skillCategories = [
  {
    title: 'Category Name',
    skills: [
      { 
        name: 'Skill Name', 
        icon: <FaReact />, 
        level: 90,  // 0-100
        color: '#61DAFB'  // Hex color
      },
      // Add more skills...
    ],
  },
  // Add more categories...
];
```

### Available Icons
Import from `react-icons`:
```javascript
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiMongodb, SiTypescript } from 'react-icons/si';
```

Browse all icons: https://react-icons.github.io/react-icons/

## 📊 Update Statistics

Edit `src/components/About.jsx`:

```javascript
const stats = [
  { icon: <FaCode />, value: '5+', label: 'Years Experience' },
  { icon: <FaRocket />, value: '50+', label: 'Projects' },
  { icon: <FaAward />, value: '20+', label: 'Awards' },
  { icon: <FaUsers />, value: '1M+', label: 'Users' },
];
```

## 📝 Update About Section

Edit `src/components/About.jsx`:

```javascript
<p className="about-paragraph">
  Your professional summary highlighting your experience,
  skills, and what makes you unique...
</p>

// Update education
<div className="highlight-item">
  <h4>Education</h4>
  <p>Your Degree</p>
  <p className="highlight-detail">University Name</p>
  <p className="highlight-detail">CGPA: X.XX (Year-Year)</p>
</div>
```

## 🎭 Customize Animations

### Change Animation Speed
In CSS files, modify transition durations:
```css
.element {
  transition: all 0.3s ease;  /* Change 0.3s to your preference */
}
```

### Disable Animations
Remove or comment out animation properties:
```css
/* animation: fadeInUp 0.8s ease; */
```

## 📱 Add More Sections

1. **Create new component**: `src/components/YourSection.jsx`
2. **Import in App.jsx**:
```javascript
import YourSection from './components/YourSection';
```
3. **Add to render**:
```javascript
<YourSection />
```
4. **Update navbar** in `src/components/Navbar.jsx`

## 🖼️ Change Fonts

In `index.html`, replace the Google Fonts link:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@300;400;600;700&display=swap" rel="stylesheet">
```

Then update in `src/index.css`:
```css
body {
  font-family: 'Your Font', sans-serif;
}
```

## 📧 Setup Contact Form

The current form uses `mailto:`. For a backend solution:

### Option 1: EmailJS
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Install: `npm install @emailjs/browser`
3. Update `Contact.jsx` with EmailJS integration

### Option 2: Formspree
1. Sign up at [Formspree](https://formspree.io/)
2. Update form action:
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
```

### Option 3: Custom Backend
Create your own API endpoint with Node.js/Express and Nodemailer

## 🔍 SEO Optimization

Update `index.html`:
```html
<title>Your Name - Full Stack Developer</title>
<meta name="description" content="Your professional description">
<meta name="keywords" content="your, keywords, here">

<!-- Open Graph -->
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your description">
<meta property="og:image" content="URL to your image">
```

## 📱 Favicon

1. Generate favicon at [Favicon.io](https://favicon.io/)
2. Place files in `public/` folder
3. Update `index.html`:
```html
<link rel="icon" type="image/png" href="/favicon.png" />
```

## 🎯 Tips for Best Results

1. **Use High-Quality Images**: Compress with [TinyPNG](https://tinypng.com/)
2. **Keep Content Concise**: Focus on impact and results
3. **Update Regularly**: Keep projects and experience current
4. **Test Thoroughly**: Check on different devices and browsers
5. **Get Feedback**: Ask friends/colleagues to review
6. **Optimize Performance**: Use Lighthouse in Chrome DevTools
7. **Maintain Consistency**: Keep design and tone consistent

## 🆘 Need Help?

- Check the main README.md for setup instructions
- Review component files for examples
- Search React Icons: https://react-icons.github.io/
- Color picker: https://coolors.co/
- Gradient generator: https://cssgradient.io/

---

Happy customizing! 🎉
