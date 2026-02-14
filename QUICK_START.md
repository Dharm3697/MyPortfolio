# ⚡ Quick Start Guide

## 🚀 Get Your Portfolio Running in 5 Minutes!

### Step 1: Extract Files
```bash
# Extract the ZIP file to your desired location
unzip shyara-portfolio-complete.zip
cd shyara-portfolio
```

### Step 2: Install Dependencies
```bash
npm install
```
⏱️ *This will take 2-3 minutes*

### Step 3: Start Development Server
```bash
npm start
```

🎉 **Done!** Your portfolio will open at `http://localhost:3000`

---

## 📝 Essential Customizations

### 1. Update Your Name
**File:** `src/components/Hero.js` (Line 62)
```javascript
Hi, I'm <span className="gradient-text">Your Name Here</span>
```

### 2. Add Your Photo
1. Place your photo in `src/assets/your-photo.png`
2. **File:** `src/components/Hero.js` (Line 150)
```javascript
<img src={require('../assets/your-photo.png')} alt="Your Name" />
```

### 3. Update Projects
**File:** `src/components/Projects.js` (Line 15)
```javascript
const projects = [
  {
    title: 'Project Name',
    description: 'Project description',
    tags: ['React', 'CSS'],
    image: require('../assets/project1.png')
  }
];
```

### 4. Update Social Links
**File:** `src/components/Hero.js` (Line 130)
**File:** `src/components/Contact.js` (Line 60)
```javascript
<a href="https://github.com/yourusername">
<a href="https://linkedin.com/in/yourprofile">
```

### 5. Update Email
**File:** `src/components/Contact.js` (Line 145)
```javascript
<p className="info-text">your.email@example.com</p>
```

---

## 🎨 Change Colors

**File:** `src/index.css` (Line 1-6)
```css
:root {
  --primary: #EFD28D;    /* Your primary color */
  --secondary: #FF7700;   /* Your secondary color */
  --tertiary: #001242;    /* Your dark color */
}
```

---

## 🌐 Deploy in 2 Minutes

### Option 1: Netlify (Easiest)
```bash
npm run build
```
1. Go to https://app.netlify.com/drop
2. Drag the `build` folder
3. Done! 🎉

### Option 2: Vercel
```bash
npm run build
```
1. Go to https://vercel.com
2. Import your GitHub repo
3. Click Deploy

---

## 📱 Test on Mobile
After running `npm start`, look for:
```
On Your Network: http://192.168.x.x:3000
```
Open this URL on your phone (same WiFi network)

---

## ❓ Common Issues

### Port 3000 in use?
```bash
PORT=3001 npm start
```

### Installation fails?
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

---

## 📚 Full Documentation
See `SETUP_GUIDE.md` for detailed instructions!

---

**Ready to build your amazing portfolio! 🚀**
