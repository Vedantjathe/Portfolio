# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Visit: **http://localhost:5173**

---

## 📝 What to Customize First

### Priority 1: Personal Information
1. **Hero Section** (`src/components/Hero.jsx`)
   - Update your name
   - Update your title/role
   - Update description

2. **Contact Info** (`src/components/Contact.jsx`)
   - Email address
   - Phone number
   - Location

3. **Social Links** (Multiple files)
   - GitHub URL
   - LinkedIn URL
   - Email

### Priority 2: Content
4. **Experience** (`src/components/Experience.jsx`)
   - Add your work history
   - Update achievements
   - Add app store links if applicable

5. **Projects** (`src/components/Projects.jsx`)
   - Add your projects
   - Update descriptions
   - Add live links and GitHub repos

6. **Skills** (`src/components/Skills.jsx`)
   - Update skill levels
   - Add/remove technologies
   - Organize by categories

### Priority 3: Styling (Optional)
7. **Colors** (`src/index.css`)
   - Change color scheme if desired
   - Modify CSS variables

8. **About Section** (`src/components/About.jsx`)
   - Update bio and background
   - Update education details
   - Modify statistics

---

## 🎨 Customization Examples

### Change Your Name
**File**: `src/components/Hero.jsx`
```javascript
// Line ~30
<h1 className="hero-name">
  Your Name Here
</h1>
```

### Update Email
**Files**: 
- `src/components/Hero.jsx`
- `src/components/Contact.jsx`
- `src/components/Footer.jsx`

```javascript
href="mailto:your.email@example.com"
```

### Add a Project
**File**: `src/components/Projects.jsx`
```javascript
// Add to projects array
{
  title: 'My Awesome Project',
  description: 'What it does...',
  image: 'https://images.unsplash.com/photo-...',
  technologies: [
    { name: 'React', icon: <FaReact /> },
  ],
  features: ['Feature 1', 'Feature 2'],
  liveLink: 'https://myproject.com',
  githubLink: 'https://github.com/me/project',
  featured: true,
}
```

---

## 🏗️ Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

---

## 🌐 Deploy (Choose One)

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Build: `npm run build`
2. Drag `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add deploy script to package.json
npm run deploy
```

See `DEPLOYMENT.md` for detailed instructions.

---

## 📚 File Structure Overview

```
src/
├── components/
│   ├── Navbar.jsx      # Navigation bar
│   ├── Hero.jsx        # Landing section
│   ├── About.jsx       # About me section
│   ├── Skills.jsx      # Technical skills
│   ├── Experience.jsx  # Work history
│   ├── Projects.jsx    # Portfolio projects
│   ├── Contact.jsx     # Contact form
│   └── Footer.jsx      # Footer section
├── App.jsx             # Main app component
├── App.css             # App styles
├── index.css           # Global styles & variables
└── main.jsx            # Entry point
```

---

## 🎯 Common Tasks

### Add a New Skill
1. Open `src/components/Skills.jsx`
2. Find the appropriate category
3. Add to skills array:
```javascript
{ 
  name: 'New Skill', 
  icon: <FaIcon />, 
  level: 85, 
  color: '#hexcolor' 
}
```

### Change Colors
1. Open `src/index.css`
2. Modify CSS variables under `:root`
3. Save and see changes instantly

### Update Statistics
1. Open `src/components/About.jsx`
2. Find `stats` array
3. Update values and labels

---

## ⚡ Tips

- **Hot Reload**: Changes appear instantly while dev server runs
- **Console**: Check browser console for errors
- **Mobile**: Test on mobile using `http://YOUR_IP:5173`
- **Icons**: Browse at [React Icons](https://react-icons.github.io/)
- **Images**: Use [Unsplash](https://unsplash.com/) for free photos

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
# Or use different port
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Fails
1. Check for syntax errors in console
2. Ensure all imports are correct
3. Verify all files are saved

---

## 📖 More Resources

- **Full Customization**: See `CUSTOMIZATION.md`
- **Deployment Guide**: See `DEPLOYMENT.md`
- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev

---

## ✅ Checklist Before Going Live

- [ ] Updated all personal information
- [ ] Added your projects
- [ ] Updated work experience
- [ ] Customized skills section
- [ ] Updated contact information
- [ ] Changed social media links
- [ ] Tested on mobile devices
- [ ] Checked all links work
- [ ] Optimized images
- [ ] Tested contact form
- [ ] Updated page title and meta tags
- [ ] Created custom favicon
- [ ] Ran production build successfully

---

**Ready to impress recruiters!** 🎉

For questions or issues, refer to the detailed guides or check the component files for examples.
