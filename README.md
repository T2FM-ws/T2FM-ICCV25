# T2FM Workshop

[CVPR 2027 in Seattle](https://t2fm-ws.github.io/T2FM-ICCV25/2027/) · [ICCV 2025 in Honolulu](https://t2fm-ws.github.io/T2FM-ICCV25/2025/)

This is a static GitHub Pages site. No build step, framework or package installation is required. Open `index.html` directly, or run `python3 -m http.server 8000` in the repository root.

## Content updates

- Edit `2027/index.html` for the current workshop. Check the banner date, the `#dates` section and the `#program` section together once CVPR assigns a day and room. Remove the tentative labels only when the corresponding details are confirmed.
- When submissions open, replace the text in `p.portal` in `#cfp` with the new submission link. The OpenReview link in the archive belongs to ICCV 2025.
- Edit `2025/index.html` for archival corrections. Paper titles, author lists and presentation types are in that page. Search and filtering use the rendered list.
- Both editions share `assets/site.css`, `assets/site.js`, portraits in `assets/people/` and the locally hosted DM Sans font. Credits for photographs and the archive are in each page footer.
- The historic filenames in the repository root forward to the corresponding 2025 sections. Keep the original spelling of `accepeted_papers.html` for existing bookmarks. The [original ICCV 2025 source](https://github.com/T2FM-ws/T2FM-ICCV25/tree/e4427ff6089f6ea6fd21177219005bd6597944c5) is preserved in Git.

## Adding an edition

1. Copy the latest year directory into a new year directory. Update its content, title, description, canonical URL, social metadata and city image.
2. Add the year to the header and footer of every edition. Mark the selected entry with `aria-current="page"`. Use relative links such as `../2027/index.html` for compatibility with local files and project subdirectories.
3. Update the root `index.html` metadata, script redirect, refresh target and fallback link. Keep existing year directories and legacy redirects.
4. Test the root, both directions of the year switcher, mobile navigation, search and the links from the previous edition before publishing.
