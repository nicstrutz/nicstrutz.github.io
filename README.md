# Nic Strutz — Personal website

A static, dependency-free website for GitHub Pages. No install or build step.

## Run locally
Open index.html in a browser, or open this folder in VS Code and run `python3 -m http.server 8000` in its Terminal. Visit http://localhost:8000.

## Publish
Copy the contents of this folder (not the folder itself) into your cloned `nicstrutz.github.io` repository. Keep the existing hidden `.git` folder. In GitHub Desktop, review the changes, enter a commit summary, commit to main, then Push origin. GitHub Pages will rebuild automatically. Only publish once you have reviewed all the content.

## Customize before publishing
- Check the biographical text, dates, titles and project descriptions. These are draft descriptions, not a verified CV.
- All four SVG project visuals are original illustrative schematics, not real research data or photos. Replace them with images you own or have permission to share, updating the paths and alt text in index.html and the corresponding project pages.
- Add approved CV PDF as `assets/cv.pdf`. In cv.html replace the `<div class="placeholder">…</div>` with `<a class="pill primary" href="assets/cv.pdf" download>Download CV (PDF)</a>`.
- Add your verified email address and LinkedIn URL in the contact section of index.html. No email address or LinkedIn URL has been guessed.
- Replace the about-page personal photo/hobbies placeholder with your own text and photography.
- Add approved poster PDFs and publication links in the publications section. Do not upload unpublished or confidential work without permission.
- Edit CSS variables at the top of style.css to adjust colors.

## Structure
index.html — scrolling home page
about.html — personal background
cv.html — experience and future PDF link
projects/ — four project pages
assets/ — original SVG illustrations and icon
style.css — responsive layout and theme
script.js — theme, navigation, reveal effects, draggable procedural crystal and illustrative growth diagram

The crystal is a 3D projected procedural mesh drawn on a 2D canvas, not tomography data. The growth-front diagram is schematic and not predictive. Both work without third-party libraries. Reduced motion preferences disable automatic crystal rotation and scroll reveals.
