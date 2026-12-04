# Kaarthikeyan B — Developer Portfolio

Personal developer portfolio for **Kaarthikeyan B** (Software Engineer & final-year B.Tech Information Technology student at Sri Shakthi Institute of Engineering and Technology, Coimbatore).

##Deployed link
- https://krthi-portfolio.vercel.app/

## Tech Stack

- **Frontend:** React 19, Vite, CSS3
- **Animations:** Framer Motion
- **Icons:** Lucide React & custom SVG brand icons
- **Typography:** Space Grotesk & DM Sans

## Sections

- **Hero:** Introduction, resume download (`/Kaarthikeyan_B-FSD.pdf`), social links, and animated `developer.js` code card.
- **About:** Background, degree focus, location, and engineering summary.
- **Skills:** Programming languages, web technologies, software & cloud knowledge, databases, CS fundamentals, developer tools, and soft skills.
- **Projects:**
  - *Day Craft – Job Matching Platform* (Group Project, MERN stack)
  - *Exam Shield – Examination Monitoring System* (MERN stack)
- **Education & Credentials:** B.Tech IT, HSC, SSLC, NOVITECH Full Stack Developer Certification, and Smart India Hackathon (SIH) 2024 college-level shortlisting.
- **Contact & Footer:** Direct email (`mailto:` & copy-to-clipboard), phone link, profile links, and a `mailto:` message composer.

## Project Structure

```text
public/
  favicon.svg
  Kaarthikeyan_B-FSD.pdf
src/
  components/
    About.jsx / About.css
    Skills.jsx / Skills.css
    Projects.jsx / Projects.css
    Education.jsx / Education.css
    Contact.jsx / Contact.css
    Footer.jsx / Footer.css
    SocialIcons.jsx
  data/
    profile.js
  App.jsx / App.css
  index.css
  main.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run ESLint
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

Configured for static deployment on **Vercel** (`npm run build` outputs to `dist/`).
```
