# Shyara Dharm - Portfolio Website

A modern, responsive, and interactive portfolio website built with React, featuring smooth animations, 3D effects, and glassmorphism design.

## 🎨 Design Features

- **Color Palette:**
  - Primary: #EFD28D
  - Secondary: #FF7700
  - Tertiary: #001242
  - Font Color: #000022

- **Design Elements:**
  - Glassmorphism effects
  - Smooth scroll animations
  - 3D animated components
  - Responsive design (Desktop, Tablet, Mobile)
  - Interactive hover effects
  - Gradient backgrounds
  - Premium typography

## 🚀 Technologies Used

- React 18.2.0
- Framer Motion (Animations)
- React Icons
- React Scroll
- CSS3 with modern features

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

3. **Build for Production:**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
shyara-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js & Navbar.css
│   │   ├── Hero.js & Hero.css
│   │   ├── About.js & About.css
│   │   ├── Skills.js & Skills.css
│   │   ├── Projects.js & Projects.css
│   │   ├── Contact.js & Contact.css
│   │   └── Footer.js & Footer.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Sections

### 1. Hero Section
- Two-column layout
- Animated introduction text
- Profile photo placeholder (replace with your photo)
- Social media links
- Call-to-action buttons
- Floating background elements

### 2. About Section
- Personal bio
- Statistics (age, experience, projects)
- Highlight cards (skills, values)
- Animated decorative elements

### 3. Skills Section
- Interactive skill cards
- Technology icons (HTML, CSS, JS, React, Node, Express, MongoDB, Figma)
- Animated progress bars
- Hover effects with color gradients

### 4. Projects Section
- 6 project cards (placeholders)
- Hover overlays with GitHub/Live links
- Technology tags
- Parallax effects

### 5. Contact Section
- Contact form (Name, Email, Message)
- Social media links
- Availability status
- Email information

### 6. Footer
- Branding
- Copyright information
- Animated wave background

## 🎨 Customization Guide

### Replace Profile Photo
1. Add your photo to `src/assets/` folder
2. In `Hero.js`, replace the placeholder SVG with:
   ```jsx
   <img src={require('../assets/your-photo.png')} alt="Shyara Dharm" />
   ```
3. Use a photo with transparent background for best results

### Update Projects
In `Projects.js`, replace the placeholder data:
```javascript
const projects = [
  {
    title: 'Your Project Name',
    description: 'Project description',
    tags: ['React', 'CSS', 'API'],
    image: require('../assets/project1.png'), // Add your project image
    github: 'https://github.com/yourusername/project',
    live: 'https://yourproject.com'
  }
];
```

### Update Contact Info
In `Contact.js`:
- Change email address
- Update social media links
- Modify form submission logic

### Change Colors
Update CSS variables in `src/index.css`:
```css
:root {
  --primary: #EFD28D;
  --secondary: #FF7700;
  --tertiary: #001242;
  --font-color: #000022;
}
```

## 📱 Responsive Breakpoints

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px
- Small Mobile: < 480px

## 🌟 Features

- ✅ Fully Responsive
- ✅ Smooth Scroll Navigation
- ✅ Animated Components
- ✅ Glassmorphism Design
- ✅ Interactive Hover Effects
- ✅ Mobile Menu
- ✅ Form Validation
- ✅ SEO Friendly
- ✅ Fast Loading
- ✅ Cross-browser Compatible

## 🔧 Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 📝 Notes

- All images are placeholders - replace with your actual content
- Update social media links with your profiles
- Add your resume file for the download button
- Configure form submission backend (currently shows alert)

## 🚀 Deployment

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Or connect your GitHub repository

### Deploy to Vercel
1. Import your GitHub repository
2. Vercel will auto-detect React
3. Deploy with one click

## 📄 License

This project is open source and available for personal use.

## 👨‍💻 Author

**Shyara Dharm**
- Age: 21
- Role: Web Developer & UI/UX Designer
- Email: shyara@example.com

---

Made with ❤️ and ⚡ by Shyara Dharm
