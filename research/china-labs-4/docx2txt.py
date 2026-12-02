"""Text layer of a .docx file for research/china-labs-4/tools.mjs.

Usage: python -I docx2txt.py <in.docx> <out.txt>

Paragraphs become lines; each table row becomes one line with its cells joined
by a single space, so a listing row can be quoted as it reads across.
"""

import sys
import zipfile
import xml.etree.ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def para_text(p):
    out = []
    for node in p.iter():
        if node.tag == W + "t" and node.text:
            out.append(node.text)
        elif node.tag in (W + "tab",):
            out.append(" ")
        elif node.tag in (W + "br", W + "cr"):
            out.append(" ")
    return "".join(out).strip()


def walk(body, lines):
    for child in body:
        if child.tag == W + "p":
            t = para_text(child)
            if t:
                lines.append(t)
        elif child.tag == W + "tbl":
            for tr in child.iter(W + "tr"):
                cells = []
                for tc in tr.findall(W + "tc"):
                    cells.append(" ".join(para_text(p) for p in tc.iter(W + "p")).strip())
                row = " ".join(c for c in cells if c)
                if row:
                    lines.append(row)
        elif child.tag == W + "sdt":
            content = child.find(W + "sdtContent")
            if content is not None:
                walk(content, lines)


def main():
    src, dst = sys.argv[1], sys.argv[2]
    with zipfile.ZipFile(src) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    body = root.find(W + "body")
    lines = []
    walk(body, lines)
    with open(dst, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


if __name__ == "__main__":
    main()
