"""Refresh labs.js from the public GitHub API (github.com/Maazkhan7).

    python fetch_github.py

Writes labs.js next to this file. index.html loads it and builds the lab list,
the month chart, the skill counts and the three track cards (CCNA, CCNP, Automation) from it,
so new repos show up after a re-run. On the live site index.html reads GitHub directly and
uses labs.js only as the fallback.
"""
import json
import re
import urllib.request
from pathlib import Path

USER = "Maazkhan7"
SKIP = {USER.lower(), f"{USER}.github.io".lower(), "ccna-labs", "ccnp-encor-enarsi-labs", "network-automation-labs"}  # profile README and website repos are not labs

# First match wins. Each repo gets one topic for the filter chips.
# Patterns match whole words of the repo name (words are split by "-").
TOPICS = [
    ("Automation", r"python|netmiko|ansible|automation"),
    ("Redistribution", r"redistribution"),
    ("IPv6", r"ipv6|ospfv3|ripng|slaac"),
    ("VPN & voice", r"ipsec|vpn|voip|cme|voice"),
    ("Redundancy", r"hsrp|vrrp|redundancy"),
    ("Enterprise builds", r"enterprise|campus"),
    ("BGP", r"bgp|ebgp|ibgp"),
    ("OSPF", r"ospf"),
    ("EIGRP", r"eigrp"),
    ("RIP", r"rip|v2|ripv2"),
    ("Security", r"acl|port|snooping|ssh|telnet|hopping|firewall"),
    ("NAT", r"nat|pat"),
    ("Switching", r"vlan|stp|tp|pvst|etherchannel|vtp|802\.1q|svi|svis|stick|arp|mac"),
]


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "portfolio-builder",
                                               "Accept": "application/vnd.github+json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def title_of(name):
    t = name.strip("-")
    t = re.sub(r"^TP-", "STP-", t)  # two repo names lost the S of STP
    t = t.replace("-", " ")
    t = re.sub(r"\s+", " ", t).strip()
    t = t.replace("Cisco Lab ", "").replace("Cisco s ", "Cisco's ")
    t = t.replace("dst mac src mac", "dst-mac and src-mac")
    words = t.split(" ")
    if t == t.lower():  # an all-lowercase repo name
        caps = {"vlan", "vtp", "nat", "pat", "acl"}
        words = [w.upper() if w in caps else w.capitalize() for w in words]
    return " ".join(words)


def short(desc, limit=170):
    if not desc:
        return ""
    d = re.sub(r"\*\*|`", "", desc).strip()
    if len(d) <= limit:
        return d
    cut = d[:limit].rsplit(" ", 1)[0].rstrip(" ,;:|—-")
    return cut + "…"


# Each lab repo carries exactly one track topic, set when it was published (see GitHub\publish_labs.py).
TRACKS = [("ccna", "CCNA"), ("ccnp", "CCNP"), ("network-automation", "Automation")]


def track_of(topics):
    for topic, label in TRACKS:
        if topic in (topics or []):
            return label
    return ""


def topic_of(name):
    low = name.lower()
    for label, pat in TOPICS:
        if re.search(rf"(?:^|-)(?:{pat})(?=-|$)", low):
            return label
    return "Routing"


def main():
    repos, page = [], 1
    while True:
        batch = get(f"https://api.github.com/users/{USER}/repos?per_page=100&page={page}")
        if not batch:
            break
        repos += batch
        page += 1
    labs = [
        {
            "d": r["created_at"][:10],
            "n": r["name"],
            "t": title_of(r["name"]),
            "k": topic_of(r["name"]),
            "tr": track_of(r.get("topics")),
            "s": short(r["description"]),
        }
        for r in repos if r["name"].lower() not in SKIP and not r["fork"]
    ]
    labs.sort(key=lambda x: (x["d"], x["n"]), reverse=True)
    out = Path(__file__).with_name("labs.js")
    body = ",\n".join(json.dumps(l, ensure_ascii=False) for l in labs)
    out.write_text(f"// {len(labs)} labs from github.com/{USER}, made by fetch_github.py\n"
                   f"window.LABS = [\n{body}\n];\n", encoding="utf-8")
    print(f"Saved {out} ({len(labs)} labs)")


if __name__ == "__main__":
    main()
