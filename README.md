# NovaCare RCM Solution — React Version

A React.js conversion of the NovaCare RCM Solution website. This project preserves the original layout, styling, and content while restructuring everything into reusable React components.

## 📦 Tech Stack

- **React 18** with hooks
- **Vite** (fast dev server & build tool)
- **React Router v6** (page navigation)
- **Bootstrap 5** + Bootstrap Icons
- **Swiper.js** (top hero carousel)
- **AOS** (scroll animations)
- **Tawk.to** chat widget (loaded via index.html)

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your asset files

Copy your original site's `assets/` folder and `favicon_io/` folder into the `public/` directory so the structure looks like:

```
public/
├── assets/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── head1.jpeg
│   │   ├── head2.jpeg
│   │   ├── img1.jpeg
│   │   ├── img3.jpeg
│   │   └── ...
└── favicon_io/
    ├── favicon.ico
    ├── favicon-16x16.png
    ├── favicon-32x32.png
    ├── apple-touch-icon.png
    └── site.webmanifest
```

### 3. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 4. Build for production

```bash
npm run build
```

The optimized output goes into the `dist/` folder, ready to deploy to any static host (Netlify, Vercel, GitHub Pages, cPanel, etc.).

```bash
npm run preview
```

To preview the production build locally.

## 📁 Project Structure

```
novacare-react/
├── index.html              # HTML entry point + SEO + Tawk.to script
├── package.json
├── vite.config.js
├── public/                 # Static assets (copy your /assets here)
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Router setup
    ├── assets/
    │   └── css/
    │       └── style.css   # All custom styles
    ├── components/
    │   ├── Header.jsx      # Top navbar
    │   ├── Footer.jsx      # Footer
    │   └── TopCarousel.jsx # Swiper hero carousel
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Services.jsx
        ├── Specialties.jsx
        ├── WhyChooseUs.jsx
        └── Contact.jsx
```

## ✏️ Customization Notes

- **Phone / email / address** — change in `Header.jsx`, `Footer.jsx`, and `Contact.jsx`.
- **Carousel slides** — edit the `slides` array in `src/components/TopCarousel.jsx`.
- **Services list** — edit the `services` array in `src/pages/Services.jsx`.
- **Specialties list** — edit the `specialties` array in `src/pages/Specialties.jsx`.
- **Contact form** — currently uses a placeholder submit handler in `src/pages/Contact.jsx`. Hook it up to your backend, Formspree, EmailJS, or any service of your choice.
- **Tawk.to chat** — already embedded in `index.html` using your existing widget ID.
- **SEO meta tags** — edit in `index.html`.

## 🎨 Styling

All custom CSS lives in `src/assets/css/style.css` and follows the same class naming as the original site. Bootstrap utility classes work everywhere out of the box.

## 📝 Notes on Pages

The **Home** page is a 1:1 conversion of your original `index.html` content. The other pages (About, Services, Specialties, Why Choose Us, Contact) were built with the same design system since their original HTML wasn't included — feel free to swap in the exact content you have on your live site.
