# Jalena Henderson · Static Profile Site

A single-page, responsive site celebrating Jalena Henderson’s IT operations leadership, civic tech service, and learning milestones. Built with semantic HTML, modern CSS, and a pinch of vanilla JavaScript so it deploys cleanly to GitHub Pages (or any static host).

## Tech Stack

- **HTML5 + CSS3** (no build tooling required)
- **Space Grotesk + Inter** via Google Fonts
- **Vanilla JavaScript** for timeline toggles and live copyright year

## Local Preview

```bash
# from the repository root
python -m http.server 5173
# visit http://localhost:5173
```

Or simply open `index.html` in a browser.

## Deploying to GitHub Pages

1. Create a new GitHub repository (e.g., `jalena-henderson-site`).
2. Add these files, commit, and push to the `main` branch.
3. In the repo settings → **Pages**, set the deployment source to `Deploy from a branch` and choose `main` / `/ (root)`.
4. Wait for Pages to publish, then share the `https://<username>.github.io/<repo>/` URL.

## Customizing

- Update copy in `index.html` as new roles, projects, or metrics go live.
- Adjust theme colors in `assets/styles.css` under the `:root` section.
- Extend the experience cards by duplicating the `.timeline-card` markup.

## Credits

Profile data sourced from [linkedin.com/in/hendersonjalena](https://www.linkedin.com/in/hendersonjalena/). Design and code authored for this request.
