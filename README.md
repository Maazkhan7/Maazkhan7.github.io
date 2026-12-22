# Network with Maaz Khan

Portfolio website of Maaz Khan, CCNA-certified Network and NOC Engineer.

Live site: https://maazkhan7.github.io

## How the lab list stays up to date

The page reads my public repositories from the GitHub API each time someone opens it,
so every new lab repo appears on the site on its own, newest first, with a topic chip
taken from the repo name. Give each new repo a short description (the "About" box on
GitHub): it becomes the summary on the lab card.

`labs.js` is a saved copy of the list, used only if the GitHub API cannot be reached.
Refresh it with `python fetch_github.py`.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole website (HTML, CSS and JavaScript in one file) |
| `labs.js` | Saved lab list, made by `fetch_github.py` |
| `photo.jpg` | Profile photo |
| `logo.svg`, `logo.png` | Logo: an M drawn as network nodes and links |
