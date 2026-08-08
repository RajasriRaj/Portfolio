# Developer Portfolio Template

A modern, responsive personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

All personal content lives in one place: `src/data/portfolioData.js`. Update that file (and swap images/PDFs) to keep your portfolio current throughout your career—without redesigning the UI.

---

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

---

## Project structure

```text
src/
├── components/          # Navbar, Hero, About, Skills, … Footer
├── context/             # Theme (light/dark) provider
├── data/
│   └── portfolioData.js # ★ Edit this file to update content
├── utils/
├── App.jsx
├── main.jsx
└── index.css
public/
├── favicon.svg
├── profile-placeholder.svg
├── projects/
└── resume/              # Put your PDF here
```

---

## 1. Change personal information

Edit **`src/data/portfolioData.js`**.

Update:

- `personal` — name, title, bio, email, location, profile image, resume path
- `seo` — page title, meta description, Open Graph image
- `socialLinks` — GitHub, LinkedIn, email, etc.
- `stats` — years of experience, projects, technologies, awards
- `footer` — tagline

Replace every `[YOUR …]` / `[COMPANY …]` placeholder with your real content.

---

## 2. Add a project

In `portfolioData.projects`, append:

```js
{
  id: 'proj-6',
  title: 'My New Project',
  shortDescription: 'One-line summary.',
  detailedDescription: 'Longer story: problem, approach, outcome.',
  image: '/projects/my-project.png',
  technologies: ['React', 'FastAPI'],
  github: 'https://github.com/you/repo',
  demo: 'https://your-demo.com',
  video: '',
  category: 'Full Stack',
  featured: true,
},
```

Put the image in `public/projects/`. Set `featured: true` to show it in the Featured row. Categories power the filter chips (`projectCategories`).

---

## 3. Add a skill

In `portfolioData.skills`:

```js
{ name: 'New Technology', category: 'Frontend', level: 'Intermediate' },
```

Categories group automatically. Optional preferred order: `skillCategoryOrder`.

---

## 4. Add experience

In `portfolioData.experience`:

```js
{
  id: 'exp-3',
  company: 'Acme Inc.',
  role: 'Software Engineer',
  location: 'Remote',
  startDate: '2026',
  endDate: 'Present',
  description: 'What you owned.',
  responsibilities: ['Shipped X', 'Improved Y'],
  technologies: ['React', 'Python'],
  achievements: ['Reduced latency by 40%'],
},
```

---

## 5. Education, achievements, certifications

Same pattern—push new objects into:

- `education`
- `achievements`
- `certifications`

No component changes required.

---

## 6. Change profile photo

1. Add your image to `public/` (e.g. `public/profile.jpg`).
2. Set in data:

```js
profileImage: '/profile.jpg',
```

---

## 7. Change resume

1. Place the PDF at `public/resume/my-resume.pdf` (any filename is fine).
2. Set:

```js
resume: '/resume/my-resume.pdf',
```

Hero + Resume sections use this path.

---

## 8. Contact form

Frontend validation is included. To connect a backend later, set:

```js
contact: {
  formEndpoint: 'https://formspree.io/f/your-id', // or your API
  mailtoFallback: true,
}
```

If `formEndpoint` is empty and `mailtoFallback` is true, a validated form opens the user’s email client.

---

## 9. Theme

Light/dark mode toggle is in the navbar. Preference is saved in `localStorage`.

---

## 10. Deploy

### Vercel

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.

### Netlify

1. New site from Git.
2. Build command: `npm run build`
3. Publish directory: `dist`

Or drop the `dist` folder after `npm run build`.

### GitHub Pages

1. In `vite.config.js`, set `base` to your repo name:

```js
base: '/Portfolio/',
```

2. Build, then deploy the `dist` folder (e.g. `gh-pages` branch or GitHub Actions).

---

## Design notes

- Content and presentation are separated on purpose.
- Missing or placeholder links (`[YOUR GITHUB]`, etc.) are handled gracefully (non-clickable or hidden actions).
- Images fall back to SVG placeholders if a path is wrong.
- Animations respect `prefers-reduced-motion`.

---

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm install`     | Install dependencies     |
| `npm run dev`     | Local development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |

---

Designed as a **reusable portfolio framework**—edit data and assets, keep shipping.
