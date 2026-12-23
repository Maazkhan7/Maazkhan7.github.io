"""Keep youtube.js in step with the YouTube channel, so every new upload shows up on the website.

    python fetch_youtube.py

The GitHub Action in .github/workflows/youtube.yml runs this every 3 hours and commits youtube.js
when it changed. It only needs Python's standard library.

How it works:
- reads the channel's public feed (the newest 15 videos), so no API key is needed;
- keeps the videos already in youtube.js, so the list grows past 15;
- drops a video that was deleted, made private or can't be embedded any more;
- writes newest first, without timestamps, so the file only changes when the videos change.

Do not add youtube.js to deploy.py: the Action owns that file, and deploy.py would overwrite
newer videos with an old local copy.
"""
import json
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

CHANNEL_ID = "UCfzUo2F3rlz_SnLp0tnWu4A"  # youtube.com/@NetworkingwithMaaz
OUT = Path(__file__).parent / "youtube.js"
HEADER = ("// Made by fetch_youtube.py from the YouTube channel youtube.com/@NetworkingwithMaaz.\n"
          "// Do not edit by hand: the GitHub Action rewrites this file. Newest first.\n")
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015",
      "media": "http://search.yahoo.com/mrss/"}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (portfolio youtube sync)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def about_of(text):
    """First line of the video description, cut to about 200 characters."""
    for line in (text or "").splitlines():
        line = line.strip()
        if line and not line.startswith(("http", "#")):
            return line if len(line) <= 200 else line[:197].rsplit(" ", 1)[0] + "..."
    return ""


def load_old():
    if not OUT.exists():
        return []
    m = re.search(r"window\.YOUTUBE\s*=\s*(\[.*\])\s*;", OUT.read_text(encoding="utf-8"), re.S)
    try:
        return json.loads(m.group(1)) if m else []
    except ValueError:
        return []


def still_online(video_id):
    """False only when YouTube says the video is gone, private or not embeddable."""
    url = ("https://www.youtube.com/oembed?format=json&url="
           f"https://www.youtube.com/watch%3Fv%3D{video_id}")
    try:
        get(url)
        return True
    except urllib.error.HTTPError as e:
        return e.code not in (401, 403, 404)
    except OSError:
        return True  # network trouble: keep the video


def main():
    try:
        root = ET.fromstring(get(f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"))
    except (OSError, ET.ParseError) as e:
        print("Could not read the channel feed, youtube.js left as it is:", e)
        return 0

    videos = {v["youtube"]: v for v in load_old() if v.get("youtube")}
    for e in root.findall("a:entry", NS):
        vid = e.findtext("yt:videoId", "", NS)
        if not vid:
            continue
        videos[vid] = {
            "youtube": vid,
            "title": (e.findtext("a:title", "", NS) or "").strip(),
            "date": (e.findtext("a:published", "", NS) or "")[:10],
            "about": about_of(e.findtext("media:group/media:description", "", NS)),
        }

    kept = [v for v in videos.values() if still_online(v["youtube"])]
    kept.sort(key=lambda v: (v.get("date", ""), v["youtube"]), reverse=True)
    text = HEADER + "window.YOUTUBE = " + json.dumps(kept, indent=2) + ";\n"
    if OUT.exists() and OUT.read_text(encoding="utf-8") == text:
        print(f"No change: {len(kept)} videos")
        return 0
    OUT.write_text(text, encoding="utf-8", newline="\n")
    print(f"youtube.js written: {len(kept)} videos")
    return 0


if __name__ == "__main__":
    sys.exit(main())
