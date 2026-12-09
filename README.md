# David Olson — Personal Portfolio

A three-part static website for GitHub Pages:

- `index.html` — home page and overview
- `background.html` — education, experience, interests, and personal background
- `statistics/index.html` — statistics projects, coursework, methods, and tools
- `art/index.html` — marker artwork gallery and creative process
- `assets/` — shared CSS and JavaScript
- `art/images/` — add photos/scans of artwork here

## Preview locally

Open `index.html` in a browser. For the best local preview, use a simple local web server or VS Code Live Server.

## Publish with GitHub Pages

1. Create a GitHub repository named `YOUR-USERNAME.github.io` (replace with your GitHub username).
2. Upload the contents of this folder to the repository root. Do not upload the outer zip folder itself.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. After GitHub finishes deploying, your site will be available at `https://YOUR-USERNAME.github.io/`.

## Add your marker artwork

1. Put a photo or scan in `art/images/`, e.g. `marker-landscape-01.jpg`.
2. In `art/index.html`, replace one placeholder block:
   `<div class="placeholder-art">...</div>`
   with:
   `<img src="images/marker-landscape-01.jpg" alt="Marker landscape drawing on paper">`
3. Update the title, medium, year, and description beneath it.

## Personalize before publishing

- Replace the generic GitHub and LinkedIn profile links in the footer with your profile URLs.
- Confirm dates and descriptions in `background.html`.
- Add repository links to statistics project cards when those repositories are ready.
- Only list software and methods you have actually used; expand the skills section as you learn more.
