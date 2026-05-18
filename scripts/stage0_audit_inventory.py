from __future__ import annotations

import re
import subprocess
from dataclasses import dataclass
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
INVENTORY = ROOT / "content_inventory.md"
RAW_NOTES = ROOT / "content" / "raw" / "math1a-course-notes.md"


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

VALID_TAG_PATTERN = re.compile(
    r'^- \[ \].*\{ contentType: "(definition|theorem|proof|computation|application)", '
    r'interactivityCandidate: "(drag|step-fill|plot|match|compute|none)", priority: [1-3] \}$'
)

EXPECTED_CHAPTER_CODES = {
    "A0",
    "A1",
    "A2",
    "A3",
    "A4",
    "A5",
    "C0",
    "C1",
    "C2",
    "C3",
    "C4",
    "C5",
    "C6",
    "C7",
    "C8",
    "C9",
    "C10",
    "R1",
}

EXPECTED_REVISION_HEADINGS = {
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

EXPECTED_REVISION_CODES = {f"R{index}" for index in range(1, 15)}

STRUCTURE_MARKER_MINIMUMS = {
    "Algebra notes": {
        "definition": 40,
        "theorem": 10,
        "proposition": 30,
        "example": 100,
    },
    "Calculus notes": {
        "definition": 30,
        "theorem": 20,
        "proposition": 20,
        "remark": 30,
        "example": 100,
    },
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
    headings = []
    for line in text.splitlines():
        stripped = line.strip()
        if stripped in EXPECTED_REVISION_HEADINGS:
            headings.append(stripped)
    return headings


def inventory_chapter_codes(inventory: str) -> set[str]:
    return set(re.findall(r"^### ([ACR]\d+)\.", inventory, flags=re.MULTILINE))


def inventory_section_codes(inventory: str) -> set[str]:
    return set(re.findall(r"^#### ([AC]\d+\.(?:\d+|P))\b", inventory, flags=re.MULTILINE))


def inventory_revision_codes(inventory: str) -> set[str]:
    return set(re.findall(r"^- \[ \] (R\d+)-", inventory, flags=re.MULTILINE))


def source_section_codes(source: SourcePdf, text: str) -> set[str]:
    prefix = "A" if source.label == "Algebra notes" else "C"
    codes: set[str] = set()

    for entry in toc_entries(text):
        section_match = re.match(r"^(\d+)\.(\d+)\s+", entry)
        if section_match:
            codes.add(f"{prefix}{section_match.group(1)}.{section_match.group(2)}")
            continue

        problems_match = re.match(r"^Problems for Chapter\s+(\d+)\b", entry)
        if problems_match:
            codes.add(f"{prefix}{problems_match.group(1)}.P")

    return codes


def fail_on_set_delta(label: str, expected: set[str], actual: set[str]) -> None:
    missing = sorted(expected - actual)
    unexpected = sorted(actual - expected)

    if missing or unexpected:
        message_parts = [f"{label} mismatch."]
        if missing:
            message_parts.append(f"Missing: {', '.join(missing)}.")
        if unexpected:
            message_parts.append(f"Unexpected: {', '.join(unexpected)}.")
        raise SystemExit(" ".join(message_parts))


def count_raw_extraction_warnings() -> dict[str, int]:
    if not RAW_NOTES.exists():
        return {}

    raw = RAW_NOTES.read_text(encoding="utf-8")
    return {
        "replacement_characters": raw.count("\ufffd"),
        "empty_sqrt_tokens": raw.count(r"\sqrt{}"),
        "private_use_matrix_glyphs": sum(raw.count(char) for char in "\uf8eb\uf8ec\uf8f6\uf8f7\uf8f8"),
    }


def main() -> None:
    inventory = INVENTORY.read_text(encoding="utf-8")
    checklist = re.findall(r"^- \[ \]", inventory, flags=re.MULTILINE)
    tagged = re.findall(r"^- \[ \].*\{ contentType:", inventory, flags=re.MULTILINE)
    valid_tags = [
        line
        for line in inventory.splitlines()
        if line.startswith("- [ ] ") and VALID_TAG_PATTERN.match(line)
    ]
    untagged = len(checklist) - len(tagged)

    print("Stage 0 inventory audit")
    print(f"inventory={INVENTORY.relative_to(ROOT)}")
    print(
        f"checklist_items={len(checklist)} tagged_items={len(tagged)} "
        f"valid_tag_shapes={len(valid_tags)} untagged_items={untagged}"
    )
    chapters = inventory_chapter_codes(inventory)
    revision_codes = inventory_revision_codes(inventory)
    print(f"inventory_chapters={len(chapters)}")
    print(f"inventory_revision_codes={len(revision_codes)}")
    print()

    fail_on_set_delta("Inventory chapter codes", EXPECTED_CHAPTER_CODES, chapters)
    fail_on_set_delta("Inventory revision codes", EXPECTED_REVISION_CODES, revision_codes)

    if untagged:
        raise SystemExit("Inventory has untagged checklist items.")

    if len(valid_tags) != len(checklist):
        raise SystemExit("Inventory has malformed tag blocks.")

    inventory_sections = inventory_section_codes(inventory)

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
            fail_on_set_delta("Revision PDF headings", EXPECTED_REVISION_HEADINGS, set(headings))
        else:
            entries = toc_entries(text)
            extracted_codes = source_section_codes(source, text)
            prefix = "A" if source.label == "Algebra notes" else "C"
            expected_codes = {
                code
                for code in inventory_sections
                if code.startswith(prefix) and not code.startswith(f"{prefix}0.")
            }
            print(f"  toc_entries={len(entries)}")
            print(f"  inventory_section_codes={len(expected_codes)}")
            print(f"  extracted_section_codes={len(extracted_codes)}")
            fail_on_set_delta(f"{source.label} TOC section codes", expected_codes, extracted_codes)

        marker_minimums = STRUCTURE_MARKER_MINIMUMS.get(source.label, {})
        for name, pattern in STRUCTURE_PATTERNS.items():
            count = sum(1 for line in text.splitlines() if pattern.match(line))
            print(f"  {name}_markers={count}")
            minimum = marker_minimums.get(name)
            if minimum is not None and count < minimum:
                raise SystemExit(
                    f"{source.label} has too few {name} markers: expected at least {minimum}, got {count}."
                )
        print()

    warning_counts = count_raw_extraction_warnings()
    if warning_counts:
        print("Raw extraction warning counts")
        for name, count in warning_counts.items():
            print(f"  {name}={count}")


if __name__ == "__main__":
    main()
