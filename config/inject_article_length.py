"""Install the shared article-length script into the built static site."""
import os
import shutil
from pathlib import Path

root = Path("_build/html")
source = Path(__file__).with_name("article-length.js")
base = os.environ.get("BASE_URL", "").rstrip("/")
tag = f'<script defer src="{base}/article-length.js"></script>'

pages = list(root.rglob("*.html"))
if not pages:
    raise SystemExit("No built HTML pages found")

shutil.copyfile(source, root / source.name)
for page in pages:
    html = page.read_text(encoding="utf-8")
    if tag in html or "</head>" not in html:
        continue
    page.write_text(html.replace("</head>", tag + "</head>", 1), encoding="utf-8")
