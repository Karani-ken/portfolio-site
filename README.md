# Portfolio site: Session 1 reference solution

A small multi-page React portfolio that covers everything from Session 1:
components, JSX, routing with React Router, and two ways of styling
(a CSS Module and Tailwind CSS).

## Run it

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).
Make a production build with `npm run build`, and test it with `npm run preview`.

## What maps to the practice tasks

| Task | Where |
| --- | --- |
| Navbar, Home, About and Skills components, each in its own file | `src/components/Navbar.jsx`, `src/pages/*.jsx` |
| Routes for `/`, `/about`, `/skills` and a Not Found page | `src/App.jsx` |
| `NavLink` highlights the current page | `src/components/Navbar.jsx` |
| Navbar styled with a CSS Module | `src/components/Navbar.module.css` |
| Pages styled with Tailwind classes | `src/pages/*.jsx` |
| Name and skills come from JavaScript variables | `src/data/profile.js` |

## Make it yours

Edit `src/data/profile.js`. Every page reads from it.

## Folder structure

```
src/
  components/
    Navbar.jsx
    Navbar.module.css
  data/
    profile.js
  pages/
    Home.jsx
    About.jsx
    Skills.jsx
    NotFound.jsx
  App.jsx
  main.jsx
  index.css
```

## Stretch ideas

- Add a Contact page with a form and a link to it in the navbar.
- Add a profile photo to the Home page.
- Make the layout more responsive with more `md:` and `lg:` classes.

## Deploying

On Vercel or Netlify, single-page apps need a rewrite so that refreshing
`/about` serves `index.html`. See the deployment slide in the course deck.
