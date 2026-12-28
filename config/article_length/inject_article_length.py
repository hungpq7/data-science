"""Install the article-length script and stylesheet into the built site."""
import os
import shutil
from pathlib import Path

root = Path("_build/html")
source = Path(__file__).parent
base = os.environ.get("BASE_URL", "").rstrip("/")
assets = root / "article_length"
tags = (
    f'<link rel="stylesheet" href="{base}/article_length/article-length.css">',
    f'<script defer src="{base}/article_length/article-length.js"></script>',
)

pages = list(root.rglob("*.html"))
if not pages:
    raise SystemExit("No built HTML pages found")

assets.mkdir(exist_ok=True)
for name in ("article-length.js", "article-length.css"):
    shutil.copyfile(source / name, assets / name)

for page in pages:
    html = page.read_text(encoding="utf-8")
    if "</head>" not in html:
        continue
    missing = "".join(tag for tag in tags if tag not in html)
    if missing:
        page.write_text(html.replace("</head>", missing + "</head>", 1), encoding="utf-8")
