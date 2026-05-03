# PuppyCare React

Vite + React port of the static PuppyCare site. Same CSS and pixel-perfect design.

## Setup

```bash
cd puppycare-react
npm install
npm run dev
```

Then open http://localhost:5173

## Routes

- `/` — Home page
- `/blog` — Single blog article page

## Structure

- `src/main.jsx` — entry, loads CSS and Router
- `src/App.jsx` — routes + shared header/footer
- `src/components/` — Header, Footer, NewsletterForm
- `src/pages/Home.jsx` — full home page
- `src/pages/Blog.jsx` — full blog article page
- `src/styles/` — original CSS (styles, components, blog, responsive)
- `public/assets/images/` — original PNG assets
