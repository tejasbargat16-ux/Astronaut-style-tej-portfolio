# Astronaut-style-tej-portfolio

[Visit the portfolio](https://tejasbargat16-ux.github.io/Astronaut-style-tej-portfolio/) · [View deployments](https://github.com/tejasbargat16-ux/Astronaut-style-tej-portfolio/actions/workflows/pages.yml)

I'm Tejas Rajesh Bargat, a second-year Electronics and Communication Engineering student at TGPCET. This portfolio brings together my embedded systems projects, AI experiments and public coding logs.

## Run locally

Open `index.html` in a browser. The site uses plain HTML, CSS and JavaScript. All fonts and images are local, so there is no package installation or build step.

## Edit the site

- `index.html` contains my profile, projects, skills, learning journey and contact links.
- `style.css` controls the responsive layout, astronaut animation and reduced-motion settings.
- `app.js` handles mobile navigation and active section tracking.
- `orbit.js` contains the chat examples, portfolio answers, conversation controls and animated waveform.
- `assets/` contains images, the TB logo, fonts and font licenses.

## Ask Orbit

Choose **Ask Orbit** on the home screen or open [AI chat](https://tejasbargat16-ux.github.io/Astronaut-style-tej-portfolio/#chat). Try “What has Tejas built?”, select Nexus AI, then ask “What tools did he use?”

Orbit runs entirely in the browser. A nearest-neighbour classifier compares questions with labelled examples using weighted words and character trigrams. It selects a prepared answer and relevant links, with limited context for project follow-ups. It does not generate new facts or send questions to an AI service. The chat keeps up to 20 exchanges in the current page and clears on reload or **New chat**.

To update Orbit, edit the `topics` and `questions` entries in `orbit.js`. Keep the repository links in sync with the projects in `index.html` and refresh the version query for each changed asset.

## Publish changes

Push to `main` to run the [Pages workflow](.github/workflows/pages.yml). It packages the HTML, stylesheet, both scripts and the assets directory, checks the required files and deploys to GitHub Pages. To redeploy the latest commit manually, open **Actions → Deploy portfolio to GitHub Pages → Run workflow** and select `main`.
