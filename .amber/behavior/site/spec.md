# Site

<!-- amber:area id=site -->

## Purpose
The public website that presents the sdd-amber plugin to prospective users: six English pages with shared navigation, working links, search and social metadata, delivered entirely from its own files.

## Rules
| ID | Rule | Status | Since | Verify | Decision |
|---|---|---|---|---|---|
| site-1 | ~~The website has exactly six pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/` and `/integrations/`. Each shows the same visible text, headings, tables and section order as its design page (`Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Integrations`). All content is readable with JavaScript switched off.~~ | removed | 0.1.0 | test | D00002, D00005 |
| site-2 | ~~Every page shows the same header (logo and name "sdd-amber" linking to Home; menu in the order Home, Skills, New project, Rebuild, Existing project, Integrations, GitHub) and the same footer ("MIT License", a "GitHub" link, "A plugin for Claude Code"). Both GitHub entries open `https://github.com/andreashe/agent-plugin-sdd-amber` in a new tab without giving it access to the opening page.~~ | removed | 0.1.0 | test | D00002, D00005 |
| site-3 | In the menu, exactly the entry of the page being viewed is marked as the current page (`aria-current="page"`) and highlighted as in the design. The GitHub entry is never marked. | implemented | 0.1.0 | test | D00002 |
| site-4 | One and the same build works when served from the root of a web server and from a sub-folder such as `/agent-plugin-sdd-amber-page/`: every internal link and asset reference is relative to the file that contains it. Only values that must be absolute (canonical URL, Open Graph and card URLs, structured data, sitemap, robots file) use the full site URL. | implemented | 0.1.0 | test | D00002 |
| site-5 | Every internal link, in-page anchor (such as `#install`) and asset reference in the built website leads to an existing target; letter case matches the file name exactly. | implemented | 0.1.0 | test | D00002 |
| site-6 | Showing any page requests files from the website's own origin only. No page or stylesheet refers to an outside host for a font, style, script, icon or image, and there are no preconnect or prefetch hints to one. Ordinary links a visitor clicks may lead to other sites. No file of the design tool's runtime is delivered. | implemented | 0.1.0 | test | D00002 |
| site-7 | Each command block has a button labelled "Copy". Activating it puts the commands of that block (including its comment lines, lines separated by LF, as given in the design page) on the clipboard and changes its label to "Copied". If the clipboard is unavailable or refuses, the label becomes "Select text" and the commands stay selectable. On a page with several buttons only the last one used shows a changed label. | implemented | 0.1.0 | test | D00002 |
| site-8 | ~~Every page has: language `en`, a responsive viewport declaration, the favicon, its own title (unique, at most 60 characters, containing "sdd-amber"), its own meta description (unique, 70 to 160 characters), its own keywords, and a canonical URL equal to the site URL followed by the page address. All texts claim only what the page itself says.~~ | removed | 0.1.0 | test | D00002, D00005 |
| site-9 | ~~Every page carries Open Graph tags (type `website`, site name `sdd-amber`, locale `en_US`, title, description, URL equal to the canonical URL, image, image width, height and alternative text) and X/Twitter tags (card `summary_large_image`, title, description, image, image alternative text). Title and description are written per page; the image is the shared preview picture, given as an absolute URL.~~ | removed | 0.1.0 | test | D00002, D00005 |
| site-10 | Every page carries valid JSON-LD (schema.org): a `WebPage` with its name, description, URL, language and the `WebSite` it belongs to. The Home page additionally describes the plugin as `SoftwareSourceCode` with name, repository URL and MIT license. No ratings, prices, authors or other facts the pages do not state. | implemented | 0.1.0 | test | D00002 |
| site-11 | `sitemap.xml` at the site base lists the canonical URL of all six pages and nothing else. `robots.txt` at the site base allows all crawlers and names the absolute URL of the sitemap. | implemented | 0.1.0 | test | D00002 |
| site-12 | Images that carry information have an English alternative text describing what they show; purely decorative images have an empty one. | implemented | 0.1.0 | test | D00002 |
| site-13 | If a page lacks its title, description, keywords or social media title or description, the build ends with a non-zero status and a message naming the page and the missing value. | implemented | 0.1.0 | test | D00002 |
| site-14 | ~~The website has exactly six pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/` and `/integrations/`. Each shows the same visible text, headings, tables and section order as its design page (`Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Integrations`), except that the name beside the header mark reads "SDD Amber". All content is readable with JavaScript switched off.~~ | removed | 0.1.0 | test | D00005, D00009 |
| site-15 | Every page shows the same header (logo mark and the name "SDD Amber", together linking to Home; menu in the order Home, Skills, New project, Rebuild, Existing project, Integrations, GitHub) and the same footer ("MIT License", a "GitHub" link, "A plugin for Claude Code"). Both GitHub entries open `https://github.com/andreashe/agent-plugin-sdd-amber` in a new tab without giving it access to the opening page. | implemented | 0.2.0 | test | D00005 |
| site-16 | Every page has: language `en`, a responsive viewport declaration, the favicon, its own title (unique, at most 60 characters, containing "SDD Amber"), its own meta description (unique, 70 to 160 characters), its own keywords, and a canonical URL equal to the site URL followed by the page address. No page title or social media title contains "sdd-amber" in any letter case; where a title names the product it says "SDD Amber". Body text, commands, keywords, descriptions and addresses keep the identifier `sdd-amber`. All texts claim only what the page itself says. | implemented | 0.2.0 | test | D00005 |
| site-17 | Every page carries Open Graph tags (type `website`, site name `SDD Amber`, locale `en_US`, title, description, URL equal to the canonical URL, image, image width, height and alternative text) and X/Twitter tags (card `summary_large_image`, title, description, image, image alternative text). Title and description are written per page; the image is the shared preview picture, given as an absolute URL. The product is also named "SDD Amber" in the `WebSite` and `SoftwareSourceCode` names of the structured data and in the alternative text of the preview picture. | implemented | 0.2.0 | test | D00005 |
| site-18 | The website has exactly six pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/` and `/integrations/`. Each shows the same visible text, headings, tables and section order as its design page (`Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Integrations`), with two exceptions: the name beside the header mark reads "SDD Amber", and the introductory paragraph below the Home headline opens with the two statements of copy-F6, followed unchanged by the rest of the design sentence. That whole paragraph, word for word, is also the Home page's social media description in both the Open Graph and the X/Twitter tags. All content is readable with JavaScript switched off. | implemented | 0.3.0 | test | D00009, D00010 |

## Fixed requirements
Explicitly demanded by the user. A rebuild must keep these EXACTLY.

| ID | Requirement | Status | Since | Verify | Source |
|---|---|---|---|---|---|
| site-F1 | Links and asset paths work both on a local machine and under the GitHub Pages project path `/<repository-name>/`. | implemented | 0.1.0 | test | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| site-F2 | No third-party resource is loaded by the built website: no Google Fonts link, `@import`, preconnect hint, CDN script, stylesheet, icon or image. Clickable links to other websites are allowed. | implemented | 0.1.0 | test | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| site-F3 | Each page has title, meta description, meta keywords, canonical URL, language, viewport, favicon, Open Graph tags, X/Twitter card tags and JSON-LD; the site has `sitemap.xml` and `robots.txt`. | implemented | 0.1.0 | test | inbox:archive/2026-12-23/request-2026-12-23-1.md |

## Rationale
Why the rules exist: the business reason behind them. One entry per reason; an entry may cover several rules.

| Rules | Reason | Basis | Origin |
|---|---|---|---|
| site-1 | The finished design is authoritative, so the website must present exactly its content. | stated | D00001 |
| site-2, site-3 | Visitors need the same orientation everywhere and must see where they are; one shared definition keeps pages from drifting apart. | stated | D00001 |
| site-4, site-5, site-F1 | The site is published below a repository path but also previewed locally; a broken path in either place makes it unusable. | derived | D00001 |
| site-6, site-F2 | The website is to be self-contained, so no visitor data reaches outside providers by merely viewing it. | derived | D00001 |
| site-7 | Visitors should be able to take over the commands without retyping them, as the design offers. | derived | D00002 |
| site-8, site-9, site-10, site-11, site-13, site-F3 | Search engines and social networks should show each page accurately and find all of them. | derived | D00001 |
| site-12 | People who cannot see the pictures still need their information. | derived | D00002 |
| site-14, site-15 | The design remains the source of the page content, and visitors need the same orientation everywhere; only the displayed product name differs from the design. | derived | D00005 |
| site-16, site-17 | Wherever the product is presented by name as a heading of the site, it should read as a proper name instead of the technical identifier. | derived | D00005 |
| site-18 | The Home introduction departs from the design only where the user asked for new wording about AI models; no motive was given. | not stated | D00009 |
| site-18 | The sharing preview repeats the Home introduction, so both should promise the same thing. | derived | D00010 |

## Out of scope
- A visitor-facing theme switch, a custom domain, a custom "not found" page, analytics and cookies.

## Open points
None.
