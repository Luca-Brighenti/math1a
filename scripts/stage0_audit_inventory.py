from __future__ import annotations

import re
import subprocess
from dataclasses import dataclass
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
INVENTORY = ROOT / "content_inventory.md"


@dataclass(frozen=True)
class SourcePdf:
    label: str
    path: Path


SOURCES = [
    SourcePdf("Algebra notes", ROOT / "MATH1131-1141-Algebra-Notes-2020T1.pdf"),
    SourcePdf("Calculus notes", ROOT / "MATH1131-1141-Calculus-Notes-2020T1.pdf"),
    SourcePdf("Revision problems", ROOT / "RevisionProblems1131_1141.pdf"),
]


STRUCTURE_PATTERNS = {
    "definition": re.compile(r"^\s*Definition\s+\d"),
    "theorem": re.compile(r"^\s*Theorem\s+\d"),
    "proposition": re.compile(r"^\s*Proposition\s+\d"),
    "lemma": re.compile(r"^\s*Lemma\s+\d"),
    "corollary": re.compile(r"^\s*Corollary\s+\d"),
    "remark": re.compile(r"^\s*Remark\s+\d"),
    "example": re.compile(r"^\s*Example\s+\d"),
}


def pdftotext(path: Path) -> str:
    return subprocess.run(
        ["pdftotext", "-layout", "-enc", "UTF-8", str(path), "-"],
        cwd=ROOT,
        check=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    ).stdout


def toc_entries(text: str) -> list[str]:
    entries: list[str] = []
    in_toc = False
    for line in text.splitlines()[:280]:
        if "Contents" in line or "CONTENTS" in line:
            in_toc = True
        if not in_toc:
            continue
        clean = re.sub(r"\s+", " ", line.strip())
        if re.search(r"\.\s*\.\s*\.", line):
            clean = re.sub(r" ?\. ?(?:\. ?)+", " ... ", clean)
            entries.append(re.sub(r"\s+\.\.\.\s+\d+\s*$", "", clean))
        elif re.match(r"^\s*\d+\s+\S.*\s+\d+\s*$", line):
            entries.append(re.sub(r"\s+\d+\s*$", "", clean))
    return entries


def revision_headings(text: str) -> list[str]:
    expected = {
        "Revision questions",
        "Inequalities and Absolute Values",
        "Trigonometry",
        "Functions",
        "Limits of some Rational Functions",
        "Simple Differentiation",
        "Tangents and Normals",
        "Stationary Points",
        "Integration",
        "Integration by Substitution",
        "Area and Volume",
        "Logarithms",
        "Remainder Theorem",
        "Binomial Theorem",
        "Answers for Revision Questions",
    }
    headings = []
    for line in text.splitlines():
        stripped = line.strip()
        if stripped in expected:
            headings.append(stripped)
    return headings


def main() -> None:
    inventory = INVENTORY.read_text(encoding="utf-8")
    checklist = re.findall(r"^- \[ \]", inventory, flags=re.MULTILINE)
    tagged = re.findall(r"^- \[ \].*\{ contentType:", inventory, flags=re.MULTILINE)
    untagged = len(checklist) - len(tagged)

    print("Stage 0 inventory audit")
    print(f"inventory={INVENTORY.relative_to(ROOT)}")
    print(f"checklist_items={len(checklist)} tagged_items={len(tagged)} untagged_items={untagged}")
    print()

    for source in SOURCES:
        text = pdftotext(source.path)
        pages = [page for page in text.split("\f") if page.strip()]
        print(source.label)
        print(f"  source={source.path.name}")
        print(f"  nonblank_extracted_pages={len(pages)}")
        if source.label == "Revision problems":
            headings = revision_headings(text)
            print(f"  revision_headings={len(headings)}")
            print("  " + "; ".join(headings))
        else:
            entries = toc_entries(text)
            print(f"  toc_entries={len(entries)}")
        for name, pattern in STRUCTURE_PATTERNS.items():
            count = sum(1 for line in text.splitlines() if pattern.match(line))
            print(f"  {name}_markers={count}")
        print()

    if untagged:
        raise SystemExit("Inventory has untagged checklist items.")


if __name__ == "__main__":
    main()
