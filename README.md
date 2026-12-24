# Website of SDD Amber

The public website of the [sdd-amber](https://github.com/andreashe/agent-plugin-sdd-amber) plugin for Claude Code, published at <https://andreashe.github.io/agent-plugin-sdd-amber-page/>.

It is a static website: [Eleventy](https://www.11ty.dev/), a small program that runs on [Node.js](https://nodejs.org/), turns the files in `src/` into plain HTML pages. You do not need to know either of them to follow this guide. All commands are typed into a terminal (on Windows for example PowerShell, on macOS and Linux the Terminal app).

## Requirements

- Git 2 or newer
- Node.js 24 or newer
- npm 11 or newer. npm downloads the packages the project needs; it comes with Node.js 24, so there is nothing extra to install.

### Installation

**Windows:** install Git from <https://git-scm.com/download/win> and the LTS installer of Node.js (version 24 or newer) from <https://nodejs.org/en/download>. With the Windows package manager the same is:

```
winget install Git.Git
winget install OpenJS.NodeJS.LTS
```

If PowerShell then answers an `npm` command with "running scripts is disabled on this system", see [Troubleshooting](#troubleshooting).

**macOS:** run `xcode-select --install` for Git and use the Node.js 24 installer from <https://nodejs.org/en/download>. With [Homebrew](https://brew.sh/):

```
brew install git node@24
```

Homebrew then shows how to put `node@24` on your `PATH`.

**Linux:** install Git with the package manager of your distribution (for example `sudo apt install git`). The Node.js packages of distributions are often old, so use a version manager such as [nvm](https://github.com/nvm-sh/nvm) or the downloads on <https://nodejs.org/en/download>. With nvm, run `nvm install` inside the project folder; it reads the version from `.nvmrc`.

### Check the versions

Open a new terminal, then:

```
git --version
node --version
npm --version
```

`node --version` must show `v24` or higher.

## Setup

```
git clone https://github.com/andreashe/agent-plugin-sdd-amber-page.git
cd agent-plugin-sdd-amber-page
npm ci
```

`npm ci` installs exactly the package versions recorded in `package-lock.json` into `node_modules/`.

## Local preview

```
npm start
```

Open <http://localhost:8080/> in a browser. The page reloads by itself when you save a file in `src/`. Press `Ctrl+C` in the terminal to stop the preview. If Windows then asks "Terminate batch job (Y/N)?", answer `Y`.

## Production build

```
npm run build
```

The finished website is written to `dist/`. That folder is created anew on every build and is not committed. Its links are relative, so the same files work at the root of a web server and in a sub-folder.

`npm test` builds the website and then checks it.

## Maintenance

### Where things are

| Path | Content |
|---|---|
| `src/*.njk` | One file per page; `sitemap.njk` and `robots.njk` produce `sitemap.xml` and `robots.txt` |
| `src/_includes/` | Shared parts: layout (`base.njk`), metadata (`head.njk`), header, footer, repeated blocks (`macros.njk`) |
| `src/_data/site.js` | Product name, site address, menu entries, theme, preview picture |
| `src/assets/` | Stylesheets, fonts, images and two scripts: the copy buttons (`js/copy-buttons.js`) and the menu button (`js/menu.js`) |
| `src/assets/images/amber-mosquito-mark.svg` | The logo mark, shown in the header and used as the favicon (the small picture in the browser tab) |
| `.design/` | The original design, kept for comparison. The build does not read it. |
| `tools/social-preview.html` | Source of the picture shown when a link is shared |

### Add a page

1. Create `src/my-page.njk`. Its address becomes `/my-page/`.
2. Start it with this block and fill in every value. The build stops with a message if one is missing.

   ```
   ---
   layout: base.njk
   styles: [subpage]
   title: "SDD Amber: My page"
   description: "One or two sentences about the page, 70 to 160 characters long."
   keywords: "sdd-amber, first keyword, second keyword"
   socialTitle: "Title shown when the link is shared"
   socialDescription: "Text shown when the link is shared."
   ---
   ```

3. Write the content of the page in HTML below the block. Title and description must differ from those of the other pages, and the title may have at most 60 characters. In `title` and `socialTitle` the product is called "SDD Amber"; descriptions, keywords and the text of the page call it `sdd-amber`.
4. If the page needs styles of its own, put them in `src/assets/css/my-page.css` and change the `styles` line to `styles: [subpage, my-page]`.
5. Add the page to the menu: a line such as `{ label: 'My page', url: '/my-page/' },` in `menu` in `src/_data/site.js`.
6. Write links to other pages and files as `{{ '/skills/' | relativeUrl(page.url) }}`, so that they work in every folder.

The sitemap lists the new page by itself. The tests expect exactly the eight pages of the design and compare them with it. They are in `test/`, and their list of pages is in `tests/helpers/site.js`; both have to be updated together with such a change. Until then `npm test` fails, and the deployment publishes nothing.

### Edit menu, header and footer

- Menu entries and their order: `menu` in `src/_data/site.js`. The entry of the current page is marked automatically.
- Header, the GitHub menu entry and the menu button: `src/_includes/header.njk`.
- Menu on narrow screens: up to a window width of 1150 px the entries are behind the menu button. `src/assets/js/menu.js` opens and closes them; without JavaScript all entries stay visible. The width is set in `src/assets/css/base.css` (`max-width:1150px`); check it in the preview after adding or renaming menu entries.
- Footer: `src/_includes/footer.njk`.
- Name beside the logo: `name` in `src/_data/site.js`. The same value is the site name that search engines and link previews read.
- Logo and favicon: replace `src/assets/images/amber-mosquito-mark.svg`. The picture shown when a link is shared contains the logo too; to update it, take a new 1200 × 630 screenshot of `tools/social-preview.html` and save it as `src/assets/images/social-preview.png`. With Google Chrome this can be done from the project folder; on Windows use Git Bash, which comes with Git:

  ```
  "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-extensions --hide-scrollbars --window-size=1200,630 --screenshot="$(pwd -W)/src/assets/images/social-preview.png" "file:///$(pwd -W)/tools/social-preview.html"
  ```

  On macOS and Linux, put the path of your Chrome at the start, use `$PWD` in place of `$(pwd -W)` and begin the last address with `file://` instead of `file:///`.

### Theme

The website is published in the dark theme. Set `theme` in `src/_data/site.js` to `light`, or to `auto` to follow the system setting of the visitor. Visitors have no switch.

### Add and update packages

| Task | Command |
|---|---|
| Add a package (put its name in place of `<package>`) | `npm install --save-dev <package>` |
| List newer versions | `npm outdated` |
| Update within the allowed versions | `npm update` |
| Check the result | `npm test` |

Commit `package.json` and `package-lock.json` together.

## Deployment

The workflow `.github/workflows/deploy.yml` runs after every push to `main`. It installs the packages, runs the tests, builds the site and publishes it with GitHub Pages. If a step fails, nothing is published and the previous version stays online. The runs are listed on the "Actions" tab of the repository.

Required setting, once: in the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.

The site address is set in `src/_data/site.js`; change it there if the website moves.

### Search engines

The build writes `sitemap.xml` and `robots.txt`. Crawlers read `robots.txt` only at the root of a host. This website is a project site in a sub-folder of `andreashe.github.io`, so its `robots.txt` has no effect there. Submit the sitemap to search engines directly (for example in Google Search Console or Bing Webmaster Tools): <https://andreashe.github.io/agent-plugin-sdd-amber-page/sitemap.xml>

## Troubleshooting

**Wrong Node.js version** (`Unsupported engine` warnings, or errors right at the start): run `node --version`. Install Node.js 24 or newer, or run `nvm use` if you use nvm, then run `npm ci` again.

**"running scripts is disabled on this system"** (Windows PowerShell): the execution policy of PowerShell blocks the script files `npm.ps1` and `npx.ps1` that come with Node.js. Either use Command Prompt, or type `npm.cmd` and `npx.cmd` instead of `npm` and `npx`, or allow local scripts for your user account:

```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

A policy set by your organization takes precedence over this command; use one of the other two ways then.

**Port already in use:** if something else occupies port 8080, the preview uses another port and prints the address in the terminal. To choose one yourself: `npx eleventy --serve --port=8081`. (Adding `--port` to `npm start` does not work, because that script already sets a port.)

**Broken paths** (missing styles or images, links leading nowhere): write internal links with the `relativeUrl` filter as shown above, never starting with `/`. File names must match exactly, upper and lower case included: Windows ignores the difference, the web server does not. `npm test` reports links that lead nowhere.

**The build stops with "Missing value":** the message names the page and the value to add to the block at the top of that file.

## License

The plugin is under the MIT license. The fonts in `src/assets/fonts/` are under the SIL Open Font License; each family has its license file next to it.
