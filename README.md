# Nathi Vinod Kumar — Portfolio

A responsive, static portfolio using the existing dark-and-gold template, with a refreshed GitHub project gallery.

## Start

Open `index.html` in a browser, or serve the folder locally:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. No package installation, API key, or build step is needed.

## File structure

```
Portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── favicon.svg
        ├── profile and service icons
        ├── project screenshots
        └── certificate images
```

## Editing

- **Content:** `index.html` contains all five sections and the individual project cards.
- **Design:** `assets/css/style.css` contains the original layout and the new gallery refinements.
- **Behavior:** `assets/js/script.js` controls section navigation, the mobile sidebar, project search/filtering and the email-draft form.
- Each project card has a category, description, technology tags, and a GitHub link. Four previously supplied demo URLs are retained. The site does not fetch repositories at runtime.
- Project sources were checked against the public GitHub profile. The empty order-management repository and the portfolio repository itself are omitted.
- Certificates open their existing local image, rather than using unverified or repeated certificate URLs.
- The contact form opens the visitor's mail application; it does not transmit messages from a backend.
- Google Fonts is optional; the site falls back to the system font when offline. Icons and images are local.

## Deploy

To deploy on GitHub Pages, copy the contents of this folder (including `assets`) into the repository's published root, then commit and push. Configure Pages for the intended branch and root folder. Do not upload the ZIP itself as the site's only file.

GitHub: https://github.com/Vinodkumar80744

The TaskQuest and academic predictor thumbnails use the supplied application screenshots (cropped to remove browser/editor chrome). The grocery store thumbnail is an illustrative cover, not a screenshot of the application.
