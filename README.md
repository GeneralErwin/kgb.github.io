# kgb.github.io
Website for the Committee for State Security (KGB)

This repo is a static demo site styled after Windows XP with a home page, login, and an anonymous tip submission form. Tips are saved locally by default. To enable cloud-backed tips, set up a simple form endpoint (Formspree, Netlify function, or Firebase) and set the `CLOUD_TIPS_ENDPOINT` constant in `script.js`.

Quick setup for Formspree (no server required):
1. Go to https://formspree.io and create a new form. Copy the POST endpoint URL (e.g. `https://formspree.io/f/xxxx`).
2. Edit `script.js` and set `CLOUD_TIPS_ENDPOINT = 'https://formspree.io/f/xxxx'`.
3. Commit and push to GitHub Pages. Submissions will POST to the Formspree endpoint.

If you prefer Firebase/Functions or a server, point `CLOUD_TIPS_ENDPOINT` to your HTTPS endpoint that accepts a JSON POST of `{subject, details, at, anonymous}`.

Notes:
- The site includes optional XP assets under `Assets/` (cursor, click sound). If present, the site will attempt to use them.
- This is a demo static site — do not use for real sensitive reporting without a secure backend and proper legal/operational controls.
