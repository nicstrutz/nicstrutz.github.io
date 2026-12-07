# Nic Strutz — Personal website V3

Static GitHub Pages website. No build step.

## Editing text
Open the repository folder in VS Code. Use Cmd+Shift+F to search for an exact phrase across all files. Edit the words between HTML tags, preserving the tags. The HTML is split into readable lines.
- index.html: homepage, education, experience, posters, contact
- work.html: all work cards
- about.html: biography and personal interests
- cv.html: web CV and skills
- projects/*.html: individual project descriptions
- Navigation and footer: repeated in each HTML file; use global search for shared wording.
- script.js: generated interactive labels and behavior
- style.css: design

CV: assets/nicstrutz_cv.pdf. Photos: see assets/photos/README.md. Keep your own photos and CV when copying updates. Remove old projects/liquid-trees.html, projects/spark.html, projects/sneaker-impact.html and assets/liquid-trees.svg from your existing repository manually. Preview with python3 -m http.server 8000, then commit and push.
