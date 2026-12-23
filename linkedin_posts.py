"""Make posts.js (the "From LinkedIn" section) from a LinkedIn data export.

    python linkedin_posts.py                  # newest Basic_LinkedInDataExport*.zip* in Downloads
    python linkedin_posts.py path\\to\\export.zip

Only Rich_Media.csv is read from the zip: it holds the text of every post that had a photo.
The export has no post links, so the page links to the LinkedIn activity page instead.
Emojis come out of the export as "?", so clean() turns them back into plain punctuation.
"""
import csv
import io
import json
import re
import sys
import zipfile
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).parent
GENERIC = {"cisco", "ccna", "ccnp", "networking", "networkengineer", "packettracer", "eveng", "gns3",
           "noc", "learninginpublic", "itcareers", "network", "networkautomation", "python", "milestone"}


def clean(s, dash=" – "):
    """The export turns every non-ASCII character into "?". Put back what can be guessed safely."""
    s = s.replace("\r\n", "\n").replace("\r", "\n").replace("\u00a0", " ")
    s = re.sub(r"(\d)\?\?", r"\1.", s)                           # 1?? (keycap emoji) -> 1.
    s = re.sub(r"(\w)\?(s|t|re|ve|ll|d|m)\b", r"\1'\2", s)        # Here?s -> Here's
    s = re.sub(r"\?([A-Za-z][^?\n]{0,40}?)\?", r'"\1"', s)       # ?stub? -> "stub"
    s = re.sub(r"(?m)^[ \t]*\?+[ \t]*", "", s)                   # emoji bullets at line start
    s = re.sub(r"(\d) \? (?=\w)", r"\1 × ", s)                   # 3 ? advertisement -> 3 × advertisement
    s = re.sub(r" \?+ ", dash, s)                                # dashes and arrows
    s = re.sub(r"[ \t]+\?+[ \t]*$", "", s, flags=re.M)            # emoji at line end
    s = re.sub(r"^witching", "Switching", s)                     # one title lost its first letter
    return s


LEARNED = re.compile(r"(?i)^(what (these .*? )?(i )?learned|lessons?( learned)?|key (learnings?|lessons|takeaways?)"
                     r"|takeaways?)\b|taught me:?$")
SECTION_END = re.compile(r"(?i)^(full readme|the full readme|readme|next:|link in|#|https?://)")


def short(s, limit):
    s = " ".join(s.split())
    if len(s) <= limit:
        return s
    cut = s[:limit].rsplit(" ", 1)[0].rstrip(" ,;:–-")
    return cut + "…"


def paragraphs(text):
    return [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]


def intro_of(paras):
    """First prose paragraph after the title: its lines up to the first list or heading."""
    for p in paras:
        lines = [l.strip() for l in p.splitlines() if l.strip()]
        first = lines[0]
        if len(first) < 30 or first.startswith("#") or LEARNED.search(first) or \
                re.match(r"(?i)^(the lab|the setup|the topology|topology|setup|how it works|results?)\b", first):
            continue
        keep = []
        for l in lines:
            if keep and not re.search(r"[.?!:]$", l):
                break                                            # the list starts here
            keep.append(l)
            if l.endswith(":") or (len(" ".join(keep)) >= 90 and re.search(r"[.?!]$", l)):
                break
        text = " ".join(keep)
        if text.endswith(":"):
            text = text[:text.rfind(". ") + 1] if ". " in text else ""
        if text:
            return text
    return ""


def parse(desc, date):
    text = clean(desc)
    lines = [l.strip() for l in text.splitlines()]
    title = clean(next((l for l in desc.strip().splitlines() if l.strip()), "").strip(), dash=" — ")
    m = re.match(r"(?i)(lab|project)\s*(\d+)\s*[:.-]?\s*", title)
    num = f"Lab {m.group(2)}" if m else ""
    title = title[m.end():] if m else title
    title = re.sub(r"^witching", "Switching", title, flags=re.I)  # one title lost its first letter
    title = re.sub(r"(\S)  +(\S)", r"\1 — \2", title)            # a dash the export dropped
    title = title[0].upper() + title[1:] if title else title
    start = lines.index(next(l for l in lines if l)) + 1
    intro = intro_of(paragraphs("\n".join(lines[start:])))
    raw_lines = [l.strip() for l in desc.replace("\r\n", "\n").replace("\r", "\n").split("\n")]
    learned = []
    for i, l in enumerate(lines):
        if LEARNED.search(l) and i > start:
            for j in range(i + 1, len(lines)):
                nxt = lines[j]
                if not nxt:
                    if learned:
                        break
                    continue
                if SECTION_END.match(nxt):
                    break
                if (" ? " in raw_lines[j] if j < len(raw_lines) else False) or re.search(r"\b0\.0\.0\.x\b", nxt):
                    continue                                     # a lost symbol or a masked number
                learned.append(re.sub(r"^\d+[.)]\s*", "", nxt))
            break
    if len(learned) == 1 and len(learned[0]) > 120:
        learned = []                                             # bullets the export ran together
    tags = [t for t in re.findall(r"#(\w+)", text) if t.lower() not in GENERIC][:3]
    return {"d": date, "n": num, "t": title.strip(), "s": short(intro, 230),
            "l": [short(x, 160) for x in learned[:4]], "g": tags}


def main():
    if len(sys.argv) > 1:
        src = Path(sys.argv[1])
    else:
        found = sorted((Path.home() / "Downloads").glob("Basic_LinkedInDataExport*.zip*"), key=lambda p: p.stat().st_mtime)
        if not found:
            sys.exit("No LinkedIn export zip in Downloads")
        src = found[-1]
    with zipfile.ZipFile(src) as z:
        raw = z.read("Rich_Media.csv").decode("utf-8", errors="replace")
    posts = []
    for row in csv.DictReader(io.StringIO(raw)):
        desc = row.get("Media Description", "")
        when = re.search(r"on (\w+ \d+, \d{4})", row.get("Date/Time", ""))
        if not when or len(desc.strip()) < 200 or "looking for my next role" in desc:
            continue
        first = desc.strip().splitlines()[0]
        if not re.search(r"(?i)^(lab|project)\s*\d+|series|labs completed", first):
            continue
        desc = desc.replace("\r\n", "\n").replace("\r", "\n")
        date = datetime.strptime(when.group(1), "%B %d, %Y").strftime("%Y-%m-%d")
        posts.append(parse(desc, date))
    posts.sort(key=lambda p: p["d"], reverse=True)
    featured = next((p for p in posts if p["t"].lower().startswith("200 labs completed")), None)
    rest = [p for p in posts if p is not featured]
    out = HERE / "posts.js"
    out.write_text("// LinkedIn posts, made by linkedin_posts.py from the LinkedIn data export. Newest first.\n"
                   "window.POSTS = " + json.dumps({"featured": featured, "posts": rest}, ensure_ascii=False, indent=1)
                   + ";\n", encoding="utf-8")
    print(f"Saved {out} ({len(rest)} posts, featured: {featured['t'] if featured else 'none'})")


if __name__ == "__main__":
    main()
