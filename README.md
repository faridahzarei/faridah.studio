# Faridah Studio — Portfolio Website (source package)

Plain HTML + CSS + JavaScript. No build step, no frameworks, no installs. (It is NOT React — everything runs as-is in any browser.)

## Folder structure
```
faridah-studio-site/
├── index.html                 ← the page shell (loads the files below)
├── css/style.css              ← all styling (brand colors/fonts = CSS variables at the top, :root)
├── js/
│   ├── images.js              ← image map: key → file path (96 images)
│   ├── content.js             ← ALL EDITABLE CONTENT: projects, AutoCAD drawings, experience, skills, contact
│   └── app.js                 ← site logic (rendering, routing, lightbox, animations)
└── images/
    ├── brand/faridah-studio-logo.png      ← original logo (burgundy, transparent)
    ├── covers/                            ← project cover images (7)
    ├── projects/<project>/plate-NN.jpg    ← mood boards, plans, perspectives per project
    ├── projects/indoor-entertainment/     ← Wizard of Oz images
    └── autocad/drawing-01 … drawing-44.jpg ← AutoCAD drawings
```

## Run locally
Double-click `index.html`, or run `python3 -m http.server` inside this folder and open http://localhost:8000.

## Publish (any static host)
Upload the whole folder (keep the structure): Netlify Drop (drag & drop), GitHub Pages, Cloudflare Pages, Vercel, or any hosting via FTP/cPanel (`index.html` at the root). No server settings needed.

## How to edit
- Text/projects/contact: `js/content.js` (comments inside explain each field).
- Replace an image: overwrite the file with the same name in `images/` (or change its path in `js/images.js`).
- New project: copy a project object in `PROJECTS` (content.js), add its images to `images/projects/<name>/` and register them in `js/images.js`.
- Colors/fonts: `:root` in `css/style.css`.

## Fonts
Cormorant Garamond + Jost load from Google Fonts (needs internet; elegant serif/sans fallbacks are defined). To self-host: download both families from fonts.google.com, put the files in `fonts/`, and replace the Google Fonts `<link>` in `index.html` with `@font-face` rules.

## Notes
- The Portfolio PDF is a separate file and is not part of this package.
- Page navigation uses URL hashes (#p-project-name), so it works on any static host.
