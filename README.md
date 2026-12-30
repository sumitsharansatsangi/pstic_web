# PSticker website

Static, dependency-free website for GitHub Pages. Publish the contents of this
directory from the repository root using GitHub Pages' **Deploy from a branch**
setting, or copy these files into the root of the website repository. PSticker
is a product of Kumpali Private Limited.

## Before publishing

- The Android link points to Google Play. Replace the remaining `example.com`
  URLs in `script.js` (iOS, Windows, macOS, Linux) with official store or release
  URLs. Those values are deliberately non-functional examples.
- Add the actual website URL to the social sharing metadata and structured data
  if a permanent custom domain or GitHub Pages URL is available.
- Confirm the Privacy Policy and Terms & Conditions against the final app
  behavior and Kumpali Private Limited's legal requirements. Add the company's
  support contact to both pages when available.

The site uses only relative asset and page links, so it works from a GitHub
Pages project subpath as well as a custom domain. `.nojekyll` is included for
static hosting. The five standalone articles and blog index are in `blog/`.
The PSticker wordmark uses the bundled DynaPuff font; its logo artwork is
included in `assets/logo.png`.
