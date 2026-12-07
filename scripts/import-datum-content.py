#!/usr/bin/env python3
"""Refresh the English and Vietnamese article catalogues from Datum Consulting.

Run from any directory with Python 3.9+ and curl. The generated JavaScript is
written only after every source page has been downloaded and parsed successfully.
"""

import argparse
import json
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass, field
from functools import partial
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit


SITE = "https://datumhq.com"
LOCALES = {
    "en": ("datum-articles.js", "datumArticles", "English"),
    "vi": ("datum-articles-vi.js", "datumArticlesVi", "Vietnamese"),
}
PAGES = {
    "cloud": "our-services/cloud",
    "data-ai": "our-services/data-ai",
    "software": "our-services/software",
    "integration": "our-solutions/integration",
    "platform-engineering": "our-solutions/platform-engineering",
    "digital-transformation": "our-solutions/digital-transformation",
    "banking": "banking",
    "insurance": "insurance",
    "solar-energy": "solar-energy",
    "platform-customization": "success-stories/platform-customization",
    "premier-banking": "success-stories/premier-banking",
    "genai-sales-dashboard": "genai-sales-dashboard",
    "solar-energy-case-study": "solar-energy-2",
    "kong-gateway-on-eks": "kong-gateway-on-eks",
    "nosql-time-to-insight": "time-to-insight-optimization-for-nosql-datasets",
}
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
VOID_TAGS = set("area base br col embed hr img input link meta param source track wbr".split())
BLOCK_TAGS = set("address article aside blockquote button div h1 h2 h3 h4 h5 h6 li ol p section table ul".split())
SKIP_TAGS = {"footer", "header", "iframe", "img", "nav", "noscript", "style", "svg", "video"}
HEADINGS = {"h1", "h2", "h3", "h4", "h5", "h6"}
FIGURE_VALUE = re.compile(r"(?:\+\s*)?\d+(?:[.,]\d+)?(?:%|\+|x)?", re.IGNORECASE)
FORMAT_CHARACTERS = str.maketrans("", "", "\u200b\u200e\u200f\ufeff")
PARAGRAPH_BREAK = re.compile(r"\u2028(?:\s*\u2028)+")


def clean(text):
    normalized = " ".join(text.translate(FORMAT_CHARACTERS).split())
    return re.sub(r"([.!?])>$", r"\1", normalized)


@dataclass
class HtmlNode:
    tag: str
    attrs: dict = field(default_factory=dict)
    content: list = field(default_factory=list)

    @property
    def children(self):
        return [child for child in self.content if isinstance(child, HtmlNode)]

    @property
    def classes(self):
        return set(self.attrs.get("class", "").split())

    def walk(self):
        yield self
        for child in self.children:
            yield from child.walk()

    def raw_text(self):
        if self.tag in SKIP_TAGS:
            return ""
        if self.tag == "br":
            return "\n"
        chunks = []
        for child in self.content:
            if isinstance(child, str):
                chunks.append(child)
            elif child.tag in BLOCK_TAGS:
                chunks.extend((" ", child.raw_text(), " "))
            else:
                chunks.append(child.raw_text())
        return "".join(chunks)

    def text(self):
        return clean(self.raw_text())


class DatumHTMLParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.root = HtmlNode("root")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = HtmlNode(tag, dict(attrs))
        self.stack[-1].content.append(node)
        if tag not in VOID_TAGS:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].content.append(HtmlNode(tag, dict(attrs)))

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                return

    def handle_data(self, data):
        self.stack[-1].content.append(data)


def article_nodes(html):
    parser = DatumHTMLParser()
    parser.feed(html)
    parser.close()
    body = next(node for node in parser.root.walk() if node.tag == "body")
    for node in body.children:
        if node.tag in SKIP_TAGS or node.tag == "script":
            continue
        if any("wp-block-rocket-back-to-top" in child.classes for child in node.walk()):
            return
        if node.text():
            yield node
    raise ValueError("Datum’s footer boundary was not found")


def embedded_blocks(node):
    if node.attrs.get("type") != "application/json":
        return
    payload = json.loads(node.raw_text())
    if payload.get("title") and payload.get("content"):
        yield "subheading", clean(unescape(payload["title"]))
        answer = DatumHTMLParser()
        answer.feed(payload["content"])
        answer.close()
        yield from content_blocks(answer.root)
    elif isinstance(payload.get("data"), list):
        for card in payload["data"]:
            title = clean(unescape(card.get("title") or ""))
            description = clean(unescape(card.get("description") or ""))
            if title:
                yield "bullet", title if not description or description == title else f"{title} — {description}"


def leaf_block(node, text, parent):
    classes = node.classes
    if not text:
        return
    if node.tag in HEADINGS:
        yield "heading" if node.tag in {"h1", "h2"} else "subheading", text
    elif node.tag == "a":
        yield "link", (text, node.attrs.get("href", ""))
    elif node.tag == "li":
        yield "bullet", re.sub(r"^[•●▪]\s*", "", text)
    elif "lg:text-[96px]" in classes or "xl:text-[96px]" in classes or "leading-none" in classes:
        if FIGURE_VALUE.fullmatch(text):
            yield "figure", text
        else:
            yield "paragraph", text
    elif "font-bold" in classes and node.tag == "div" and len(text) <= 140 and not text.endswith((".", ":")):
        if "py-4" in classes or {"text-primary", "mb-4"} <= classes:
            yield "subheading", text
        elif "leading-[170%]" in classes:
            yield "paragraph", text
        else:
            yield "heading", text
    elif parent and {"py-3", "lg:space-x-5"} <= parent.classes and node.tag == "div":
        yield "bullet", text
    else:
        yield "paragraph", text


def content_blocks(node, parent=None):
    if node.tag in SKIP_TAGS:
        return
    if node.tag == "script":
        yield from embedded_blocks(node)
        return
    if node.attrs.get("onclick", "").startswith("this.nextElementSibling.classList.toggle"):
        if title := node.text():
            yield "subheading", title
        return
    if node.tag in HEADINGS | {"a", "li"}:
        yield from leaf_block(node, node.text(), parent)
        return

    inline = []
    for child in node.content:
        if isinstance(child, str):
            inline.append(child)
        elif child.tag == "br":
            inline.append("\u2028")
        elif child.tag in BLOCK_TAGS | {"a", "script"}:
            for part in PARAGRAPH_BREAK.split("".join(inline)):
                yield from leaf_block(node, clean(part), parent)
            inline.clear()
            yield from content_blocks(child, node)
        else:
            inline.append(child.raw_text())
    for part in PARAGRAPH_BREAK.split("".join(inline)):
        yield from leaf_block(node, clean(part), parent)


def article_blocks(body):
    for node in body:
        if node.tag == "div" and len(node.children) == 1 and node.children[0].tag == "p":
            # Closing remarks are a standalone paragraph rather than part of the case teaser.
            yield "section-break", None
        first_heading = True
        for kind, value in content_blocks(node):
            if kind == "heading":
                kind = "heading" if first_heading else "subheading"
                first_heading = False
            yield kind, value


def useful_link(source, label, target):
    if not target or target.startswith("#"):
        return None
    url = urljoin(source, target)
    parts = urlsplit(url)
    if parts.scheme != "https" or not parts.hostname:
        return None
    if parts.path.rstrip("/") in {"/en/contact-us", "/vi/contact-us"} and not parts.query:
        return None
    return {"label": label, "url": url}


def add(section, key, value):
    values = section.setdefault(key, [])
    if value not in values:
        values.append(value)


def parse_article(source, html):
    banner, *body = article_nodes(html)
    breadcrumb = next(node for node in banner.walk() if {"text-[14px]", "space-x-2"} <= node.classes)
    title = breadcrumb.children[-1].text()
    subtitle = next(node.text() for node in banner.walk() if "2xl:text-[40px]" in node.classes)
    article = {"title": title, "source": source}
    if subtitle.casefold() != title.casefold():
        article["subtitle"] = subtitle

    sections = []
    current = {}
    primary = current
    figure = None
    with_titles = {}
    for kind, value in article_blocks(body):
        if isinstance(value, str) and value.casefold() == title.casefold():
            continue
        # The solar page repeats the banking page’s boilerplate immediately before its own results.
        if source.endswith("/en/solar-energy/") and isinstance(value, str) and value.startswith("Our partnerships with banking clients"):
            continue
        if figure is not None:
            if kind not in {"paragraph", "heading"}:
                raise ValueError(f"Missing label for figure {figure!r} in {source}")
            add(primary, "figures", {"value": figure, "label": value})
            figure = None
        elif kind in {"heading", "subheading", "section-break"}:
            if current and current not in sections:
                sections.append(current)
            if kind == "section-break":
                current = {}
            else:
                level = 2 if kind == "heading" else 3
                current = with_titles.setdefault((level, value), {"title": value, "level": level})
            if kind != "subheading":
                primary = current
        elif kind == "figure":
            figure = value
        elif kind == "link":
            if link := useful_link(source, *value):
                add(current, "links", link)
        elif kind == "paragraph" and "lead" not in article and not sections and not current:
            article["lead"] = value
        elif kind in {"paragraph", "bullet"}:
            add(current, "paragraphs" if kind == "paragraph" else "bullets", value)
    if current and current not in sections:
        sections.append(current)
    if figure is not None:
        raise ValueError(f"Missing label for figure {figure!r} in {source}")
    if not title or len(sections) < 2:
        raise ValueError(f"Incomplete article markup in {source}")
    article["sections"] = sections
    return article


def download_article(locale, path):
    source = f"{SITE}/{locale}/{path}/"
    result = subprocess.run(
        ["curl", "--fail", "--silent", "--show-error", "--location", "--retry", "2",
         "--max-time", "30", "--user-agent", USER_AGENT, "--header", "Accept: text/html,application/xhtml+xml",
         "--write-out", "\n%{url_effective}", source],
        check=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    html, url = result.stdout.rsplit("\n", 1)
    if not url.startswith(f"{SITE}/{locale}/"):
        raise ValueError(f"{source} redirected outside its Datum locale to {url}")
    try:
        return parse_article(source, html)
    except StopIteration as error:
        raise ValueError(f"Missing article content at {source}") from error


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--locale", choices=[*LOCALES, "all"], default="all", help="article language to refresh (default: all)")
    options = parser.parse_args()
    locales = tuple(LOCALES) if options.locale == "all" else (options.locale,)
    output_dir = Path(__file__).resolve().parents[1] / "src"
    with ThreadPoolExecutor(max_workers=5) as executor:
        articles_by_locale = {
            locale: dict(zip(PAGES, executor.map(partial(download_article, locale), PAGES.values())))
            for locale in locales
        }
    for locale, articles in articles_by_locale.items():
        filename, export_name, language = LOCALES[locale]
        output = output_dir / filename
        data = json.dumps(articles, ensure_ascii=False, indent=2)
        output.write_text(
            f"// Generated by scripts/import-datum-content.py from Datum's public {language} pages.\n"
            f"export const {export_name} = {data};\n",
            encoding="utf-8",
        )
        print(f"Imported {len(articles)} public Datum articles into {output.name}.")


if __name__ == "__main__":
    main()
