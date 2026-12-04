#!/usr/bin/env python3
"""Import Markdown lesson files (.md) into db.json for TinHocPortal (CSE122).

Zero third-party dependencies (Python 3.8+ stdlib only, UTF-8 safe on Windows).
"""

from __future__ import annotations

import argparse
import html
import json
import re
import shutil
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_LESSONS_DIR = REPO_ROOT / "content" / "lessons"
DEFAULT_DB_PATH = REPO_ROOT / "db.json"

DEFAULT_COURSE: dict[str, Any] = {
    "code": "CSE122",
    "name": "Tin học đại cương",
    "description": "Tin học đại cương qua thực hành — 5 chương theo hành trình lặn đại dương.",
}

DEFAULT_CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch1",
        "order": 1,
        "title": "Chương 1 • Tin học văn phòng",
        "shortTitle": "Tin học văn phòng",
        "tierLabel": "TẦNG 1 • MẶT TRỜI",
        "oceanZoneName": "Tầng Mặt Trời (Sunlight)",
        "depthRange": "0–200m",
        "depthMin": 0,
        "depthMax": 200,
        "creature": "Cá Mập Trắng Lớn",
        "oceanZone": "TẦNG 0–200m • CÁ MẬP TRẮNG LỚN",
        "csLayer": "Tầng Ứng dụng (Application Layer)",
        "pedagogicalBridge": "Nơi ánh sáng và người dùng gặp nhau trực tiếp: soạn thảo, bảng tính và thuyết trình ở tầng ứng dụng bề mặt.",
        "keyConcepts": ["Word Styles & Mail Merge", "Excel Hàm & Biểu đồ", "PowerPoint Trình chiếu"],
        "accent": "sky",
        "practiceCount": 7,
        "unlockedByDefault": True,
        "lessonCount": 0,
        "publishedCount": 0,
    },
    {
        "id": "ch2",
        "order": 2,
        "title": "Chương 2 • Hệ điều hành & Máy tính",
        "shortTitle": "Hệ điều hành & Máy tính",
        "tierLabel": "TẦNG 2 • ÁNH SÁNG YẾU",
        "oceanZoneName": "Tầng Ánh Sáng Yếu (Twilight)",
        "depthRange": "200–1.000m",
        "depthMin": 200,
        "depthMax": 1000,
        "creature": "Mực Ma Cà Rồng",
        "oceanZone": "TẦNG 200–1.000m • MỰC MA CÀ RỒNG",
        "csLayer": "Tầng Hệ thống & Phần cứng (OS & Hardware)",
        "pedagogicalBridge": "Lặn qua bề mặt ứng dụng để thấy CPU, RAM, hệ thống tệp và hệ điều hành điều phối tài nguyên bên dưới.",
        "keyConcepts": ["Kiến trúc CPU & RAM", "Quản lý tệp & thư mục", "Tiến trình hệ điều hành"],
        "accent": "blue",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "lessonCount": 0,
        "publishedCount": 0,
    },
    {
        "id": "ch3",
        "order": 3,
        "title": "Chương 3 • Mạng máy tính & Internet",
        "shortTitle": "Mạng máy tính & Internet",
        "tierLabel": "TẦNG 3 • VỰC TỐI",
        "oceanZoneName": "Tầng Vực Tối (Midnight)",
        "depthRange": "1.000–4.000m",
        "depthMin": 1000,
        "depthMax": 4000,
        "creature": "Cá Cần Câu Vực Sâu",
        "oceanZone": "TẦNG 1.000–4.000m • CÁ CẦN CÂU VỰC SÂU",
        "csLayer": "Tầng Mạng & Internet (Network Layer)",
        "pedagogicalBridge": "Như hệ thống cáp quang ngầm xuyên đại dương: giải thích gói tin, địa chỉ IP, DNS và giao thức web toàn cầu.",
        "keyConcepts": ["Mô hình TCP/IP & IPv4", "Hệ thống tên miền DNS", "HTTP/HTTPS & Cloud"],
        "accent": "cyan",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "lessonCount": 0,
        "publishedCount": 0,
    },
    {
        "id": "ch4",
        "order": 4,
        "title": "Chương 4 • An toàn & Bảo mật",
        "shortTitle": "An toàn & Bảo mật",
        "tierLabel": "TẦNG 4 • VỰC SÂU",
        "oceanZoneName": "Tầng Vực Sâu (Abyssal)",
        "depthRange": "4.000–6.000m",
        "depthMin": 4000,
        "depthMax": 6000,
        "creature": "Bạch Tuộc Dumbo",
        "oceanZone": "TẦNG 4.000–6.000m • BẠCH TUỘC DUMBO",
        "csLayer": "Tầng An toàn & Bảo mật (Security Layer)",
        "pedagogicalBridge": "Dưới áp suất lớn của rủi ro mạng, dữ liệu cần lớp giáp bảo vệ: xác thực, mã hóa và phòng chống mã độc.",
        "keyConcepts": ["Xác thực & Mật khẩu mạnh", "Mã hóa dữ liệu cơ bản", "Phòng tránh lừa đảo & mã độc"],
        "accent": "teal",
        "practiceCount": 2,
        "unlockedByDefault": False,
        "lessonCount": 0,
        "publishedCount": 0,
    },
    {
        "id": "ch5",
        "order": 5,
        "title": "Chương 5 • Tư duy thuật toán",
        "shortTitle": "Tư duy thuật toán",
        "tierLabel": "TẦNG 5 • RÃNH ĐẠI DƯƠNG",
        "oceanZoneName": "Tầng Rãnh Đại Dương (Hadal Trench)",
        "depthRange": "6.000–11.000m",
        "depthMin": 6000,
        "depthMax": 11000,
        "creature": "Cá Ốc Rãnh Mariana",
        "oceanZone": "TẦNG 6.000–11.000m • CÁ ỐC RÃNH MARIANA",
        "csLayer": "Tầng Lõi Thuật toán (Algorithm Core)",
        "pedagogicalBridge": "Đáy lõi sâu nhất của khoa học máy tính: phân rã bài toán, lưu đồ, cấu trúc điều khiển làm nền cho mọi phần mềm.",
        "keyConcepts": ["Phân rã bài toán & Lưu đồ", "Rẽ nhánh & Vòng lặp", "Đánh giá thuật toán cơ bản"],
        "accent": "purple",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "lessonCount": 0,
        "publishedCount": 0,
    },
]

REQUIRED_LESSON_FIELDS = (
    "id",
    "chapterId",
    "order",
    "slug",
    "title",
    "shortTitle",
    "summary",
    "status",
    "contentMd",
    "contentHtml",
    "sections",
)


def slugify_vi(text: str) -> str:
    """Convert Vietnamese text into clean ASCII kebab-case slug."""
    text = text.replace("đ", "d").replace("Đ", "D")
    normalized = unicodedata.normalize("NFD", text)
    ascii_text = "".join(ch for ch in normalized if unicodedata.category(ch) != "Mn")
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", ascii_text.lower()).strip("-")
    return slug or "bai-giang"


def _unquote(val: str) -> str:
    val = val.strip()
    if len(val) >= 2 and ((val[0] == '"' and val[-1] == '"') or (val[0] == "'" and val[-1] == "'")):
        inner = val[1:-1]
        return inner.replace('\\"', '"').replace("\\'", "'")
    return val


def _parse_scalar_or_inline_list(raw: str) -> Any:
    raw = raw.strip()
    if raw == "":
        return ""
    if raw.startswith("[") and raw.endswith("]"):
        inner = raw[1:-1].strip()
        if not inner:
            return []
        return [_unquote(part) for part in inner.split(",") if part.strip()]
    lower = raw.lower()
    if lower == "true":
        return True
    if lower == "false":
        return False
    if re.fullmatch(r"-?\d+", raw):
        return int(raw)
    return _unquote(raw)


def parse_frontmatter(text: str) -> tuple[dict[str, Any], str]:
    """Parse optional YAML-like frontmatter block from the top of Markdown text."""
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    lines = text.split("\n")
    if not lines or lines[0].strip() != "---":
        return {}, text

    end_idx = None
    for idx in range(1, len(lines)):
        if lines[idx].strip() == "---":
            end_idx = idx
            break
    if end_idx is None:
        return {}, text

    fm_lines = lines[1:end_idx]
    body = "\n".join(lines[end_idx + 1 :]).lstrip("\n")

    meta: dict[str, Any] = {}
    current_list_key: str | None = None
    for raw_line in fm_lines:
        stripped = raw_line.strip()
        if not stripped or stripped.startswith("#"):
            continue
        if current_list_key and re.match(r"^-\s+", stripped):
            item_val = _unquote(re.sub(r"^-\s+", "", stripped))
            meta[current_list_key].append(item_val)
            continue

        current_list_key = None
        match = re.match(r"^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$", raw_line)
        if not match:
            continue
        key = match.group(1)
        val_raw = match.group(2).strip()
        if val_raw == "":
            meta[key] = []
            current_list_key = key
        else:
            meta[key] = _parse_scalar_or_inline_list(val_raw)

    return meta, body


def infer_chapter_and_order(
    filename_stem: str,
    meta: dict[str, Any],
    chapter_override: str | None,
    order_override: int | None,
) -> tuple[str, int]:
    """Resolve chapterId (ch1..ch5) and integer lesson order."""
    chapter_id = chapter_override or str(meta.get("chapterId") or "").strip()
    order_val: int | None = order_override

    if order_val is None and meta.get("order") not in (None, ""):
        try:
            order_val = int(meta["order"])
        except (TypeError, ValueError):
            order_val = None

    # Match ch1-08, ch1_08, chuong-1-bai-8, or leading 08-...
    m_full = re.search(r"(?:ch|chuong)[-_]?(\d+)[-_](?:bai[-_]?)?(\d+)", filename_stem, re.IGNORECASE)
    if m_full:
        if not chapter_id:
            chapter_id = f"ch{int(m_full.group(1))}"
        if order_val is None:
            order_val = int(m_full.group(2))
    else:
        m_ch = re.search(r"(?:ch|chuong)[-_]?(\d+)", filename_stem, re.IGNORECASE)
        if m_ch and not chapter_id:
            chapter_id = f"ch{int(m_ch.group(1))}"
        m_ord = re.match(r"^(\d+)[-_.]", filename_stem)
        if m_ord and order_val is None:
            order_val = int(m_ord.group(1))

    if not chapter_id:
        chapter_id = "ch1"
    if not re.fullmatch(r"ch\d+", chapter_id):
        m_num = re.search(r"(\d+)", chapter_id)
        chapter_id = f"ch{int(m_num.group(1))}" if m_num else "ch1"

    if order_val is None or order_val < 1:
        order_val = 1

    return chapter_id, order_val


def extract_title_and_strip_h1(body: str, fallback_stem: str) -> tuple[str, str]:
    """Extract first H1 heading as title and remove it from body so it isn't duplicated."""
    lines = body.split("\n")
    for idx, line in enumerate(lines):
        m = re.match(r"^#\s+(.+?)\s*$", line)
        if m:
            title = m.group(1).strip()
            remaining = lines[:idx] + lines[idx + 1 :]
            cleaned = "\n".join(remaining).lstrip("\n")
            return title, cleaned
        if line.strip():
            # First non-empty line is not H1 -> keep body intact
            break

    human = re.sub(r"^(?:ch\d+[-_]\d+[-_]?|\d+[-_]?)", "", fallback_stem, flags=re.IGNORECASE)
    human = human.replace("-", " ").replace("_", " ").strip()
    return (human.capitalize() if human else fallback_stem), body


def extract_remember_callout(body: str) -> tuple[dict[str, str] | None, str]:
    """Extract a leading/standalone Ghi nhớ or [!NOTE]/[!TIP] blockquote if present."""
    lines = body.split("\n")
    out_lines: list[str] = []
    extracted: dict[str, str] | None = None
    i = 0
    while i < len(lines):
        if extracted is None and lines[i].lstrip().startswith(">"):
            block: list[str] = []
            j = i
            while j < len(lines) and lines[j].lstrip().startswith(">"):
                content = re.sub(r"^\s*>\s?", "", lines[j])
                block.append(content)
                j += 1
            joined = " ".join(part.strip() for part in block if part.strip())
            m_ghi_nho = re.match(
                r"^(?:\*\*)?Ghi nhớ(?:\s*:)?(?:\*\*)?\s*:?\s*(.+)$",
                joined,
                flags=re.IGNORECASE,
            )
            m_alert = re.match(
                r"^\[!(NOTE|TIP|IMPORTANT)\]\s*(.+)$",
                joined,
                flags=re.IGNORECASE,
            )
            if m_ghi_nho:
                extracted = {"title": "Ghi nhớ", "text": m_ghi_nho.group(1).strip()}
                i = j
                continue
            if m_alert:
                extracted = {"title": "Ghi nhớ", "text": m_alert.group(2).strip()}
                i = j
                continue
        out_lines.append(lines[i])
        i += 1
    return extracted, "\n".join(out_lines).strip()


def _sanitize_url(url: str) -> str:
    url = url.strip()
    lower = url.lower()
    if lower.startswith(("javascript:", "data:text/html", "vbscript:")):
        return "#"
    return html.escape(url, quote=True)


def render_inline_md(text: str) -> str:
    """Render inline Markdown formatting into XSS-safe HTML."""
    tokens: list[str] = []

    def _stash(raw_html: str) -> str:
        idx = len(tokens)
        tokens.append(raw_html)
        return f"\x00T{idx}\x00"

    # Protect inline code first
    def _code_repl(m: re.Match[str]) -> str:
        return _stash(f"<code>{html.escape(m.group(1))}</code>")

    text = re.sub(r"`([^`]+)`", _code_repl, text)

    # Images ![alt](url)
    def _img_repl(m: re.Match[str]) -> str:
        alt = html.escape(m.group(1), quote=True)
        src = _sanitize_url(m.group(2))
        return _stash(f'<img src="{src}" alt="{alt}">')

    text = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", _img_repl, text)

    # Links [label](url)
    def _link_repl(m: re.Match[str]) -> str:
        label = html.escape(m.group(1))
        href = _sanitize_url(m.group(2))
        return _stash(f'<a href="{href}">{label}</a>')

    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", _link_repl, text)

    escaped = html.escape(text)
    escaped = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", escaped)
    escaped = re.sub(r"__(.+?)__", r"<b>\1</b>", escaped)
    escaped = re.sub(r"(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)", r"<i>\1</i>", escaped)

    for idx, tok in enumerate(tokens):
        escaped = escaped.replace(f"\x00T{idx}\x00", tok)
    return escaped


def _split_table_row(line: str) -> list[str]:
    stripped = line.strip()
    if stripped.startswith("|"):
        stripped = stripped[1:]
    if stripped.endswith("|"):
        stripped = stripped[:-1]
    return [cell.strip() for cell in stripped.split("|")]


def _is_table_separator(line: str) -> bool:
    cells = _split_table_row(line)
    return bool(cells) and all(re.fullmatch(r":?-{3,}:?", c.strip()) for c in cells)


def markdown_to_html(md_text: str) -> str:
    """Convert Markdown body to clean semantic HTML suited for .reading-card."""
    lines = md_text.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    out: list[str] = []
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        # Fenced code block
        if stripped.startswith("```"):
            lang = stripped[3:].strip()
            code_lines: list[str] = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            if i < n:
                i += 1
            cls = f' class="language-{html.escape(lang, quote=True)}"' if lang else ""
            out.append(f"<pre><code{cls}>{html.escape(chr(10).join(code_lines))}</code></pre>")
            continue

        # Headings: ## -> h3, ### -> h4, #### -> h4, # -> h3
        m_head = re.match(r"^(#{1,6})\s+(.+?)\s*$", stripped)
        if m_head:
            level = len(m_head.group(1))
            tag = "h3" if level <= 2 else "h4"
            out.append(f"<{tag}>{render_inline_md(m_head.group(2))}</{tag}>")
            i += 1
            continue

        # Horizontal rule
        if re.fullmatch(r"([-*_])(\s*\1){2,}", stripped):
            out.append("<hr>")
            i += 1
            continue

        # Markdown pipe table
        if "|" in stripped and i + 1 < n and _is_table_separator(lines[i + 1]):
            headers = _split_table_row(stripped)
            i += 2
            rows: list[list[str]] = []
            while i < n and "|" in lines[i].strip() and lines[i].strip():
                rows.append(_split_table_row(lines[i]))
                i += 1
            th_html = "".join(f"<th>{render_inline_md(h)}</th>" for h in headers)
            body_rows: list[str] = []
            for row in rows:
                tds: list[str] = []
                for idx_c, h_name in enumerate(headers):
                    cell_val = row[idx_c] if idx_c < len(row) else ""
                    label = html.escape(re.sub(r"[*_`]", "", h_name), quote=True)
                    tds.append(f'<td data-label="{label}">{render_inline_md(cell_val)}</td>')
                body_rows.append(f"<tr>{''.join(tds)}</tr>")
            out.append(
                f'<table class="table"><thead><tr>{th_html}</tr></thead>'
                f"<tbody>{''.join(body_rows)}</tbody></table>"
            )
            continue

        # Blockquote
        if line.lstrip().startswith(">"):
            q_lines: list[str] = []
            while i < n and lines[i].lstrip().startswith(">"):
                q_lines.append(re.sub(r"^\s*>\s?", "", lines[i]).strip())
                i += 1
            out.append(f"<blockquote><p>{render_inline_md(' '.join(q_lines))}</p></blockquote>")
            continue

        # Unordered list
        if re.match(r"^\s*[-*+]\s+", line):
            items: list[str] = []
            while i < n and re.match(r"^\s*[-*+]\s+", lines[i]):
                item_text = re.sub(r"^\s*[-*+]\s+", "", lines[i]).strip()
                items.append(f"<li>{render_inline_md(item_text)}</li>")
                i += 1
            out.append(f"<ul>{''.join(items)}</ul>")
            continue

        # Ordered list
        if re.match(r"^\s*\d+[.)]\s+", line):
            items = []
            while i < n and re.match(r"^\s*\d+[.)]\s+", lines[i]):
                item_text = re.sub(r"^\s*\d+[.)]\s+", "", lines[i]).strip()
                items.append(f"<li>{render_inline_md(item_text)}</li>")
                i += 1
            out.append(f"<ol>{''.join(items)}</ol>")
            continue

        # Paragraph (collect consecutive plain lines)
        para_lines: list[str] = []
        while i < n:
            cur = lines[i]
            cur_s = cur.strip()
            if (
                not cur_s
                or cur_s.startswith("```")
                or re.match(r"^#{1,6}\s+", cur_s)
                or cur.lstrip().startswith(">")
                or re.match(r"^\s*[-*+]\s+", cur)
                or re.match(r"^\s*\d+[.)]\s+", cur)
                or ("|" in cur_s and i + 1 < n and _is_table_separator(lines[i + 1]))
            ):
                break
            para_lines.append(cur_s)
            i += 1
        out.append(f"<p>{render_inline_md(' '.join(para_lines))}</p>")

    return "\n".join(out)


def extract_sections(md_text: str, default_heading: str) -> list[dict[str, Any]]:
    """Group Markdown body into structured sections by ##/### headings."""
    sections: list[dict[str, Any]] = []
    cur_heading = default_heading
    cur_lines: list[str] = []

    def _flush() -> None:
        raw_body = "\n".join(cur_lines).strip()
        if not raw_body and not sections:
            return
        if not raw_body:
            return
        items = [
            re.sub(r"^\s*(?:[-*+]|\d+[.)])\s+", "", ln).strip()
            for ln in cur_lines
            if re.match(r"^\s*(?:[-*+]|\d+[.)])\s+", ln)
        ]
        sections.append({"heading": cur_heading, "bodyMd": raw_body, "items": items})

    for line in md_text.replace("\r\n", "\n").split("\n"):
        m = re.match(r"^#{2,3}\s+(.+?)\s*$", line.strip())
        if m:
            _flush()
            cur_heading = m.group(1).strip()
            cur_lines = []
        else:
            cur_lines.append(line)
    _flush()
    return sections


def infer_summary(md_text: str) -> str:
    """Pick first plain paragraph as lesson summary."""
    lines = md_text.replace("\r\n", "\n").split("\n")
    para: list[str] = []
    for line in lines:
        s = line.strip()
        if not s:
            if para:
                break
            continue
        if s.startswith(("#", ">", "-", "*", "+", "```", "|")) or re.match(r"^\d+[.)]\s+", s):
            if para:
                break
            continue
        para.append(s)
    text = re.sub(r"[*_`]", "", " ".join(para)).strip()
    if len(text) > 220:
        text = text[:217].rsplit(" ", 1)[0] + "..."
    return text


def build_lesson_record(
    md_path: Path,
    chapter_override: str | None = None,
    order_override: int | None = None,
    status_override: str | None = None,
    source_label: str | None = None,
) -> dict[str, Any]:
    """Parse a Markdown file into a normalized lesson record."""
    raw = md_path.read_text(encoding="utf-8-sig")
    meta, body = parse_frontmatter(raw)

    chapter_id, order = infer_chapter_and_order(md_path.stem, meta, chapter_override, order_override)
    inferred_title, body_no_h1 = extract_title_and_strip_h1(body, md_path.stem)
    title = str(meta.get("title") or inferred_title).strip()
    short_title = str(meta.get("shortTitle") or title).strip()

    remember_from_md, body_clean = extract_remember_callout(body_no_h1)
    if meta.get("rememberText"):
        remember_note: dict[str, str] | None = {
            "title": str(meta.get("rememberTitle") or "Ghi nhớ").strip(),
            "text": str(meta["rememberText"]).strip(),
        }
    else:
        remember_note = remember_from_md

    slug = str(meta.get("slug") or slugify_vi(title)).strip()
    lesson_id = str(meta.get("id") or f"{chapter_id}-{order:02d}").strip()
    summary = str(meta.get("summary") or infer_summary(body_clean) or title).strip()
    status = str(status_override or meta.get("status") or "published").strip().lower()
    if status not in ("published", "draft"):
        status = "published"

    badge = str(meta.get("badge") or ("Nháp" if status == "draft" else "Bài học")).strip()
    badge_variant = str(meta.get("badgeVariant") or ("neutral" if status == "draft" else "info")).strip()

    tags_raw = meta.get("tags") or []
    if isinstance(tags_raw, str):
        tags = [t.strip() for t in tags_raw.split(",") if t.strip()]
    else:
        tags = [str(t).strip() for t in tags_raw if str(t).strip()]

    video_url = str(meta.get("videoUrl") or "").strip()
    video_caption = str(meta.get("videoCaption") or f"Video • {title}").strip()
    video_duration = str(meta.get("videoDuration") or "").strip()
    practice_id = str(meta.get("practiceId") or "").strip()

    content_html = markdown_to_html(body_clean)
    sections = extract_sections(body_clean, short_title)

    if source_label is None:
        try:
            source_label = md_path.resolve().relative_to(REPO_ROOT.resolve()).as_posix()
        except ValueError:
            source_label = md_path.name

    return {
        "id": lesson_id,
        "chapterId": chapter_id,
        "order": order,
        "slug": slug,
        "title": title,
        "shortTitle": short_title,
        "summary": summary,
        "status": status,
        "badge": badge,
        "badgeVariant": badge_variant,
        "tags": tags,
        "video": {
            "url": video_url,
            "caption": video_caption,
            "duration": video_duration,
        },
        "practiceId": practice_id,
        "rememberNote": remember_note,
        "contentMd": body_clean,
        "contentHtml": content_html,
        "sections": sections,
        "sourceFile": source_label,
        "updatedAt": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
    }


def load_db(db_path: Path) -> dict[str, Any]:
    """Load existing db.json (including empty 0-byte file) and ensure base keys."""
    data: dict[str, Any] = {}
    if db_path.exists():
        raw = db_path.read_text(encoding="utf-8-sig").strip()
        if raw:
            loaded = json.loads(raw)
            if not isinstance(loaded, dict):
                raise ValueError(f"{db_path} must contain a JSON object at top level.")
            data = loaded

    if "course" not in data or not isinstance(data["course"], dict):
        data["course"] = dict(DEFAULT_COURSE)

    if "chapters" not in data or not isinstance(data["chapters"], list) or not data["chapters"]:
        data["chapters"] = [dict(ch) for ch in DEFAULT_CHAPTERS]
    else:
        default_by_id = {ch["id"]: ch for ch in DEFAULT_CHAPTERS}
        existing_ids = set()
        for ch in data["chapters"]:
            if not isinstance(ch, dict):
                continue
            cid = ch.get("id")
            if cid:
                existing_ids.add(cid)
            if cid in default_by_id:
                for k, v in default_by_id[cid].items():
                    if k not in ch or ch[k] in (None, ""):
                        ch[k] = v
        for ch in DEFAULT_CHAPTERS:
            if ch["id"] not in existing_ids:
                data["chapters"].append(dict(ch))
        data["chapters"].sort(key=lambda ch: (int(ch.get("order", 99)), str(ch.get("id", ""))))

    if "lessons" not in data or not isinstance(data["lessons"], list):
        data["lessons"] = []

    return data


def recalculate_chapter_counts(data: dict[str, Any]) -> None:
    """Recompute lessonCount and publishedCount per chapter."""
    lessons: list[dict[str, Any]] = data.get("lessons", [])
    for ch in data.get("chapters", []):
        cid = ch.get("id")
        ch_lessons = [ls for ls in lessons if ls.get("chapterId") == cid]
        ch["lessonCount"] = len(ch_lessons)
        ch["publishedCount"] = sum(1 for ls in ch_lessons if ls.get("status") == "published")


def upsert_lessons(data: dict[str, Any], records: list[dict[str, Any]]) -> tuple[int, int]:
    """Upsert lesson records by id (or sourceFile) and sort deterministically."""
    chapter_order_map = {
        ch["id"]: int(ch.get("order", 99)) for ch in data.get("chapters", []) if "id" in ch
    }
    existing: list[dict[str, Any]] = data["lessons"]
    inserted = 0
    updated = 0

    for rec in records:
        match_idx = None
        for idx, cur in enumerate(existing):
            if cur.get("id") == rec["id"] or (
                rec.get("sourceFile") and cur.get("sourceFile") == rec["sourceFile"]
            ):
                match_idx = idx
                break
        if match_idx is not None:
            existing[match_idx] = rec
            updated += 1
        else:
            existing.append(rec)
            inserted += 1

    existing.sort(
        key=lambda ls: (
            chapter_order_map.get(ls.get("chapterId", ""), 99),
            int(ls.get("order", 999)),
            str(ls.get("id", "")),
        )
    )
    recalculate_chapter_counts(data)
    return inserted, updated


def validate_db(db_path: Path) -> list[str]:
    """Validate db.json structure, uniqueness, and chapter references."""
    errors: list[str] = []
    if not db_path.exists():
        return [f"Missing file: {db_path}"]
    raw = db_path.read_text(encoding="utf-8-sig").strip()
    if not raw:
        return [f"File is empty: {db_path}"]
    try:
        data = json.loads(raw)
    except json.JSONDecodeError as exc:
        return [f"Invalid JSON in {db_path}: {exc}"]

    if not isinstance(data, dict):
        return ["Top-level db.json value must be a JSON object."]

    for key in ("course", "chapters", "lessons"):
        if key not in data:
            errors.append(f"Missing top-level key '{key}'.")

    chapters = data.get("chapters", [])
    chapter_ids = {ch.get("id") for ch in chapters if isinstance(ch, dict) and ch.get("id")}
    if len(chapter_ids) != len(chapters):
        errors.append("Duplicate or missing chapter id in 'chapters'.")

    seen_lesson_ids: set[str] = set()
    for idx, lesson in enumerate(data.get("lessons", [])):
        if not isinstance(lesson, dict):
            errors.append(f"lessons[{idx}] must be an object.")
            continue
        for req in REQUIRED_LESSON_FIELDS:
            if req not in lesson or lesson[req] in (None, ""):
                if req == "summary" and lesson.get("title"):
                    continue
                if req == "sections" and isinstance(lesson.get(req), list):
                    continue
                errors.append(f"lessons[{idx}] ({lesson.get('id', '?')}) missing '{req}'.")
        lid = str(lesson.get("id", ""))
        if lid in seen_lesson_ids:
            errors.append(f"Duplicate lesson id '{lid}'.")
        seen_lesson_ids.add(lid)
        cid = lesson.get("chapterId")
        if cid not in chapter_ids:
            errors.append(f"Lesson '{lid}' references unknown chapterId '{cid}'.")

    return errors


def collect_markdown_files(inputs: list[str]) -> list[Path]:
    """Resolve input .md files, or scan content/lessons/ when none given."""
    files: list[Path] = []
    if not inputs:
        if not DEFAULT_LESSONS_DIR.exists():
            return []
        for path in sorted(DEFAULT_LESSONS_DIR.rglob("*.md")):
            if path.name.lower() == "readme.md" or path.name.startswith("_"):
                continue
            files.append(path)
        return files

    for item in inputs:
        p = Path(item)
        if not p.exists():
            raise FileNotFoundError(f"Input path does not exist: {item}")
        if p.is_dir():
            for sub in sorted(p.rglob("*.md")):
                if sub.name.lower() == "readme.md" or sub.name.startswith("_"):
                    continue
                files.append(sub)
        else:
            files.append(p)
    return files


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Import Markdown (.md) lessons into db.json.")
    parser.add_argument("inputs", nargs="*", help="Markdown files or directories (defaults to content/lessons/)")
    parser.add_argument("--db", default=str(DEFAULT_DB_PATH), help="Path to db.json")
    parser.add_argument("--chapter", help="Override chapterId (e.g. ch1..ch5)")
    parser.add_argument("--order", type=int, help="Override lesson order integer")
    parser.add_argument("--status", choices=["published", "draft"], help="Override lesson status")
    parser.add_argument("--copy", action="store_true", help="Copy external .md files into content/lessons/")
    parser.add_argument("--dry-run", action="store_true", help="Print parsed summary without writing db.json")
    parser.add_argument("--validate", action="store_true", help="Validate db.json schema and exit")
    args = parser.parse_args(argv)

    db_path = Path(args.db)

    if args.validate:
        errs = validate_db(db_path)
        if errs:
            for e in errs:
                print(f"ERROR: {e}", file=sys.stderr)
            return 1
        data = load_db(db_path)
        print(f"OK: {len(data['chapters'])} chapters, {len(data['lessons'])} lessons in {db_path}")
        return 0

    md_files = collect_markdown_files(args.inputs)
    if not md_files:
        print("No Markdown lesson files found to import.")
        return 0

    records: list[dict[str, Any]] = []
    for src_path in md_files:
        target_path = src_path
        if args.copy and not args.dry_run:
            DEFAULT_LESSONS_DIR.mkdir(parents=True, exist_ok=True)
            dest = DEFAULT_LESSONS_DIR / src_path.name
            if src_path.resolve() != dest.resolve():
                shutil.copy2(src_path, dest)
                target_path = dest

        rec = build_lesson_record(
            target_path,
            chapter_override=args.chapter,
            order_override=args.order,
            status_override=args.status,
        )
        records.append(rec)

    if args.dry_run:
        preview = [
            {
                "id": r["id"],
                "chapterId": r["chapterId"],
                "order": r["order"],
                "slug": r["slug"],
                "title": r["title"],
                "summary": r["summary"],
                "rememberNote": r["rememberNote"],
                "sectionsCount": len(r["sections"]),
                "sourceFile": r["sourceFile"],
            }
            for r in records
        ]
        print(json.dumps(preview, ensure_ascii=False, indent=2))
        return 0

    data = load_db(db_path)
    inserted, updated = upsert_lessons(data, records)
    db_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(
        f"Updated {db_path}: +{inserted} inserted, ~{updated} updated "
        f"(total {len(data['lessons'])} lessons across {len(data['chapters'])} chapters)."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
