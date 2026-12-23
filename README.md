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

## How YouTube videos appear on their own

Nothing to do: upload to the channel (youtube.com/@NetworkingwithMaaz) and the video shows up on
the site within about 3 hours. The GitHub Action `.github/workflows/youtube.yml` runs
`fetch_youtube.py` every 3 hours. The script reads the channel's public feed, updates `youtube.js`,
commits it and asks GitHub Pages to rebuild. To run it at once, open the repo's **Actions** tab,
choose **YouTube videos**, then **Run workflow**.

- `youtube.js` belongs to the Action. `deploy.py` uploads it only if it is missing, so an old local
  copy can never overwrite newer videos.
- A video that is deleted, made private or blocked from embedding drops off the site at the next run.
- If a video in `videos.js` is also uploaded to YouTube with the same title, the site shows only the
  YouTube one.
- GitHub pauses scheduled Actions in a repo with no activity for 60 days. Any upload or deploy
  counts as activity; a paused Action can be switched back on in the Actions tab.

## How to add a video by hand

Open `videos.js` and add one line at the top of the list (newest first). For a YouTube video:

```js
{ youtube: "VIDEO_ID", title: "Video title", date: "2026-12-24", dur: "5:10", lang: "Urdu, English subtitles", about: "One line about it" },
```

`VIDEO_ID` is the part after `v=` or `youtu.be/` in the YouTube link. The newest video plays in the
big player; older ones show as cards under it. YouTube is best for daily videos: keeping many
video files in this repo would soon pass GitHub's size limits.

## How the LinkedIn posts are updated

LinkedIn does not let other sites read posts, so they come from the LinkedIn data export
(Settings > Data privacy > Get a copy of your data). Download it, then run
`python linkedin_posts.py`: it reads only `Rich_Media.csv` from the newest export zip in
Downloads and writes `posts.js`. The export has no links to single posts, so the section
links to the LinkedIn activity page.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole website (HTML, CSS and JavaScript in one file) |
| `labs.js` | Saved lab list, made by `fetch_github.py` |
| `videos.js` | Videos added by hand |
| `youtube.js` | Videos from the YouTube channel, kept up to date by the GitHub Action (do not edit) |
| `fetch_youtube.py` | Reads the YouTube channel feed and writes `youtube.js` |
| `.github/workflows/youtube.yml` | GitHub Action that runs `fetch_youtube.py` every 3 hours |
| `posts.js` | LinkedIn posts shown on the site, made by `linkedin_posts.py` |
| `Maaz_Khan_Network_Engineer_CV.pdf` | CV behind the "Download CV" buttons. Built by `job-search\build_cv.py` + `export_pdf.ps1`; copy the new PDF here after changing the CV |
| `videos/` | Video files kept in the repo, with their thumbnails |
| `photo.jpg` | Profile photo |
| `logo.svg`, `logo.png` | Logo: an M drawn as network nodes and links |
