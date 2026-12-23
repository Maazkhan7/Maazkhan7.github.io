"""Upload the website to github.com/Maazkhan7/Maazkhan7.github.io and make sure GitHub Pages is on.

    python deploy.py

Needs the portable GitHub CLI logged in (gh auth login). Creates the repo the first time,
then uploads only the files that changed. The site is served at https://maazkhan7.github.io
"""
import base64
import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

OWNER = "Maazkhan7"
REPO = f"{OWNER}.github.io"
GH = Path(os.environ["LOCALAPPDATA"]) / "Programs" / "gh-portable" / "bin" / "gh.exe"
HERE = Path(__file__).parent
FILES = ["index.html", "dates.js", "labs.js", "videos.js", "posts.js", "linkedin_posts.py","Maaz_Khan_Network_Engineer_CV.pdf", "photo.jpg", "logo.svg", "logo.png", "README.md", "fetch_github.py", "deploy.py"]
FILES += sorted(p.relative_to(HERE).as_posix() for p in (HERE / "videos").glob("*") if p.is_file())
FILES += ["fetch_youtube.py"]
# Uploaded only when missing: after that the GitHub Action (.github/workflows/youtube.yml) keeps
# youtube.js up to date, and a local copy would overwrite newer videos.
CREATE_ONLY = ["youtube.js"]
TOKEN = subprocess.run([str(GH), "auth", "token"], capture_output=True, text=True, check=True).stdout.strip()


def api(method, path, body=None, ok=(200, 201)):
    req = urllib.request.Request(
        "https://api.github.com" + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json",
                 "User-Agent": "portfolio-deploy", "X-GitHub-Api-Version": "2022-11-28"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        data = json.loads(e.read() or b"{}")
        if e.code in ok:
            return e.code, data
        return e.code, data


def blob_sha(data):
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


def main():
    status, _ = api("GET", f"/repos/{OWNER}/{REPO}")
    if status == 404:
        status, data = api("POST", "/user/repos", {
            "name": REPO, "description": "Network with Maaz Khan: portfolio of a CCNA-certified Network and NOC Engineer",
            "homepage": f"https://{REPO.lower()}", "has_issues": False, "has_wiki": False, "has_projects": False})
        if status != 201:
            sys.exit(f"Could not create the repo: {status} {data.get('message')}")
        print("Created repo", data["html_url"])
        time.sleep(2)

    for name in FILES + CREATE_ONLY:
        data = (HERE / name).read_bytes()
        status, cur = api("GET", f"/repos/{OWNER}/{REPO}/contents/{name}")
        sha = cur.get("sha") if status == 200 else None
        if sha and name in CREATE_ONLY:
            print("kept     ", name, "(the GitHub Action updates it)")
            continue
        if sha == blob_sha(data):
            print("unchanged", name)
            continue
        body = {"message": f"{'Update' if sha else 'Add'} {name}", "content": base64.b64encode(data).decode()}
        if sha:
            body["sha"] = sha
        status, res = api("PUT", f"/repos/{OWNER}/{REPO}/contents/{name}", body)
        if status not in (200, 201):
            sys.exit(f"Upload failed for {name}: {status} {res.get('message')}")
        print("uploaded ", name)

    status, pages = api("GET", f"/repos/{OWNER}/{REPO}/pages")
    if status == 404:
        status, pages = api("POST", f"/repos/{OWNER}/{REPO}/pages", {"source": {"branch": "main", "path": "/"}})
        print("Pages switched on:", status, pages.get("message", ""))
    print("Site:", pages.get("html_url") or f"https://{REPO.lower()}/")


if __name__ == "__main__":
    main()
