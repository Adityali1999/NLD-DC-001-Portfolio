"""Check local references from the built GitHub Pages portfolio entry points."""
from html.parser import HTMLParser
from pathlib import Path
import sys
from urllib.parse import unquote, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.references = []
        self.ids = set()
        self.feed(path.read_text(encoding="utf-8-sig"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for name in ("href", "src"):
            if attrs.get(name):
                self.references.append(attrs[name])


root = Path(sys.argv[1]).resolve()
failures = []
count = 0
for filename in ("index.html", "library.html", "project-notes.html"):
    path = root / filename
    page = Page(path)
    for reference in page.references:
        url = urlsplit(reference)
        if url.scheme or url.netloc:
            continue
        relative = unquote(url.path)
        if relative.startswith("/NLD-DC-001-Portfolio/"):
            target = root / relative.removeprefix("/NLD-DC-001-Portfolio/")
        elif relative.startswith("/"):
            target = root / relative.lstrip("/")
        else:
            target = path.parent / relative if relative else path
        if target.is_dir():
            target /= "index.html"
        count += 1
        if not target.is_file():
            failures.append(f"{filename}: missing {reference}")
        elif url.fragment and target.suffix == ".html":
            if unquote(url.fragment) not in Page(target).ids:
                failures.append(f"{filename}: missing fragment {reference}")

if failures:
    sys.exit("\n".join(failures))
print(f"Checked {count} local references across the three portfolio entry points.")
