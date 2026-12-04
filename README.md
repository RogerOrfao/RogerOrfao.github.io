# Roger Orfao – Personal Portfolio Website

COP 3835 – Designing Web Pages · Final Project

## Live links

- **GitHub Repository URL:** https://github.com/RogerOrfao/RogerOrfao.github.io
- **Published Website URL:** https://RogerOrfao.github.io/

## Project overview

This is my personal portfolio website. It introduces me, shows my skills, presents three projects and includes a contact form. It was built mobile-first and is published with GitHub Pages.

## Sections

1. **Home** – hero section with an introduction and two call-to-action buttons.
2. **About Me** – who I am, my education and my goals.
3. **Skills** – a structured table of my technical skills.
4. **Projects** – three projects rendered by JavaScript from an array of objects, with filter buttons.
5. **Contact** – an accessible form with HTML5 and JavaScript validation (no data is sent to a server).

## Technologies

- HTML5 (semantic landmarks, forms, tables)
- CSS3 (custom properties, Flexbox, CSS Grid, mobile-first media queries)
- JavaScript (DOM manipulation, event listeners, `localStorage`, `JSON.stringify()` / `JSON.parse()`)
- Git, GitHub and GitHub Pages

## Features

- Mobile-first layout tested at 375px, 768px and 1280px
- Accessible dropdown navigation: a **Menu** button with `aria-expanded` and `aria-controls` opens and closes the links on phones; works with touch, mouse and keyboard (Escape closes it). Horizontal navigation bar on tablet and desktop.
- Skip link, visible focus states, labeled form fields and text error messages
- Dark/light theme toggle that is remembered between visits
- Project gallery generated from an array of objects with a loop, and filtered by type
- Project data saved with `JSON.stringify()` and read back with `JSON.parse()`
- JavaScript form validation with error and success messages
- Optimized JPG images with lazy loading below the fold
- Respects reduced-motion preferences

## Folder structure

```
RogerOrfao.github.io/
├── index.html
├── style.css
├── script.js
├── README.md
├── github_links.txt
├── images/          (hero.jpg, project1.jpg, project2.jpg, project3.jpg)
├── wireframes/      (low_fidelity.jpg, high_fidelity.jpg)
└── documentation/   (performance_report.pdf, usability_testing.pdf)
```

## How to view

Open the published site at https://RogerOrfao.github.io/, or download the repository and open `index.html` in a browser.

## Notes

The hero image and project images are illustrations and screenshots I created for this project. No personal contact information is published; the contact form only validates input in the browser.
