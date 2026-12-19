# Tulsidas Biradar

A minimalist personal blog website built for **GitHub Pages** with:
- Rounded floating popup cards in a horizontally scrollable row
- Right-hand **About** card with profile photo placeholder and YouTube, LinkedIn, and GitHub icons
- Bottom **Useful Links** section for documentation bookmarks
- Clean interactive modal viewer when clicking any card

## Folder Structure

```text
my-blog/
├── _config.yml
├── index.md
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
└── images/
    ├── profile.jpg
    ├── bc-course.jpg
    └── blog-spot.jpg
```

## How to Customize

1. **Swap Images**: Replace the files inside `images/` with your own photo (`profile.jpg`) and card cover images. Keep the same filenames or update the `src` paths in `index.md`.
2. **Edit About & Social Icons**: Open `index.md`, find the `<aside id="about">` section, and update your name, bio, and YouTube / LinkedIn / GitHub links.
3. **Add More Horizontal Cards**: Duplicate any `<article class="floating-card post-card">` block inside `index.md` — the shelf automatically becomes horizontally scrollable.
4. **Add Useful Links**: Duplicate any `<a class="link-row">` block inside `<section id="useful-links">`.

## Push to GitHub Pages

1. Create a new **public** repository on GitHub (for a personal root URL, name it `your-username.github.io`; or use any name like `my-blog`).
2. Copy all files from this folder into a local folder on your computer.
3. Run these commands in that folder:

```bash
git init
git add .
git commit -m "Initial minimalist blog"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

4. Open your repository on GitHub and go to **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
6. Wait ~60 seconds and visit your live site URL shown at the top of the Pages settings page!
