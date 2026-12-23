# Requests
Set up this repository as a static project website using Eleventy (Node.js, no Ruby), deployed to GitHub Pages via GitHub Actions.

The design was made in Claude Design. It is already unzipped and located in the subfolder `.design` (a hidden folder, note the leading dot). If you can't find it, ask me.

Write everything you add in English: the README, metadata, alt texts, code comments, commit messages and workflow step names. The website content is already in English; keep it as it is.

Tasks:
1. Review the HTML, CSS and assets in `.design` before changing anything. Leave that folder unchanged as a reference and work on copies.
2. Treat the design as the source of truth. Keep the look, layout and responsive behaviour unchanged.
3. Extract the header (including the navigation menu) and the footer into reusable Eleventy includes, and create a shared base layout that uses them. No page should contain its own copy of the header or footer.
4. If header or footer differ between pages, tell me the differences and propose how to unify them. Highlight the current page in the menu automatically.
5. Convert all pages to use the base layout. Put CSS and assets into a clean folder structure outside `.design` and remove duplicated styles where this doesn't change the appearance. The built site must not depend on files inside `.design`.
6. Make sure all links and asset paths work both locally and under the GitHub Pages project path (/<repository-name>/).
7. Self-host all external resources. The built site must not load anything from Google or any other third party: no Google Fonts links, `@import` rules, preconnect hints, CDN scripts, stylesheets, icons or images. Download the required fonts (only the weights, styles and character sets actually used, including German umlauts), store them in the repository as WOFF2 with their license files, and declare them with local `@font-face` rules. If something can't be downloaded or its license doesn't allow self-hosting, tell me instead of leaving the external link or silently substituting it. Ordinary clickable links to other websites are fine.
8. Rename images and other assets with meaningless names (numbers, hashes, "image1") to descriptive, lowercase, hyphenated names based on what they show or are used for. Look at each image before naming it, and update every reference.
9. Add search engine and social media metadata through a shared head include, with individual values for each page:
   - `<title>`, meta description, meta keywords, canonical URL, language, viewport and favicon.
   - Open Graph and X/Twitter card tags, including a suitable preview image (ideally 1200×630) made from the existing design.
   - Structured data (JSON-LD), `sitemap.xml` and `robots.txt`.
   - Meaningful alt texts for images.
   Write the titles, descriptions, keywords and social media texts yourself, based only on the actual page content. Don't invent features or claims. Keep the values in each page's front matter, define the site URL in one central place, and use absolute URLs where required (canonical, Open Graph, sitemap).
10. Add a GitHub Actions workflow that builds the site and deploys it to GitHub Pages on every push to the default branch.
11. Write a thorough README, aimed at someone who has never used Node.js or Eleventy. It must cover:
   - Requirements: what to install (Git, Node.js with npm), the minimum versions, how to install them on Windows, macOS and Linux, and how to check the installed versions.
   - Setup: how to clone the repository and install all project packages (`npm ci`).
   - Local preview: the command to start the development server, the local URL, live reload and how to stop the server.
   - Production build: the command and where the output goes.
   - Maintenance: how to add a page (including its metadata), edit the menu, header and footer, and add or update packages.
   - Deployment: how publishing works and which GitHub settings are needed.
   - Troubleshooting: common problems such as wrong Node.js version, port already in use and broken paths.
   Declare all dependencies in `package.json`, commit `package-lock.json`, specify the Node.js version (`engines` and `.nvmrc`) and provide `npm start` and `npm run build` scripts.

Before you finish, run the build and compare the generated pages with the original design. Follow the README steps from a fresh clone to confirm they work. Check that no image references are broken and every page has its metadata. Search the build output for resources loaded from third-party hosts and check in a browser, if possible, that no such requests happen. Then tell me what you changed, list the generated titles and descriptions for review, and say what you could not verify and which GitHub settings I need to adjust myself.



