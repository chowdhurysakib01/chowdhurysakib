# Sakibul Hasan Chowdhury — Academic Portfolio

A responsive, single-page academic portfolio inspired by the clean academic layout of the reference website. Built with HTML, CSS, and vanilla JavaScript.

## Included

- `index.html` — all portfolio sections and content
- `css/style.css` — responsive styling
- `js/script.js` — mobile navigation and publication filters
- `assets/me.jpg` — replaceable profile-photo placeholder
- `assets/cv.pdf` — the CV supplied for this portfolio
- `assets/images/favicon.svg` — site icon
- `LICENSE` — MIT License for the website source code
- `CONTENT-NOTICE.md` — note about personal content and licensing

## Before publishing

1. Replace `assets/me.jpg` with your actual portrait. Keep the exact filename `me.jpg`.
2. If your CV changes later, replace `assets/cv.pdf` with the new PDF. Keep the exact filename `cv.pdf`.
3. Review all publication statuses before publishing; update the page whenever a paper changes status.
4. Test all profile and DOI links.

## Preview locally

### Option A — easiest
Open `index.html` in Chrome.

### Option B — VS Code
1. Open this extracted folder in VS Code.
2. Install the **Live Server** extension if you do not already have it.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

## Publish to the existing GitHub repository

Repository: https://github.com/chowdhurysakib01/ChowdhurySakib

1. Download and extract `sakibul-portfolio.zip`.
2. Open the extracted folder. You should see `index.html`, `css`, `js`, `assets`, `LICENSE`, and this README.
3. Open your GitHub repository in Chrome.
4. Choose **Add file → Upload files**.
5. Upload the *contents* of the extracted folder. Do not upload the outer folder as one nested folder.
6. If GitHub asks whether to replace existing files, review the list. Keep your existing repository `LICENSE` if it already has your preferred MIT copyright notice; otherwise use the included one.
7. Enter a commit message such as `Add academic portfolio website`.
8. Click **Commit changes**.

### Enable GitHub Pages

1. In the repository, open **Settings**.
2. Select **Pages** from the left sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set branch to **main** and folder to **/(root)**.
5. Click **Save**.
6. Wait for GitHub Pages to finish deploying. Refresh the Pages screen if needed.

### Expected website URL

Because the current repository is named `ChowdhurySakib`, the project-site URL should be:

https://chowdhurysakib01.github.io/ChowdhurySakib/

To use the shorter root URL `https://chowdhurysakib01.github.io/`, the repository itself must be named exactly `chowdhurysakib01.github.io`.

## Change your photo

1. Open `assets`.
2. Delete or replace the existing `me.jpg`.
3. Copy your real portrait into the `assets` folder.
4. Rename the portrait exactly to `me.jpg`.
5. Commit the change to GitHub.

No HTML editing is required for the photo replacement.

## MIT License and content

The MIT License is for the website's source code. Your CV, personal photograph, personal information, and original research materials are not automatically relicensed under MIT. See `CONTENT-NOTICE.md`.
