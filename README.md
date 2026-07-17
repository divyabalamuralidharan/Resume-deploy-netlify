# Premium React Portfolio

Production-ready personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, React Hook Form, Helmet, and Zustand.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- React Router
- Lucide React Icons
- React Intersection Observer
- React Helmet Async
- React Hook Form
- Zustand

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
	assets/
	components/
	constants/
	hooks/
	layouts/
	pages/
	sections/
	services/
	types/
	utils/
	App.tsx
	main.tsx
```

## Resume Content Source

All portfolio content is driven by:

- `src/constants/portfolioData.ts`

Update this file with your exact resume details to auto-update About, Experience, Skills, Projects, Achievements, and Contact sections.

## Resume Files

Place files in `public/`:

- `Divya_Resume.docx` for download button
- `resume.pdf` for inline preview iframe

If these files are missing, the buttons/preview will still render, but document links may not open.

## Features Implemented

- Premium recruiter-focused UI with light/dark mode
- Theme persistence using local storage
- Animated hero with typing effect
- Animated skill progress cards
- Experience timeline with scroll reveal
- Project cards with modal details
- Achievement cards
- Resume preview + download
- Contact form with validation and success state
- Scroll progress bar
- Custom cursor (desktop only)
- Subtle animated particle background
- SEO meta tags + Open Graph + Twitter + JSON-LD
- Accessible semantic structure and ARIA labels
