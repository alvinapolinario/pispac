#!/usr/bin/env python3
"""Convert SKISP legal production markdown to formatted DOCX per LP-STD-001."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


def set_cell_shading(cell, fill: str) -> None:
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), fill)
    cell._tc.get_or_add_tcPr().append(shading)


def add_formatted_run(paragraph, text: str, bold: bool = False) -> None:
    parts = re.split(r"(\*\*[^*]+\*\*)", text)
    for part in parts:
        if part.startswith("**") and part.endswith("**"):
            run = paragraph.add_run(part[2:-2])
            run.bold = True
        elif part:
            run = paragraph.add_run(part)
            run.bold = bold


def configure_document(doc: Document, header_text: str, footer_text: str) -> None:
    section = doc.sections[0]
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.25)
    section.right_margin = Inches(1.0)

    header = section.header.paragraphs[0]
    header.text = header_text
    header.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for run in header.runs:
        run.font.name = "Times New Roman"
        run.font.size = Pt(10)
        run.font.color.rgb = RGBColor(80, 80, 80)

    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    page_run = footer.add_run(footer_text)
    page_run.font.name = "Times New Roman"
    page_run.font.size = Pt(10)
    page_run.font.color.rgb = RGBColor(80, 80, 80)

    fld = OxmlElement("w:fldSimple")
    fld.set(qn("w:instr"), " PAGE ")
    footer._p.append(fld)


def style_paragraph(paragraph, *, bold: bool = False, center: bool = False, spacing_after: int = 6) -> None:
    paragraph.paragraph_format.line_spacing_rule = WD_LINE_SPACING.MULTIPLE
    paragraph.paragraph_format.line_spacing = 1.15
    paragraph.paragraph_format.space_after = Pt(spacing_after)
    paragraph.paragraph_format.space_before = Pt(0)
    if center:
        paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    else:
        paragraph.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    for run in paragraph.runs:
        run.font.name = "Times New Roman"
        run.font.size = Pt(12)
        run.bold = bold or run.bold


def add_heading(doc: Document, text: str, level: int) -> None:
    paragraph = doc.add_paragraph()
    add_formatted_run(paragraph, text, bold=True)
    if level == 1:
        paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    elif level == 2 and text.strip().upper() in {"OF", "SULTAN KUDARAT INTERNET SERVICE PROVIDERS INC."}:
        paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    else:
        paragraph.alignment = WD_ALIGN_PARAGRAPH.LEFT
    style_paragraph(paragraph, bold=True, center=paragraph.alignment == WD_ALIGN_PARAGRAPH.CENTER)


def add_body_paragraph(doc: Document, text: str) -> None:
    paragraph = doc.add_paragraph()
    add_formatted_run(paragraph, text)
    style_paragraph(paragraph)


def add_table(doc: Document, rows: list[list[str]]) -> None:
    if not rows:
        return
    col_count = max(len(row) for row in rows)
    table = doc.add_table(rows=len(rows), cols=col_count)
    table.style = "Table Grid"
    for r_idx, row in enumerate(rows):
        for c_idx in range(col_count):
            cell_text = row[c_idx] if c_idx < len(row) else ""
            cell = table.rows[r_idx].cells[c_idx]
            cell.text = ""
            paragraph = cell.paragraphs[0]
            add_formatted_run(paragraph, cell_text.strip())
            style_paragraph(paragraph, spacing_after=0)
            if r_idx == 0:
                set_cell_shading(cell, "E7E6E6")
                for run in paragraph.runs:
                    run.bold = True


def parse_markdown_table(lines: list[str]) -> tuple[list[list[str]], int]:
    rows: list[list[str]] = []
    consumed = 0
    for line in lines:
        if not line.strip().startswith("|"):
            break
        if re.match(r"^\|\s*[-:]+", line):
            consumed += 1
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        rows.append(cells)
        consumed += 1
    return rows, consumed


def should_skip_line(line: str) -> bool:
    stripped = line.strip()
    if not stripped:
        return False
    if stripped.startswith("*SKISP-") and stripped.endswith("*"):
        return True
    return False


def convert_markdown_to_docx(
    input_path: Path,
    output_path: Path,
    header_text: str,
    footer_prefix: str,
) -> None:
    lines = input_path.read_text(encoding="utf-8").splitlines()
    doc = Document()
    configure_document(doc, header_text, f"{footer_prefix} | Not for execution or filing | Page ")

    i = 0
    in_code_block = False
    code_lines: list[str] = []

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if should_skip_line(line):
            i += 1
            continue

        if stripped.startswith("```"):
            if in_code_block:
                paragraph = doc.add_paragraph()
                run = paragraph.add_run("\n".join(code_lines))
                run.font.name = "Courier New"
                run.font.size = Pt(10)
                style_paragraph(paragraph, spacing_after=6)
                code_lines = []
                in_code_block = False
            else:
                in_code_block = True
            i += 1
            continue

        if in_code_block:
            code_lines.append(line)
            i += 1
            continue

        if stripped == "---":
            doc.add_paragraph()
            i += 1
            continue

        if stripped.startswith("# "):
            add_heading(doc, stripped[2:].strip(), 1)
            i += 1
            continue

        if stripped.startswith("## "):
            add_heading(doc, stripped[3:].strip(), 2)
            i += 1
            continue

        if stripped.startswith("### "):
            add_heading(doc, stripped[4:].strip(), 3)
            i += 1
            continue

        if stripped.startswith("|"):
            rows, consumed = parse_markdown_table(lines[i:])
            add_table(doc, rows)
            i += consumed
            doc.add_paragraph()
            continue

        if not stripped:
            i += 1
            continue

        add_body_paragraph(doc, stripped)
        i += 1

    output_path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(output_path))


def main() -> int:
    parser = argparse.ArgumentParser(description="Convert SKISP legal markdown to DOCX.")
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--header", default="ARTICLES OF INCORPORATION — SKISP Inc.")
    parser.add_argument("--footer-prefix", default="SKISP-AOI v0.1 — Draft")
    args = parser.parse_args()

    if not args.input.exists():
        print(f"Input not found: {args.input}", file=sys.stderr)
        return 1

    convert_markdown_to_docx(args.input, args.output, args.header, args.footer_prefix)
    print(f"Created: {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
