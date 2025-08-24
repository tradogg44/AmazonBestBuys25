# Pro Storefront Template

A polished storefront you can host on GitHub Pages. Curated product cards, search, filters, dark/light mode, and affiliate-ready links.

## Quick Start

1. Create a public repo on GitHub (e.g., `my-storefront`).
2. Upload all files from this folder.
3. In **Settings → Pages**, set Source to `main` and folder `/ (root)`. Save.
4. Your site will be live at `https://<username>.github.io/<repo>/`.

## Customize

- **Branding**: Open `assets/script.js` and set `state.brandName` and `state.handle` if desired, or just edit the text in `index.html`.
- **Products**: Edit `data/products.json`. Use your own images and your Amazon/affiliate links.
- **Colors**: Adjust CSS variables in `assets/style.css` under `:root` (e.g., `--brand`).

## Notes

- Include an affiliate disclosure appropriate for your program and locale.
- Images provided here are placeholders from Unsplash. Replace with images you have permission to use.
