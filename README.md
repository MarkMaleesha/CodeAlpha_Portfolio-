# Premium QA Engineering Portfolio Site

A world-class, premium personal portfolio website built for **Maleesha Nanayakkara**, an Associate QA Engineer and Software Engineering graduate. Inspired by modern, minimal design guidelines from premium tech brands like Stripe, Linear, Apple, and Vercel. 

This website features dark mode by default with an optional light theme toggle, glassmorphism cards, responsive timeline visualizers, interactive metrics counter tickers, modular form validation, and highly optimized SEO/Accessibility configurations.

---

## 🚀 Key Features

*   **Design & Layout**: Pure HTML5/CSS3 (No bulky frameworks like Bootstrap). Designed utilizing modern CSS grids, flexbox elements, and sleek custom animations.
*   **Theme Engine**: Dark theme by default with a seamless light theme toggle. Remembers user preference using `localStorage`.
*   **Performance Optimization**: Fast asset loading, zero dependency framework footprint, and lightweight vector graphics (using Lucide CDN).
*   **Accessibility & SEO**: Semantic tags, ARIA attributes, structured metadata (JSON-LD), schema support, Open Graph metadata, and a sitemap/robots.txt bundle.
*   **Interactive QA Elements**: Dynamic custom text typing effect in the hero panel, auto-running stats counter (in-viewport), interactive form fields validation, and static-demo popup simulation modlets.

---

## 📂 Folder Structure

```
Portfolio Site/
├── index.html          # Main HTML structure with SEO schema & SEO Meta tags
├── README.md           # Documentation and deployment guidelines
├── robots.txt          # Crawler directives
├── sitemap.xml         # XML sitemap structure
├── styles/
│   └── main.css        # Modular design tokens, typography, layouts & keyframes
├── js/
│   └── main.js         # Core theme control, validations, observers & typing effects
└── assets/
    ├── profile.png     # Professional portrait image 
    ├── projects/
    │   ├── web.png        # General web application thumbnails
    │   ├── mobile.png     # Mobile application graphics
    │   └── dashboard.png  # QA Metrics/IoT dashboard graphics
    └── Maleesha_Nanayakkara_Resume.pdf  # ATS-ready resume file (Placeholder)
```

---

## 🛠️ Customization Guide

### 1. Update the Personal Details
Open `index.html` and edit the following areas:
*   `<title>` and metadata keywords/description.
*   The JSON-LD `<script type="application/ld+json">` block for schema optimization.
*   Name, education degrees, timelines, and descriptions.

### 2. Update the Resume PDF
Replace the file `assets/Maleesha_Nanayakkara_Resume.pdf` with your updated Curriculum Vitae. Ensure the filename matches exactly to preserve the download and preview button links.

### 3. Change Hero Typing Roles
To change the list of cycling professions in the hero banner, open `js/main.js` and modify the array in line 31:
```javascript
const keywords = ['Manual Tester', 'QA Engineer', 'API Tester', 'SQL Enthusiast', 'Front-End Developer'];
```

### 4. Customizing Color Themes
Theme styles are centralized using CSS Variables in `styles/main.css`. You can customize key coloring hues inside the `:root` selector:
```css
--primary-color: #6366f1;   /* Indigo Accent */
--secondary-color: #14b8a6; /* Teal Accent */
```

---

## 💻 Local Development

To run this project locally without issues:

### Method A: VS Code Live Server Extension (Recommended)
1. Install the **Live Server** extension in Visual Studio Code.
2. Open the project folder in VS Code.
3. Click the **Go Live** button at the bottom-right corner of the editor.

### Method B: Local Serve Node Server
If Node.js is installed, run:
```bash
npx serve
```
This serves the project directory at `http://localhost:3000`.

---

## 🌐 Deploy to GitHub Pages

GitHub Pages is the easiest way to host this static website for free.

### Step 1: Create a GitHub Repository
1. Log in to your GitHub account.
2. Create a new repository named `maleeshananayakkara.github.io` (replace `maleeshananayakkara` with your exact GitHub username).
3. Set the repository to **Public** and do not initialize with a README.

### Step 2: Initialize Git and Commit Code
Open a terminal in your local project folder and run:
```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "feat: Initial commit of premium QA engineering portfolio site"

# Link local repository to GitHub
git remote add origin https://github.com/your-username/your-repo-name.git

# Push code to master/main branch
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to the **Settings** tab of your repository on GitHub.
2. Click **Pages** in the left-hand sidebar menu.
3. Under the **Build and deployment** section, select **Deploy from a branch** as the source.
4. Select the **main** branch and folder as **/** (root), then click **Save**.
5. After a few minutes, your portfolio will be live at `https://your-username.github.io/`.
