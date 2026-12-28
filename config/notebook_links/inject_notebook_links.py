"""Inject notebook source links into every generated HTML page."""
from pathlib import Path

root = Path("_build/html")
source = Path(__file__).with_name("notebook-links.js")
destination = root / "notebook-links.js"
destination.write_text(source.read_text(encoding="utf-8"), encoding="utf-8")

tag = '<script defer src="' + __import__("os").environ.get("BASE_URL", "").rstrip("/") + '/notebook-links.js"></script>'
for path in root.rglob("*.html"):
    html = path.read_text(encoding="utf-8")
    if "</head>" in html and tag not in html:
        path.write_text(html.replace("</head>", tag + "</head>", 1), encoding="utf-8")
