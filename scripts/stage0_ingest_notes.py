from __future__ import annotations

import re
import subprocess
from dataclasses import dataclass
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RAW_DIR = ROOT / "content" / "raw"
OUTPUT = RAW_DIR / "math1a-course-notes.md"


@dataclass(frozen=True)
class SourcePdf:
    title: str
    strand: str
    path: Path


SOURCES = [
    SourcePdf(
        title="MATH1131/1141 Algebra Notes 2020T1",
        strand="Algebra",
        path=ROOT / "MATH1131-1141-Algebra-Notes-2020T1.pdf",
    ),
    SourcePdf(
        title="MATH1131/1141 Calculus Notes 2020T1",
        strand="Calculus",
        path=ROOT / "MATH1131-1141-Calculus-Notes-2020T1.pdf",
    ),
    SourcePdf(
        title="MATH1131/1141 Revision Problems",
        strand="Revision Problems",
        path=ROOT / "RevisionProblems1131_1141.pdf",
    ),
]


SYMBOL_REPLACEMENTS = {
    "\u00a9": "(c)",
    "\u2013": "-",
    "\u2014": "-",
    "\u2018": "'",
    "\u2019": "'",
    "\u201c": '"',
    "\u201d": '"',
    "\u2212": "-",
    "\u00d7": r"\times",
    "\u00f7": r"\div",
    "\u2264": r"\le",
    "\u2265": r"\ge",
    "\u2260": r"\ne",
    "\u2248": r"\approx",
    "\u2261": r"\equiv",
    "\u2208": r"\in",
    "\u2209": r"\notin",
    "\u2282": r"\subset",
    "\u2286": r"\subseteq",
    "\u222a": r"\cup",
    "\u2229": r"\cap",
    "\u2205": r"\emptyset",
    "\u211d": r"\mathbb{R}",
    "\u2115": r"\mathbb{N}",
    "\u2124": r"\mathbb{Z}",
    "\u2102": r"\mathbb{C}",
    "\u221a": r"\sqrt{}",
    "\u221e": r"\infty",
    "\u2192": r"\to",
    "\u21d2": r"\Rightarrow",
    "\u21d4": r"\Leftrightarrow",
    "\u03bb": r"\lambda",
    "\u03b8": r"\theta",
    "\u03b1": r"\alpha",
    "\u03b2": r"\beta",
    "\u03b3": r"\gamma",
    "\u03b4": r"\delta",
    "\u03b5": r"\epsilon",
    "\u03c0": r"\pi",
    "\u03c3": r"\sigma",
    "\u2206": r"\Delta",
    "\u2202": r"\partial",
    "\u222b": r"\int",
    "\u2211": r"\sum",
    "\u2217": "*",
    "\u25ca": "",
    "\uf8eb": "(",
    "\uf8ec": "|",
    "\uf8ed": "(",
    "\uf8f6": ")",
    "\uf8f7": "|",
    "\uf8f8": ")",
}


HEADING_PATTERNS = [
    (re.compile(r"^Chapter\s+(\d+)\s*$"), lambda match: f"# Chapter {match.group(1)}"),
    (
        re.compile(r"^(\d+)\s+([A-Z][A-Z0-9 ,:'()/-]+)$"),
        lambda match: f"## {match.group(1)} {match.group(2).title()}",
    ),
    (
        re.compile(r"^(\d+(?:\.\d+){1,2})\s+(.+)$"),
        lambda match: f"### {match.group(1)} {match.group(2).strip()}",
    ),
    (
        re.compile(r"^(Problems for Chapter \d+)$", re.IGNORECASE),
        lambda match: f"### {match.group(1)}",
    ),
    (
        re.compile(r"^(Answers to selected problems)$", re.IGNORECASE),
        lambda match: f"## {match.group(1).title()}",
    ),
]


def run_pdftotext(source: SourcePdf) -> str:
    completed = subprocess.run(
        [
            "pdftotext",
            "-layout",
            "-enc",
            "UTF-8",
            str(source.path),
            "-",
        ],
        cwd=ROOT,
        check=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    return completed.stdout


def normalize_symbols(text: str) -> str:
    for old, new in SYMBOL_REPLACEMENTS.items():
        text = text.replace(old, new)
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t]+$", "", text, flags=re.MULTILINE)
    text = re.sub(r"\n{4,}", "\n\n\n", text)
    return text


def promote_heading(line: str) -> str | None:
    stripped = re.sub(r"\s+", " ", line.strip())
    if not stripped:
        return None
    if "..." in stripped or ". . ." in stripped:
        return None
    if len(stripped) > 90:
        return None
    for pattern, formatter in HEADING_PATTERNS:
        match = pattern.match(stripped)
        if match:
            return formatter(match)
    return None


def normalize_page(page_text: str) -> str:
    lines: list[str] = []
    in_codeish_block = False

    for raw_line in page_text.splitlines():
        line = normalize_symbols(raw_line)
        heading = promote_heading(line)
        if heading:
            if in_codeish_block:
                lines.append("```")
                in_codeish_block = False
            lines.append("")
            lines.append(heading)
            continue

        contains_matrix_glyphs = any(ch in raw_line for ch in "\uf8eb\uf8ec\uf8ed\uf8f6\uf8f7\uf8f8")
        is_dense_math = bool(re.search(r"[\\=<>^_{}]", line)) and len(line.strip()) > 0
        should_fence = contains_matrix_glyphs and is_dense_math

        if should_fence and not in_codeish_block:
            lines.append("")
            lines.append("```text")
            in_codeish_block = True
        elif not should_fence and in_codeish_block:
            lines.append("```")
            in_codeish_block = False

        lines.append(line)

    if in_codeish_block:
        lines.append("```")
    return "\n".join(lines).strip()


def build_markdown() -> str:
    chunks = [
        "---",
        "title: UNSW MATH1A Normalized Course Notes",
        "source: Local PDFs supplied in workspace",
        "generatedBy: scripts/stage0_ingest_notes.py",
        "---",
        "",
        "# UNSW MATH1A Normalized Course Notes",
        "",
        "This markdown is the Stage 0 local-first source corpus for the app. It keeps source document and PDF page markers so later teaching content, questions, and coverage audits can point back to the supplied notes.",
        "",
        "Extraction note: the supplied files are PDFs generated from LaTeX, not the original TeX sources. Poppler preserves the text stream and many mathematical symbols, but displayed formula layout, matrices, diagrams, and some radicals/integrals require manual reconstruction during lesson/question authoring. Common Unicode mathematical symbols have been normalized to LaTeX-like tokens where recoverable; the Stage 0 audit reports warning counts for likely damaged constructs.",
        "",
    ]

    for source in SOURCES:
        text = run_pdftotext(source)
        pages = text.split("\f")
        chunks.extend(
            [
                "",
                f"# {source.strand}",
                "",
                f"Source: `{source.path.name}`",
                "",
            ]
        )
        for index, page in enumerate(pages, start=1):
            normalized = normalize_page(page)
            if not normalized:
                continue
            chunks.append(f"<!-- source: {source.path.name}; pdfPage: {index} -->")
            chunks.append("")
            chunks.append(normalized)
            chunks.append("")
    return "\n".join(chunks).strip() + "\n"


def main() -> None:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(build_markdown(), encoding="utf-8")
    print(f"Wrote {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
