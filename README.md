# FITCLUB — Modern Fitness & Gym Website

A modern, responsive, high-performance gym and fitness club website inspired by FitClub. Built with clean semantic HTML5, modern CSS3 (Flexbox, CSS Grid, Glassmorphism, CSS Custom Properties), and vanilla JavaScript.

- **🌐 Live Demo (GitHub Pages):** [https://saurabh1616.github.io/fitclub-gym-website/](https://saurabh1616.github.io/fitclub-gym-website/)
- **📦 GitHub Repository:** [https://github.com/Saurabh1616/fitclub-gym-website](https://github.com/Saurabh1616/fitclub-gym-website)
- **⚡ Deploy to Vercel in 1-Click:** [Deploy with Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSaurabh1616%2Ffitclub-gym-website)

---

## ⚡ Features

- **Responsive Modern Design:** Fully responsive layout with mobile-first approach, tested across desktop, tablet, and mobile screens.
- **Hero Showcase:** Bold typography, transparent outlined text effect, dynamic ambient blur glow, and quick gym stats counter (Active Members, Expert Coaches, Programs, Success Rate).
- **Programs Section:** Interactive program cards with hover effects for Strength Training, Physical Fitness, Fat Loss, and Muscle Gain.
- **Classes & Facilities:** High-energy class showcase with dual-layered image visuals and feature checkmarks.
- **Perks & Why Choose Us:** Floating 4-feature grid highlighting personal training, practice sessions, gym management, and modern gear.
- **Transparent Pricing Plans:** 3-tier pricing tables with a highlighted "Most Popular" card, feature breakdown, and pre-selected checkout hooks.
- **Interactive BMI Calculator:** Real-time health metrics calculator with color-coded classification (Underweight, Normal, Overweight, Obese) and personalized program advice.
- **Member Review Slider:** Working customer testimonial slider with star ratings and auto-rotation.
- **Lead Capture Modal:** Interactive "Join Now / Free Trial" popup with form validation and confirmation toast notification.
- **Vercel & GitHub Ready:** Includes `vercel.json` with optimized headers and clean URLs.

---

## 📂 Project Structure

```text
fitclub-gym/
├── index.html          # Main HTML structure with semantic sections
├── style.css           # Modern stylesheet with CSS variables & responsive queries
├── main.js             # Mobile menu, BMI calculator, slider & modal logic
├── vercel.json         # Vercel deployment configuration
├── README.md           # Documentation & customization guide
└── images/             # Optimized image assets
    ├── logo.png        # FitClub Brand Logo
    ├── header.png      # Hero athlete visual
    ├── class-1.jpg     # Workout class visual 1
    ├── class-2.jpg     # Workout class visual 2
    ├── join.jpg        # Gym interior banner
    └── member.jpg      # Testimonial member avatar
```

---

## 🚀 Running Locally

You can preview the website using any local static file server:

### Option 1: Python
```bash
# In the project directory:
python -m http.server 3000
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Option 2: Node.js (npx serve)
```bash
npx serve .
```

### Option 3: Double click `index.html`
You can also open `index.html` directly in any web browser.

---

## 🎨 How to Customize

### 1. Colors & Branding
All primary theme colors are defined as CSS variables at the top of `style.css`:
```css
:root {
  --primary-color: #111317;       /* Main dark background */
  --primary-color-light: #1f2125; /* Card background */
  --secondary-color: #f9ac54;     /* Accent golden orange */
  --secondary-color-dark: #d79447;
  --text-light: #d1d5db;
  --white: #ffffff;
}
```
Simply change `--secondary-color` to any color (e.g., `#ef4444` for red, `#10b981` for emerald green, `#3b82f6` for electric blue) and the entire site will instantly update!

### 2. Logo & Images
Replace the files inside the `images/` directory with your own gym photos or brand logos.

### 3. Pricing & Currency
Update the pricing figures and features directly in `index.html` under `<section class="price__container">`.

---

## 🌐 Deployment

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root and follow the prompts.
3. Or link your GitHub repository on [vercel.com](https://vercel.com) for automatic CI/CD on every push.

---

## 📜 License
MIT License. Feel free to use and customize for personal or commercial gym projects!
