# Deepak Poojari - Premium Software Developer Portfolio

A modern, premium personal portfolio website for Deepak Poojari, MCA Student (2026), Java Full Stack Developer & Python Developer.

## Features

### Design & UI
- Premium dark/light mode with smooth toggle
- Glassmorphism card designs with soft shadows and rounded corners
- Modern light green (#4ADE80) & emerald green accents
- Rich charcoal dark background / Clean white light background
- Smooth gradients and premium spacing
- Clean typography with Inter & JetBrains Mono fonts

### Animations & Interactions
- DP initials loading screen
- Scroll progress indicator
- Animated cursor glow (desktop only)
- Floating background particles
- Hero typing animation (Java/Python/Software Developer/MCA Student)
- Mouse parallax effect on hero section
- Fade-up scroll animations (AOS)
- Skill bars with shimmer effect
- Project cards 3D tilt on hover
- Animated section dividers
- Hover lift effects on all cards
- Back-to-top floating button
- Sticky navbar with scroll state
- Active section highlighting while scrolling

### Sections
1. **Hero** - Full screen with photo, name, typing animation, CTAs
2. **About** - Education, career objective, skills stats, interests
3. **Skills** - Categorized cards with animated proficiency bars
4. **Featured Projects** - VisionFit, WhatsApp Sentiment, PriceSense
5. **Education Timeline** - Vertical animated timeline (MCA + BCA)
6. **Certificates** - Responsive certificate cards
7. **Resume** - Preview card + download/view buttons
8. **Contact** - Info cards + contact form
9. **Footer** - Thank you, socials, copyright

### Technical
- Pure HTML5 / CSS3 / JavaScript ES6 (no frameworks)
- Bootstrap 5 responsive grid
- Font Awesome icons
- AOS scroll animations
- Typed.js typing effect
- Particles.js floating particles
- Modular CSS files (theme.css, style.css, responsive.css)
- Modular JS files (theme.js, animations.js, main.js)
- Semantic HTML5 tags
- SEO meta tags & OG/Twitter cards
- Accessibility: aria labels, reduced motion support
- Lazy loading ready
- Fully responsive: Desktop, Laptop, Tablet, Mobile

## Folder Structure

```
/
├── index.html              Main HTML file
├── css/
│   ├── theme.css           Dark/Light theme variables & glassmorphism
│   ├── style.css           Main styles, layouts, animations
│   └── responsive.css      Breakpoint optimizations
├── js/
│   ├── theme.js            Theme toggle + localStorage persistence
│   ├── animations.js       Particles, Typed, AOS, Parallax, Skills
│   └── main.js             Navbar, Scroll, Form, Loader, Cursor
├── images/
│   ├── profile.jpg         (Add your profile photo)
│   ├── projects/           (Add project screenshots)
│   └── certificates/       (Add certificate images)
├── assets/
│   └── resume.pdf          (Add your resume PDF)
└── README.md
```

## Getting Started

1. Open `index.html` directly in a browser, or
2. Serve with a local server:
   ```powershell
   python -m http.server 8080
   ```
3. Visit `http://localhost:8080`

## Customization

### Personal Info
Edit `index.html` to update name, texts, links (mailto, GitHub, LinkedIn), etc.

### Theme Colors
Edit CSS variables in `css/theme.css` (`:root`, `[data-theme="dark"]`, `[data-theme="light"]`).

### Skills / Projects / Education / Certificates
Edit corresponding sections in `index.html`.

### Resume
Place your PDF at `assets/resume.pdf`.

### Images
- Profile: `images/profile.jpg`
- Projects: `images/projects/`
- Certificates: `images/certificates/`

## Keyboard Shortcuts

- `Ctrl + T` (or `Cmd + T` on Mac) - Toggle dark/light theme

## License

Personal portfolio - © Deepak Poojari
