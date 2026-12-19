# Sakhyia website

The repository contains two separate homepage choices:

- `index.html` is the coming-soon source page.
- `home.html` is the storefront, with supporting files `home-styles.css`, `home-script.js`, and `home-products.js`. The deployed storefront is also available at `/home.html`.

## Choosing a homepage for deployment

The `.github/workflows/main.yml` workflow publishes the storefront at the site root on pushes to `main`. It builds a Pages artifact from the required site files, uses `home.html` as the deployed root `index.html`, and also keeps `/home.html` available. The source `index.html` remains the coming-soon page in the repository.

To publish either page at the root manually, open the workflow's **Run workflow** control and choose `home` or `coming-soon`. The choice applies to that deployment only; the next push to `main` deploys the storefront by default. In either mode, `/home.html` remains available.

Keep the `CNAME` file and workflow configuration intact so the custom domain and homepage selection continue to work.

## Storefront content

The storefront is an enquiry catalogue, not a checkout or payment system. `home-products.js` contains an empty product list and the starter sample fields. Add only approved product names, descriptions, prices, and image paths. Replace the WhatsApp placeholder there with Sakhyia's approved public number before publishing. The email and Instagram settings are configured to `info@sakhyia.com` and `https://www.instagram.com/sakhyia.official/`.

Both pages use the full, uncropped `sakhyia-craftsmanship-poster.jpg` image at its original aspect ratio. Keep it beside both homepage files. Place product photos in `images/` and use relative paths such as `images/mul-cotton-saree.jpg`. Keep supplier costs, vendor details, margins, and internal stock notes out of the public catalogue.
