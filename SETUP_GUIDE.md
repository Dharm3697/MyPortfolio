# 🚀 Complete Setup Guide - Shyara Portfolio

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Customization Guide](#customization-guide)
4. [Running the Project](#running-the-project)
5. [Building for Production](#building-for-production)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 14.0 or higher)
  - Download from: https://nodejs.org/
  - Check version: `node --version`
  
- **npm** (comes with Node.js) or **yarn**
  - Check version: `npm --version`

- **Code Editor** (recommended: VS Code)
  - Download from: https://code.visualstudio.com/

---

## Installation Steps

### Step 1: Extract the ZIP File
1. Extract `shyara-portfolio.zip` to your desired location
2. Open terminal/command prompt in the extracted folder

### Step 2: Install Dependencies
```bash
# Navigate to project folder
cd shyara-portfolio

# Install all dependencies
npm install

# This will install:
# - React & React DOM
# - Framer Motion (for animations)
# - React Icons
# - React Scroll
# - And other required packages
```

**Note:** First installation might take 2-5 minutes depending on your internet speed.

### Step 3: Verify Installation
```bash
# Check if node_modules folder was created
ls -la

# You should see:
# - node_modules/ (folder with all dependencies)
# - package.json
# - src/
# - public/
```

---

## Customization Guide

### 🖼️ 1. Replace Profile Photo

**Location:** `src/components/Hero.js`

**Current:** Placeholder SVG
**Replace with your photo:**

1. Add your photo to `src/assets/` folder (create if doesn't exist)
2. Recommended format: PNG with transparent background
3. Recommended size: 500x500px or larger

**Update Hero.js:**
```javascript
// Find this section in Hero.js (around line 150)
<div className="profile-image">
  {/* Replace the placeholder div with: */}
  <img 
    src={require('../assets/your-photo.png')} 
    alt="Shyara Dharm"
    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
  />
</div>
```

**Remove background from photo:**
- Use: https://remove.bg
- Or Photoshop/GIMP

---

### 📝 2. Update Personal Information

#### **Hero Section** (`src/components/Hero.js`)
```javascript
// Line 60-70: Update name and title
<h1 className="hero-title">
  Hi, I'm <span className="gradient-text">Your Name</span>
</h1>

<h2 className="hero-subtitle">
  A XX-year-old <span className="highlight">Your Title</span> & 
  <span className="highlight">Your Role</span>
</h2>

<p className="hero-description">
  Your personal description here...
</p>
```

#### **About Section** (`src/components/About.js`)
```javascript
// Line 90-100: Update bio
<p className="about-description">
  I am <span className="highlight-text">Your Name</span>, 
  a <span className="highlight-text">XX-year-old</span> 
  Your description here...
</p>

// Line 115-125: Update statistics
<div className="stat-item">
  <div className="stat-number">25</div>  {/* Your age */}
  <div className="stat-label">Years Old</div>
</div>
```

---

### 🎨 3. Update Colors

**Location:** `src/index.css`

```css
:root {
  --primary: #EFD28D;     /* Change to your primary color */
  --secondary: #FF7700;    /* Change to your secondary color */
  --tertiary: #001242;     /* Change to your tertiary color */
  --font-color: #000022;   /* Change to your text color */
}
```

**Preview colors before applying:**
- Use: https://coolors.co/
- Or: https://color.adobe.com/

---

### 💼 4. Add Your Projects

**Location:** `src/components/Projects.js`

```javascript
// Line 15-25: Replace placeholder projects
const projects = [
  {
    title: 'Your Project Name',
    description: 'Detailed description of what this project does and technologies used.',
    tags: ['React', 'Node.js', 'MongoDB'],  // Your tech stack
    image: require('../assets/project1.png'),  // Add project image
    github: 'https://github.com/yourusername/project',
    live: 'https://yourproject.com'
  },
  // Add more projects...
];
```

**Project images:**
1. Add images to `src/assets/` folder
2. Recommended size: 800x600px
3. Format: PNG or JPG

---

### 🔗 5. Update Social Media Links

#### **Hero Section** (`src/components/Hero.js`)
```javascript
// Line 130-150: Update social links
<motion.a href="https://github.com/yourusername" ...>
  <FaGithub />
</motion.a>
<motion.a href="https://linkedin.com/in/yourprofile" ...>
  <FaLinkedin />
</motion.a>
```

#### **Contact Section** (`src/components/Contact.js`)
```javascript
// Line 60-70: Update social links array
const socialLinks = [
  { 
    icon: <FaGithub />, 
    name: 'GitHub', 
    url: 'https://github.com/yourusername',
    color: '#333' 
  },
  // Update other links...
];
```

---

### 📧 6. Update Contact Information

**Location:** `src/components/Contact.js`

```javascript
// Line 140: Update email
<p className="info-text">your.email@example.com</p>

// Line 50-60: Add form submission logic
const handleSubmit = (e) => {
  e.preventDefault();
  
  // Option 1: Send to your email service
  // Option 2: Use FormSubmit: https://formsubmit.co/
  // Option 3: Use EmailJS: https://www.emailjs.com/
  
  // Example with FormSubmit:
  fetch('https://formsubmit.co/your@email.com', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' }
  });
};
```

---

### 📄 7. Add Your Resume

1. Add your resume PDF to `public/` folder (e.g., `resume.pdf`)
2. Update Navbar button:

**Location:** `src/components/Navbar.js`
```javascript
// Line 65: Update resume link
<motion.button
  className="btn-glass resume-btn"
  onClick={() => window.open('/resume.pdf', '_blank')}
>
  <span>Download Resume</span>
</motion.button>
```

---

## Running the Project

### Development Mode
```bash
# Start the development server
npm start

# The app will automatically open at:
# http://localhost:3000

# Features in development mode:
# - Hot reload (automatic refresh on file changes)
# - Error messages in browser
# - React DevTools support
```

### View on Other Devices (Same Network)
```bash
# After running npm start, you'll see:
# Local: http://localhost:3000
# On Your Network: http://192.168.x.x:3000

# Use the network URL to test on:
# - Your phone
# - Tablet
# - Other computers
```

---

## Building for Production

### Create Production Build
```bash
# Build optimized version
npm run build

# This creates a 'build' folder with:
# - Minified JavaScript
# - Optimized CSS
# - Compressed images
# - Production-ready files
```

### Test Production Build Locally
```bash
# Install serve package
npm install -g serve

# Serve the build folder
serve -s build

# Open: http://localhost:3000
```

---

## Deployment

### Option 1: Netlify (Recommended - Easy)

#### Method A: Drag & Drop
1. Go to: https://app.netlify.com/drop
2. Drag your `build` folder
3. Done! You get a URL like: `yoursite.netlify.app`

#### Method B: GitHub Integration
1. Push code to GitHub
2. Go to Netlify → New site from Git
3. Select your repository
4. Build command: `npm run build`
5. Publish directory: `build`
6. Deploy!

**Custom Domain:**
- Netlify Settings → Domain Management
- Add your custom domain

---

### Option 2: Vercel (Also Easy)

1. Push code to GitHub
2. Go to: https://vercel.com
3. Import your repository
4. Vercel auto-detects React
5. Click Deploy
6. Done!

**Custom Domain:**
- Project Settings → Domains
- Add your custom domain

---

### Option 3: GitHub Pages

**Setup:**
1. Install gh-pages package:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/portfolio",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

4. Enable GitHub Pages:
   - Repository Settings → Pages
   - Source: gh-pages branch

---

## Troubleshooting

### Issue: `npm install` fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

### Issue: Port 3000 already in use

**Solution:**
```bash
# Kill process on port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

# Or use different port:
PORT=3001 npm start
```

---

### Issue: Framer Motion animations not working

**Solution:**
```bash
# Reinstall framer-motion
npm uninstall framer-motion
npm install framer-motion@latest
```

---

### Issue: Images not showing after deployment

**Solution:**
1. Use relative imports:
```javascript
// Instead of: src="../assets/image.png"
// Use:
import profileImage from '../assets/profile.png';

<img src={profileImage} alt="Profile" />
```

2. Or place images in `public/` folder:
```javascript
<img src="/images/profile.png" alt="Profile" />
```

---

### Issue: Smooth scroll not working

**Check:**
1. `react-scroll` is installed
2. Link `to` prop matches section `id`:
```javascript
// Navbar Link
<Link to="about" ...>

// Section
<section id="about" ...>
```

---

## 📱 Testing Checklist

Before deployment, test:

- [ ] All sections load correctly
- [ ] Navigation menu works
- [ ] Social media links open
- [ ] Contact form submits
- [ ] Resume downloads
- [ ] Responsive on mobile (use Chrome DevTools)
- [ ] Responsive on tablet
- [ ] All animations play smoothly
- [ ] No console errors (F12 → Console tab)
- [ ] Images load correctly
- [ ] Text is readable on all backgrounds

---

## 🎯 Performance Optimization

### Optimize Images
```bash
# Install sharp for image optimization
npm install sharp

# Or use online tools:
# - TinyPNG: https://tinypng.com/
# - Squoosh: https://squoosh.app/
```

### Code Splitting
Already implemented with React.lazy (if needed).

### Lighthouse Score
1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Click "Generate report"
4. Aim for 90+ score in all categories

---

## 📚 Additional Resources

- **React Documentation:** https://react.dev/
- **Framer Motion:** https://www.framer.com/motion/
- **CSS Tricks:** https://css-tricks.com/
- **MDN Web Docs:** https://developer.mozilla.org/

---

## 🆘 Need Help?

If you encounter issues:
1. Check console for errors (F12)
2. Read error messages carefully
3. Search error on Google/Stack Overflow
4. Check package versions compatibility

---

## ✅ Final Steps

After setup:
1. [ ] Test locally thoroughly
2. [ ] Optimize images
3. [ ] Update all personal info
4. [ ] Test on mobile devices
5. [ ] Build for production
6. [ ] Deploy to hosting
7. [ ] Test deployed version
8. [ ] Share your portfolio! 🎉

---

**Good luck with your portfolio! 🚀**

Made with ❤️ by Shyara Dharm
