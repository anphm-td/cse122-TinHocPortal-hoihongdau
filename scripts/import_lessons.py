#!/usr/bin/env python3
"""Import Markdown lessons (.md), practices (.json + .md), and quizzes (.json) into db.json for TinHocPortal (CSE122).

Supports both legacy content/ and the dual-edition curriculum architecture:
  - curriculum/ocean-themed/  -> curriculum/ocean-themed/db.ocean-themed.json (+ root db.json)
  - curriculum/standard/      -> curriculum/standard/db.standard.json (with Theme Purity Lint)

Zero third-party dependencies (Python 3.8+ stdlib only, UTF-8 safe on Windows).
"""

from __future__ import annotations

import argparse
import copy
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
DEFAULT_PRACTICES_DIR = REPO_ROOT / "content" / "practices"
DEFAULT_QUIZZES_DIR = REPO_ROOT / "content" / "quizzes"
DEFAULT_DB_PATH = REPO_ROOT / "db.json"

CURRICULUM_ROOT = REPO_ROOT / "curriculum"
OCEAN_ROOT = CURRICULUM_ROOT / "ocean-themed"
STANDARD_ROOT = CURRICULUM_ROOT / "standard"
DEEP_CS_META_PATH = CURRICULUM_ROOT / "deep-cs-metadata.json"

EXPECTED_CHAPTER_IDS = ("ch1", "ch2", "ch3", "ch4", "ch5")
EXPECTED_EXEMPTION_CHAPTER_IDS = ("ch2", "ch3", "ch4", "ch5")
EXPECTED_LESSONS_PER_CHAPTER = {"ch1": 13, "ch2": 6, "ch3": 7, "ch4": 6, "ch5": 6}
EXPECTED_PRACTICES_PER_CHAPTER = {"ch1": 11, "ch2": 3, "ch3": 4, "ch4": 3, "ch5": 3}
EXPECTED_STATION_COUNT = 17
VALID_OPTION_KEYS = ("A", "B", "C", "D")
VALID_DEPTH_ZONES = ("Z1", "Z2", "Z3", "Z4")
VALID_SCHULTE_LEVELS = ("Atoms", "Blocks", "Relations", "Macro Structure")
VALID_PRIMM_STAGES = ("Pre-code", "Predict-Run-Investigate", "Modify-Make", "System Transfer")
VALID_SKILL_GROUPS = ("word", "excel", "powerpoint", "ai", "os", "network", "security", "algorithm")
VALID_SANDBOX_TYPES = ("word", "excel", "powerpoint", "ai-pii", "cli-network", "security-algo")
EXPECTED_RECALL_DAYS = [1, 3, 7, 21]

# Match Unicode emojis and icon symbols while preserving legitimate math symbols
# (e.g. U+2308..U+230B ceiling/floor, U+2200..U+22FF math operators), arrows
# (U+2190..U+21FF), circled beat digits (U+2460..U+2463), and box-drawing chars.
ICON_EMOJI_PATTERN: re.Pattern[str] = re.compile(
    "["
    "\U0001F000-\U0001FAFF"  # Supplementary-plane emojis & pictographs
    "\u2600-\u27BF"          # Misc Symbols & Dingbats
    "\u231A-\u231B"          # Watch / Hourglass
    "\u23E9-\u23FA"          # Media / clock / record icons (keeps U+2308..U+230B)
    "\u25A0-\u25FF"          # Geometric icon shapes (e.g. U+25B6 play triangle)
    "\u2B05-\u2B55"          # Misc icon arrows / stars / circles
    "\uFE0E-\uFE0F"          # Variation selectors
    "\u200D"                 # Zero Width Joiner
    "\u20E3"                 # Combining enclosing keycap
    "]"
)

OCEAN_ONLY_CHAPTER_KEYS = (
    "oceanZone",
    "oceanZoneName",
    "creature",
    "depthRange",
    "depthMin",
    "depthMax",
    "tierLabel",
)

STANDARD_BANNED_TERMS = (
    "đấu trùm",
    "tàu lặn",
    "rãnh đại dương",
    "rãnh mariana",
    "challenger deep",
    "tầng mặt trời",
    "tầng ánh sáng yếu",
    "tầng vực tối",
    "tầng vực sâu",
    "cá mập trắng",
    "mực ma cà rồng",
    "cá cần câu",
    "bạch tuộc dumbo",
    "cá ốc",
    "cá vây chân",
    "anglerfish",
    "liên tưởng đại dương",
    "trạm lặn",
    "oxy tàu lặn",
    "thợ lặn",
    "rạn san hô",
    "hải trình",
    "hải dương học",
    "khoang điều áp",
    "bình oxy",
    "lặn đại dương",
    "oceanzone",
    "oceanlayer",
)

STANDARD_BANNED_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    (term, re.compile(rf"(?<!\w){re.escape(term)}(?!\w)", re.IGNORECASE | re.UNICODE))
    for term in STANDARD_BANNED_TERMS
]

DEFAULT_COURSE: dict[str, Any] = {
    "code": "CSE122",
    "name": "Tin học đại cương",
    "edition": "ocean-themed",
    "description": "Tin học đại cương qua thực hành — 5 chương theo hành trình lặn đại dương (0–11.000m).",
}

STANDARD_COURSE: dict[str, Any] = {
    "code": "CSE122",
    "name": "Tin học đại cương",
    "edition": "standard",
    "description": "Giáo trình chuẩn Đại học môn Tin học đại cương — 5 chương từ ứng dụng văn phòng đến tư duy thuật toán.",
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
        "pedagogicalBridge": "Nơi ánh sáng và người dùng gặp nhau trực tiếp: soạn thảo cộng tác & PDF, bảng tính hiện đại/Power Query/Dashboard, thuyết trình và ứng dụng AI văn phòng có kiểm chứng.",
        "keyConcepts": ["Word Styles, Biểu mẫu & PDF", "Excel Làm sạch, XLOOKUP & Power Query", "PowerPoint Slide Master & AI Văn phòng"],
        "accent": "sky",
        "practiceCount": 11,
        "unlockedByDefault": True,
        "quizId": "quiz-ch1",
        "gatePassScore": 7,
        "lessonCount": 13,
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
        "pedagogicalBridge": "Lặn qua bề mặt ứng dụng để thấy CPU, RAM, hệ thống tệp, dòng lệnh CLI và ảo hóa điều phối tài nguyên bên dưới.",
        "keyConcepts": ["Von Neumann & Nhị phân/UTF-8", "Hệ điều hành, Tiến trình & Tệp", "Dòng lệnh CLI & Ảo hóa VM/Container"],
        "accent": "blue",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "quizId": "quiz-ch2",
        "gatePassScore": 7,
        "lessonCount": 6,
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
        "pedagogicalBridge": "Như hệ thống cáp quang ngầm xuyên đại dương: giải thích gói tin, địa chỉ IP, DNS, giao thức web toàn cầu, đám mây và vận hành công sở số chuyên nghiệp.",
        "keyConcepts": ["TCP/IP, IPv4/IPv6 & Chẩn đoán mạng", "DNS, Giải phẫu URL & HTTP/HTTPS", "Đám mây & Vận hành Công sở Số"],
        "accent": "cyan",
        "practiceCount": 4,
        "unlockedByDefault": False,
        "quizId": "quiz-ch3",
        "gatePassScore": 7,
        "lessonCount": 7,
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
        "pedagogicalBridge": "Dưới áp suất lớn của rủi ro mạng, dữ liệu cần lớp giáp bảo vệ: xác thực đa yếu tố, mã hóa, VPN, sao lưu 3-2-1 và an toàn dữ liệu/kiểm định thiên kiến AI.",
        "keyConcepts": ["Tam giác CIA & Phòng chống Phishing", "MFA, Passkeys, Mã hóa & Sao lưu 3-2-1", "An toàn Dữ liệu AI & Đạo đức Doanh nghiệp"],
        "accent": "teal",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "quizId": "quiz-ch4",
        "gatePassScore": 7,
        "lessonCount": 6,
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
        "pedagogicalBridge": "Đáy lõi sâu nhất của khoa học máy tính: phân rã bài toán, lưu đồ, cấu trúc điều khiển, tìm kiếm/sắp xếp và kiểm thử thuật toán.",
        "keyConcepts": ["Tư duy máy tính, IPO & Lưu đồ/Giả mã", "Rẽ nhánh, Vòng lặp & Trace Table", "Tìm kiếm, Sắp xếp, Big-O & Kiểm thử"],
        "accent": "purple",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "quizId": "quiz-ch5",
        "gatePassScore": 7,
        "lessonCount": 6,
        "publishedCount": 0,
    },
]

STANDARD_CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch1",
        "order": 1,
        "title": "Chương 1 • Tin học văn phòng",
        "shortTitle": "Tin học văn phòng",
        "moduleLabel": "CHƯƠNG 1 • ỨNG DỤNG VĂN PHÒNG",
        "clo": "CLO1",
        "csLayer": "Tầng Ứng dụng (Application Layer)",
        "pedagogicalGoal": "Thành thạo soạn thảo chuẩn hành chính, cộng tác & biểu mẫu PDF, xử lý & làm sạch dữ liệu Excel/XLOOKUP/Power Query/Dashboard KPI, thiết kế thuyết trình và ứng dụng AI văn phòng có kiểm chứng.",
        "keyConcepts": ["Word Styles, Biểu mẫu & PDF", "Excel Làm sạch, XLOOKUP & Power Query", "PowerPoint Slide Master & AI Văn phòng"],
        "accent": "sky",
        "practiceCount": 11,
        "unlockedByDefault": True,
        "quizId": "quiz-ch1",
        "gatePassScore": 7,
        "lessonCount": 13,
        "publishedCount": 0,
    },
    {
        "id": "ch2",
        "order": 2,
        "title": "Chương 2 • Hệ điều hành & Máy tính",
        "shortTitle": "Hệ điều hành & Máy tính",
        "moduleLabel": "CHƯƠNG 2 • HỆ THỐNG & PHẦN CỨNG",
        "clo": "CLO2",
        "csLayer": "Tầng Hệ thống & Phần cứng (OS & Hardware)",
        "pedagogicalGoal": "Hiểu kiến trúc máy tính Von Neumann, biểu diễn nhị phân/UTF-8, cơ chế quản lý tiến trình và lưu trữ của hệ điều hành, thao tác dòng lệnh CLI và nguyên lý ảo hóa.",
        "keyConcepts": ["Von Neumann & Nhị phân/UTF-8", "Hệ điều hành, Tiến trình & Tệp", "Dòng lệnh CLI & Ảo hóa VM/Container"],
        "accent": "blue",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "quizId": "quiz-ch2",
        "gatePassScore": 7,
        "lessonCount": 6,
        "publishedCount": 0,
    },
    {
        "id": "ch3",
        "order": 3,
        "title": "Chương 3 • Mạng máy tính & Internet",
        "shortTitle": "Mạng máy tính & Internet",
        "moduleLabel": "CHƯƠNG 3 • MẠNG & INTERNET",
        "clo": "CLO3",
        "csLayer": "Tầng Mạng & Internet (Network Layer)",
        "pedagogicalGoal": "Phân tích kiến trúc LAN/WAN, mô hình TCP/IP, địa chỉ IP, DNS & giải phẫu URL, giao thức HTTP/HTTPS qua DevTools, chẩn đoán mạng, cộng tác đám mây và vận hành công sở số chuyên nghiệp.",
        "keyConcepts": ["TCP/IP, IPv4/IPv6 & Chẩn đoán mạng", "DNS, Giải phẫu URL & HTTP/HTTPS", "Đám mây & Vận hành Công sở Số"],
        "accent": "cyan",
        "practiceCount": 4,
        "unlockedByDefault": False,
        "quizId": "quiz-ch3",
        "gatePassScore": 7,
        "lessonCount": 7,
        "publishedCount": 0,
    },
    {
        "id": "ch4",
        "order": 4,
        "title": "Chương 4 • An toàn & Bảo mật",
        "shortTitle": "An toàn & Bảo mật",
        "moduleLabel": "CHƯƠNG 4 • AN TOÀN THÔNG TIN",
        "clo": "CLO4",
        "csLayer": "Tầng An toàn & Bảo mật (Security Layer)",
        "pedagogicalGoal": "Vận dụng Tam giác CIA, phòng tránh Phishing & kỹ nghệ xã hội, xác thực đa yếu tố MFA/Passkeys, mã hóa, tường lửa, VPN, sao lưu 3-2-1 và an toàn dữ liệu AI, phòng ngừa thiên kiến trong doanh nghiệp.",
        "keyConcepts": ["Tam giác CIA & Phòng chống Phishing", "MFA, Passkeys, Mã hóa & Sao lưu 3-2-1", "An toàn Dữ liệu AI & Đạo đức Doanh nghiệp"],
        "accent": "teal",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "quizId": "quiz-ch4",
        "gatePassScore": 7,
        "lessonCount": 6,
        "publishedCount": 0,
    },
    {
        "id": "ch5",
        "order": 5,
        "title": "Chương 5 • Tư duy thuật toán",
        "shortTitle": "Tư duy thuật toán",
        "moduleLabel": "CHƯƠNG 5 • TƯ DUY THUẬT TOÁN",
        "clo": "CLO5",
        "csLayer": "Tầng Lõi Thuật toán (Algorithm Core)",
        "pedagogicalGoal": "Áp dụng tư duy máy tính và mô hình IPO, thiết kế lưu đồ và giả mã, kiểm chứng vòng lặp bằng bảng vết, phân tích tìm kiếm/sắp xếp theo Big-O và thiết kế ca kiểm thử gỡ lỗi.",
        "keyConcepts": ["Tư duy máy tính, IPO & Lưu đồ/Giả mã", "Rẽ nhánh, Vòng lặp & Trace Table", "Tìm kiếm, Sắp xếp, Big-O & Kiểm thử"],
        "accent": "purple",
        "practiceCount": 3,
        "unlockedByDefault": False,
        "quizId": "quiz-ch5",
        "gatePassScore": 7,
        "lessonCount": 6,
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

REQUIRED_PRACTICE_FIELDS = (
    "id",
    "chapterId",
    "lessonId",
    "title",
    "software",
    "status",
    "estimatedMinutes",
    "description",
    "steps",
    "deliverable",
    "rubric",
)


def _configure_stdio_utf8() -> None:
    """Ensure UTF-8 output does not crash on Windows codepages."""
    for stream in (sys.stdout, sys.stderr):
        reconfigure = getattr(stream, "reconfigure", None)
        if callable(reconfigure):
            try:
                reconfigure(encoding="utf-8", errors="replace")
            except Exception:
                pass


def get_edition_paths(edition: str) -> dict[str, Path]:
    """Return lessons/practices/quizzes directories and output db path for an edition."""
    if edition == "legacy":
        return {
            "root": REPO_ROOT / "content",
            "lessons": DEFAULT_LESSONS_DIR,
            "practices": DEFAULT_PRACTICES_DIR,
            "quizzes": DEFAULT_QUIZZES_DIR,
            "db": DEFAULT_DB_PATH,
        }
    if edition == "ocean-themed":
        return {
            "root": OCEAN_ROOT,
            "lessons": OCEAN_ROOT / "lessons",
            "practices": OCEAN_ROOT / "practices",
            "quizzes": OCEAN_ROOT / "quizzes",
            "db": OCEAN_ROOT / "db.ocean-themed.json",
        }
    if edition == "standard":
        return {
            "root": STANDARD_ROOT,
            "lessons": STANDARD_ROOT / "lessons",
            "practices": STANDARD_ROOT / "practices",
            "quizzes": STANDARD_ROOT / "quizzes",
            "db": STANDARD_ROOT / "db.standard.json",
        }
    raise ValueError(f"Unsupported edition: {edition}")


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
            break

    human = re.sub(r"^(?:ch\d+[-_]\d+[-_]?|\d+[-_]?)", "", fallback_stem, flags=re.IGNORECASE)
    human = human.replace("-", " ").replace("_", " ").strip()
    return (human.capitalize() if human else fallback_stem), body


def extract_remember_callout(body: str) -> tuple[dict[str, str] | None, str]:
    """Extract a leading/standalone Ghi nhớ or [!NOTE]/[!TIP] blockquote when frontmatter lacks rememberText."""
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


def _rewrite_portal_url(url: str) -> str:
    """Rewrite relative Markdown lesson/practice links into working portal URLs."""
    raw = url.strip()
    m_pr = re.match(r"^(?:\.\./|\./)?(?:practices/)?(TH-[A-Z0-9_-]+)\.md(?:#.*)?$", raw, flags=re.IGNORECASE)
    if m_pr:
        return f"student-practice-detail.html?id={m_pr.group(1).upper()}"
    m_ls = re.match(r"^(?:\.\./|\./)?(?:lessons/)?(ch\d+-\d+[a-z]?)(?:-[^/#]+)?\.md(?:#.*)?$", raw, flags=re.IGNORECASE)
    if m_ls:
        return f"student-lesson-view.html?lesson={m_ls.group(1).lower()}"
    m_ch = re.match(r"^(?:\.\./|\./)?(?:chapters/)?(ch\d+)(?:-[^/#]+)?\.md(?:#.*)?$", raw, flags=re.IGNORECASE)
    if m_ch:
        return f"student-lesson-view.html?chapter={m_ch.group(1).lower()}"
    return raw


def _sanitize_url(url: str) -> str:
    url = _rewrite_portal_url(url)
    lower = url.lower()
    if lower.startswith(("javascript:", "data:text/html", "vbscript:")):
        return "#"
    return html.escape(url, quote=True)


def _normalize_safe_inline_html(text: str) -> str:
    """Convert common safe inline HTML tags (<b>, <strong>, <i>, <em>, <code>) to Markdown markers."""
    text = re.sub(r"</?(?:b|strong)>", "**", text, flags=re.IGNORECASE)
    text = re.sub(r"</?(?:i|em)>", "*", text, flags=re.IGNORECASE)
    text = re.sub(r"</?code>", "`", text, flags=re.IGNORECASE)
    text = re.sub(r"<br\s*/?>", " ", text, flags=re.IGNORECASE)
    text = re.sub(r"</?[a-zA-Z][^>]*>", "", text)
    return text.strip()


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
    if stripped.endswith("|") and not stripped.endswith(r"\|"):
        stripped = stripped[:-1]
    cells: list[str] = []
    buf: list[str] = []
    in_code = False
    i = 0
    n = len(stripped)
    while i < n:
        ch = stripped[i]
        if ch == "\\" and i + 1 < n and stripped[i + 1] == "|":
            buf.append("|")
            i += 2
            continue
        if ch == "`":
            in_code = not in_code
            buf.append(ch)
            i += 1
            continue
        if ch == "|" and not in_code:
            cells.append("".join(buf).strip())
            buf = []
            i += 1
            continue
        buf.append(ch)
        i += 1
    cells.append("".join(buf).strip())
    return cells


def _is_table_separator(line: str) -> bool:
    cells = _split_table_row(line)
    return bool(cells) and all(re.fullmatch(r":?-{3,}:?", c.strip()) for c in cells)


ALERT_META: dict[str, tuple[str, str]] = {
    "TIP": ("alert--info", "Mẹo thực hành"),
    "NOTE": ("alert--info", "Ghi chú"),
    "IMPORTANT": ("alert--info", "Quan trọng"),
    "WARNING": ("alert--warning", "Cảnh báo"),
    "CAUTION": ("alert--warning", "Lưu ý quan trọng"),
}


def _render_blockquote_or_alert(q_lines: list[str]) -> str:
    """Render standard blockquote or GitHub Alert (> [!TIP], > [!NOTE], > [!IMPORTANT], > [!WARNING])."""
    first_non_empty_idx = None
    for idx, ql in enumerate(q_lines):
        if ql.strip():
            first_non_empty_idx = idx
            break

    if first_non_empty_idx is not None:
        m_alert = re.match(
            r"^\[!(TIP|NOTE|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$",
            q_lines[first_non_empty_idx].strip(),
            flags=re.IGNORECASE,
        )
        if m_alert:
            kind = m_alert.group(1).upper()
            inline_rest = m_alert.group(2).strip()
            alert_cls, default_title = ALERT_META[kind]
            body_lines: list[str] = []
            if inline_rest:
                body_lines.append(inline_rest)
            body_lines.extend(q_lines[first_non_empty_idx + 1 :])
            body_md = "\n".join(body_lines).strip()
            body_html = markdown_to_html(body_md) if body_md else ""
            return (
                f'<div class="alert {alert_cls}">'
                f'<div class="alert__title">{html.escape(default_title)}</div>'
                f"{body_html}"
                f"</div>"
            )

    # Regular blockquote: render inner markdown cleanly so multi-line/lists look sharp
    inner_md = "\n".join(q_lines).strip()
    inner_html = markdown_to_html(inner_md) if inner_md else ""
    return f"<blockquote>{inner_html}</blockquote>"


def _render_details_block(raw_block: str) -> str:
    """Render an HTML <details><summary>...</summary>...</details> block safely."""
    inner = re.sub(r"^\s*<details(?:\s[^>]*)?>", "", raw_block, count=1, flags=re.IGNORECASE)
    inner = re.sub(r"</details>\s*$", "", inner, count=1, flags=re.IGNORECASE).strip()

    summary_html = ""
    m_sum = re.search(r"<summary(?:\s[^>]*)?>(.*?)</summary>", inner, flags=re.IGNORECASE | re.DOTALL)
    if m_sum:
        raw_summary = _normalize_safe_inline_html(m_sum.group(1))
        summary_html = f"<summary>{render_inline_md(raw_summary)}</summary>"
        inner = (inner[: m_sum.start()] + "\n" + inner[m_sum.end() :]).strip()

    body_html = markdown_to_html(inner) if inner else ""
    if summary_html and body_html:
        return f"<details>{summary_html}\n{body_html}\n</details>"
    if summary_html:
        return f"<details>{summary_html}</details>"
    return f"<details>{body_html}</details>"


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

        # Fenced code block (including ```mermaid -> <pre class="mermaid">...</pre>)
        if stripped.startswith("```"):
            lang = stripped[3:].strip()
            code_lines: list[str] = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            if i < n:
                i += 1
            escaped_code = html.escape("\n".join(code_lines))
            if lang.lower() == "mermaid":
                out.append(f'<pre class="mermaid">{escaped_code}</pre>')
            else:
                cls = f' class="language-{html.escape(lang, quote=True)}"' if lang else ""
                out.append(f"<pre><code{cls}>{escaped_code}</code></pre>")
            continue

        # Safe collapsible <details> ... </details> block
        if re.match(r"^<details(?:\s[^>]*)?>", stripped, flags=re.IGNORECASE):
            d_lines = [line]
            if "</details>" not in stripped.lower():
                i += 1
                while i < n:
                    d_lines.append(lines[i])
                    if "</details>" in lines[i].lower():
                        break
                    i += 1
            i += 1
            out.append(_render_details_block("\n".join(d_lines)))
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

        # Blockquote or GitHub Alert (> [!TIP], > [!NOTE], > [!IMPORTANT], > [!WARNING])
        if line.lstrip().startswith(">"):
            q_lines: list[str] = []
            while i < n and lines[i].lstrip().startswith(">"):
                q_lines.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            out.append(_render_blockquote_or_alert(q_lines))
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
                or re.match(r"^<details(?:\s[^>]*)?>", cur_s, flags=re.IGNORECASE)
                or re.match(r"^#{1,6}\s+", cur_s)
                or re.fullmatch(r"([-*_])(\s*\1){2,}", cur_s)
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
    in_code_fence = False

    def _flush() -> None:
        raw_body = "\n".join(cur_lines).strip()
        if not raw_body:
            return
        items = [
            re.sub(r"^\s*(?:[-*+]|\d+[.)])\s+", "", ln).strip()
            for ln in cur_lines
            if re.match(r"^\s*(?:[-*+]|\d+[.)])\s+", ln)
        ]
        sections.append({"heading": cur_heading, "bodyMd": raw_body, "items": items})

    for line in md_text.replace("\r\n", "\n").split("\n"):
        if line.strip().startswith("```"):
            in_code_fence = not in_code_fence
            cur_lines.append(line)
            continue
        if not in_code_fence:
            m = re.match(r"^#{2,3}\s+(.+?)\s*$", line.strip())
            if m:
                _flush()
                cur_heading = m.group(1).strip()
                cur_lines = []
                continue
        cur_lines.append(line)
    _flush()
    return sections


def infer_summary(md_text: str) -> str:
    """Pick first plain paragraph as lesson summary."""
    lines = md_text.replace("\r\n", "\n").split("\n")
    para: list[str] = []
    in_details = False
    for line in lines:
        s = line.strip()
        if re.match(r"^<details(?:\s[^>]*)?>", s, flags=re.IGNORECASE):
            in_details = True
            if "</details>" in s.lower():
                in_details = False
            continue
        if in_details:
            if "</details>" in s.lower():
                in_details = False
            continue
        if not s:
            if para:
                break
            continue
        if s.startswith(("#", ">", "-", "*", "+", "```", "|", "<")) or re.match(r"^\d+[.)]\s+", s):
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

    if meta.get("rememberText"):
        remember_note: dict[str, str] | None = {
            "title": str(meta.get("rememberTitle") or "Ghi nhớ").strip(),
            "text": str(meta["rememberText"]).strip(),
        }
        body_clean = body_no_h1.strip()
    else:
        remember_from_md, body_clean = extract_remember_callout(body_no_h1)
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

    record: dict[str, Any] = {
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

    # Preserve optional enriched metadata only when present in frontmatter
    for opt_key in ("readingTime", "scrollTarget", "category", "oceanLayer", "depth", "skillGroup", "level"):
        if meta.get(opt_key) not in (None, ""):
            record[opt_key] = str(meta[opt_key]).strip()

    # Auto-derive skillGroup, level, wordCount & honest reading durations
    if not record.get("skillGroup"):
        if lesson_id in ("ch1-01", "ch1-02", "ch1-03", "ch1-04", "ch1-09"):
            record["skillGroup"] = "word"
        elif lesson_id in ("ch1-05", "ch1-06", "ch1-07", "ch1-10", "ch1-11"):
            record["skillGroup"] = "excel"
        elif lesson_id in ("ch1-08", "ch1-13"):
            record["skillGroup"] = "powerpoint"
        elif lesson_id == "ch1-12":
            record["skillGroup"] = "ai"
        elif chapter_id == "ch2":
            record["skillGroup"] = "os"
        elif chapter_id == "ch3":
            record["skillGroup"] = "network"
        elif chapter_id == "ch4":
            record["skillGroup"] = "security"
        else:
            record["skillGroup"] = "algorithm"

    if not record.get("level"):
        record["level"] = "advanced" if lesson_id in ("ch1-09", "ch1-10", "ch1-11", "ch2-06", "ch3-07", "ch4-06") else "core"

    plain_words = len(re.findall(r"\S+", re.sub(r"<[^>]+>", " ", content_html)))
    record["wordCount"] = plain_words
    deep_mins = max(4, round(plain_words / 220))
    quick_mins = max(3, min(8, round(deep_mins * 0.45)))
    record["quickReadTime"] = f"{quick_mins} phút"
    record["deepReadTime"] = f"{deep_mins} phút"
    record["readingTime"] = f"{quick_mins}–{deep_mins} phút"

    return record


def create_fresh_edition_db(edition: str) -> dict[str, Any]:
    """Create a clean base DB object with edition-appropriate course & chapters metadata."""
    if edition == "standard":
        return {
            "course": copy.deepcopy(STANDARD_COURSE),
            "chapters": copy.deepcopy(STANDARD_CHAPTERS),
            "lessons": [],
            "practices": [],
            "quizzes": [],
        }
    return {
        "course": copy.deepcopy(DEFAULT_COURSE),
        "chapters": copy.deepcopy(DEFAULT_CHAPTERS),
        "lessons": [],
        "practices": [],
        "quizzes": [],
    }


def load_db(db_path: Path, edition: str = "legacy") -> dict[str, Any]:
    """Load existing db.json (including empty 0-byte file) and ensure base keys."""
    data: dict[str, Any] = {}
    if db_path.exists():
        raw = db_path.read_text(encoding="utf-8-sig").strip()
        if raw:
            loaded = json.loads(raw)
            if not isinstance(loaded, dict):
                raise ValueError(f"{db_path} must contain a JSON object at top level.")
            data = loaded

    default_course = STANDARD_COURSE if edition == "standard" else DEFAULT_COURSE
    default_chapters = STANDARD_CHAPTERS if edition == "standard" else DEFAULT_CHAPTERS

    if "course" not in data or not isinstance(data["course"], dict):
        data["course"] = copy.deepcopy(default_course)

    if "chapters" not in data or not isinstance(data["chapters"], list) or not data["chapters"]:
        data["chapters"] = copy.deepcopy(default_chapters)
    else:
        default_by_id = {ch["id"]: ch for ch in default_chapters}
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
                        ch[k] = copy.deepcopy(v)
        for ch in default_chapters:
            if ch["id"] not in existing_ids:
                data["chapters"].append(copy.deepcopy(ch))
        data["chapters"].sort(key=lambda ch: (int(ch.get("order", 99)), str(ch.get("id", ""))))

    if "lessons" not in data or not isinstance(data["lessons"], list):
        data["lessons"] = []

    return data


def recalculate_chapter_counts(data: dict[str, Any]) -> None:
    """Recompute lessonCount, publishedCount, practiceCount, quizId, and gatePassScore per chapter."""
    lessons: list[dict[str, Any]] = data.get("lessons", [])
    practices: list[dict[str, Any]] = data.get("practices", []) if isinstance(data.get("practices"), list) else []
    quizzes: list[dict[str, Any]] = data.get("quizzes", []) if isinstance(data.get("quizzes"), list) else []
    quiz_by_chapter = {
        q.get("chapterId"): q for q in quizzes if isinstance(q, dict) and q.get("chapterId")
    }

    for ch in data.get("chapters", []):
        cid = ch.get("id")
        ch_lessons = [ls for ls in lessons if ls.get("chapterId") == cid]
        ch["lessonCount"] = len(ch_lessons)
        ch["publishedCount"] = sum(1 for ls in ch_lessons if ls.get("status") == "published")
        if practices:
            ch["practiceCount"] = sum(
                1 for pr in practices if isinstance(pr, dict) and pr.get("chapterId") == cid
            )
        if cid in quiz_by_chapter:
            qz = quiz_by_chapter[cid]
            if qz.get("id"):
                ch["quizId"] = qz["id"]
            rules = qz.get("rules")
            if isinstance(rules, dict) and isinstance(rules.get("passScore"), int):
                ch["gatePassScore"] = rules["passScore"]


def _resolve_practice_markdown_path(
    practice: dict[str, Any],
    practices_dir: Path,
    edition_root: Path | None,
) -> Path | None:
    """Resolve optional sourceFile (.md) path for a practice record."""
    source_file = str(practice.get("sourceFile") or "").strip()
    candidates: list[Path] = []
    if source_file:
        rel = Path(source_file)
        if rel.is_absolute():
            candidates.append(rel)
        else:
            if edition_root is not None:
                candidates.append(edition_root / rel)
            candidates.append(practices_dir.parent / rel)
            candidates.append(practices_dir / rel.name)
            candidates.append(REPO_ROOT / rel)
    pid = str(practice.get("id") or "").strip()
    if pid:
        candidates.append(practices_dir / f"{pid}.md")

    for cand in candidates:
        if cand.exists() and cand.is_file():
            return cand
    return None


def load_practices_from_dir(
    practices_dir: Path = DEFAULT_PRACTICES_DIR,
    edition_root: Path | None = None,
) -> list[dict[str, Any]]:
    """Load all practice JSON files and attach contentMd/contentHtml when sourceFile .md exists."""
    if not practices_dir.exists():
        return []
    records: list[dict[str, Any]] = []
    for path in sorted(practices_dir.glob("*.json")):
        if path.name.startswith("_"):
            continue
        raw = path.read_text(encoding="utf-8-sig").strip()
        if not raw:
            continue
        parsed = json.loads(raw)
        items: list[dict[str, Any]] = []
        if isinstance(parsed, list):
            items = [item for item in parsed if isinstance(item, dict)]
        elif isinstance(parsed, dict):
            items = [parsed]
        else:
            raise ValueError(f"{path} must contain a JSON array or object.")

        for item in items:
            pr = copy.deepcopy(item)
            md_path = _resolve_practice_markdown_path(pr, practices_dir, edition_root)
            if md_path is not None:
                md_raw = md_path.read_text(encoding="utf-8-sig")
                _, md_body = parse_frontmatter(md_raw)
                md_body = md_body.strip()
                pr["contentMd"] = md_body
                pr["contentHtml"] = markdown_to_html(md_body)
            records.append(pr)
    return records


def load_chapter_quizzes_from_dir(quizzes_dir: Path = DEFAULT_QUIZZES_DIR) -> list[dict[str, Any]]:
    """Load all chapter gate quiz files matching quizzes/ch*-quiz.json."""
    if not quizzes_dir.exists():
        return []
    records: list[dict[str, Any]] = []
    for path in sorted(quizzes_dir.glob("ch*-quiz.json")):
        if path.name.startswith("_"):
            continue
        raw = path.read_text(encoding="utf-8-sig").strip()
        if not raw:
            continue
        parsed = json.loads(raw)
        if not isinstance(parsed, dict):
            raise ValueError(f"{path} must contain a JSON object.")
        records.append(parsed)
    return records


def load_final_exam_from_dir(quizzes_dir: Path = DEFAULT_QUIZZES_DIR) -> dict[str, Any] | None:
    """Load quizzes/final-exam.json if present."""
    final_path = quizzes_dir / "final-exam.json"
    if not final_path.exists():
        return None
    raw = final_path.read_text(encoding="utf-8-sig").strip()
    if not raw:
        return None
    parsed = json.loads(raw)
    if not isinstance(parsed, dict):
        raise ValueError(f"{final_path} must contain a JSON object.")
    return parsed


def _resolve_deepcs_mode(obj: Any, mode_key: str) -> Any:
    """Recursively resolve dual-mode {standard, ocean} objects to the selected mode branch."""
    if isinstance(obj, dict):
        if set(obj.keys()) == {"standard", "ocean"}:
            return _resolve_deepcs_mode(obj[mode_key], mode_key)
        return {k: _resolve_deepcs_mode(v, mode_key) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_resolve_deepcs_mode(item, mode_key) for item in obj]
    return copy.deepcopy(obj)


def load_deepcs_metadata(meta_path: Path = DEEP_CS_META_PATH) -> dict[str, Any]:
    """Load curriculum/deep-cs-metadata.json if present."""
    if not meta_path.exists():
        raise FileNotFoundError(f"Missing DEEP-CS v2.0 metadata file: {meta_path}")
    raw = meta_path.read_text(encoding="utf-8-sig").strip()
    parsed = json.loads(raw)
    if not isinstance(parsed, dict):
        raise ValueError(f"{meta_path} must contain a JSON object at top level.")
    return parsed


def _resolve_station_dag(raw_station_dag: Any, mode_key: str) -> dict[str, Any]:
    """Resolve dual-mode fields in stationDag while keeping standard DB free of ocean terms."""
    if not isinstance(raw_station_dag, dict):
        return {}
    resolved = _resolve_deepcs_mode(raw_station_dag, mode_key)
    stations = resolved.get("stations")
    if isinstance(stations, list):
        clean_stations: list[dict[str, Any]] = []
        for st in stations:
            if not isinstance(st, dict):
                continue
            item = copy.deepcopy(st)
            if mode_key == "standard":
                item["title"] = item.get("titleStandard") or item.get("title") or item.get("id", "")
                item["curiosityHook"] = item.get("curiosityHookStandard") or item.get("curiosityHook") or ""
                item.pop("titleOcean", None)
                item.pop("curiosityHookOcean", None)
            else:
                item["title"] = (
                    item.get("titleOcean") or item.get("titleStandard") or item.get("title") or item.get("id", "")
                )
                item["curiosityHook"] = (
                    item.get("curiosityHookOcean")
                    or item.get("curiosityHookStandard")
                    or item.get("curiosityHook")
                    or ""
                )
            clean_stations.append(item)
        resolved["stations"] = clean_stations
    return resolved


def apply_deepcs_metadata(
    data: dict[str, Any],
    edition: str,
    meta_path: Path = DEEP_CS_META_PATH,
) -> tuple[int, int, int]:
    """Attach mode-specific DEEP-CS v2.0 metadata to root DB, chapters, and lessons."""
    if not meta_path.exists():
        return 0, 0, 0
    raw_meta = load_deepcs_metadata(meta_path)
    mode_key = "standard" if edition == "standard" else "ocean"

    methodology = _resolve_deepcs_mode(raw_meta.get("methodology", {}), mode_key)
    dag_raw = _resolve_deepcs_mode(raw_meta.get("dag", {}), mode_key)
    recommended_routes = dag_raw.pop("recommendedRoutes", []) if isinstance(dag_raw, dict) else []
    station_dag = _resolve_station_dag(raw_meta.get("stationDag", {}), mode_key)
    exemption_checks = _resolve_deepcs_mode(raw_meta.get("exemptionChecks", {}), mode_key)
    chapters_meta = _resolve_deepcs_mode(raw_meta.get("chapters", {}), mode_key)
    lessons_meta = _resolve_deepcs_mode(raw_meta.get("lessons", {}), mode_key)

    data["deepCs"] = {
        "schemaVersion": str(raw_meta.get("schemaVersion") or "2.0"),
        "mode": mode_key,
        "methodology": methodology,
        "dag": dag_raw,
        "stationDag": station_dag,
        "recommendedRoutes": recommended_routes,
        "exemptionChecks": exemption_checks,
    }

    chapters_attached = 0
    for ch in data.get("chapters", []):
        if not isinstance(ch, dict):
            continue
        cid = str(ch.get("id") or "").strip()
        if cid in chapters_meta:
            ch["deepCs"] = copy.deepcopy(chapters_meta[cid])
            chapters_attached += 1

    lessons_attached = 0
    for lesson in data.get("lessons", []):
        if not isinstance(lesson, dict):
            continue
        lid = str(lesson.get("id") or "").strip()
        if lid in lessons_meta:
            lesson["deepCs"] = copy.deepcopy(lessons_meta[lid])
            lessons_attached += 1

    exemption_cnt = len(exemption_checks) if isinstance(exemption_checks, dict) else 0
    return chapters_attached, lessons_attached, exemption_cnt


def _validate_deepcs(
    data: dict[str, Any],
    detected_edition: str,
    chapter_ids: set[str],
    lesson_chapter_map: dict[str, str],
    seen_all_qids: set[str],
    seen_all_qtexts: dict[str, str],
    errors: list[str],
) -> None:
    """Validate DEEP-CS v2.0 metadata on root DB, chapters, lessons, and exemptionChecks."""
    deepcs = data.get("deepCs")
    if not isinstance(deepcs, dict):
        errors.append("Missing top-level 'deepCs' object.")
        return

    expected_mode = "standard" if detected_edition == "standard" else "ocean"
    if deepcs.get("mode") != expected_mode:
        errors.append(f"deepCs.mode must be '{expected_mode}' (got {deepcs.get('mode')!r}).")

    # 1. Methodology
    meth = deepcs.get("methodology")
    if not isinstance(meth, dict):
        errors.append("deepCs.methodology must be an object.")
    else:
        if meth.get("name") != "DEEP-CS v2.0":
            errors.append(f"deepCs.methodology.name must be 'DEEP-CS v2.0' (got {meth.get('name')!r}).")
        beats = meth.get("beats")
        if not isinstance(beats, list) or len(beats) != 4:
            errors.append("deepCs.methodology.beats must contain exactly 4 beats.")
        else:
            beat_keys = [b.get("key") for b in beats if isinstance(b, dict)]
            if beat_keys != ["touch", "predict", "do", "anchor"]:
                errors.append(f"deepCs.methodology.beats keys must be touch/predict/do/anchor (got {beat_keys}).")
        states = meth.get("stationStates")
        if not isinstance(states, list) or len(states) != 3:
            errors.append("deepCs.methodology.stationStates must contain exactly 3 states.")
        else:
            state_keys = [s.get("key") for s in states if isinstance(s, dict)]
            if state_keys != ["locked", "ready", "completed"]:
                errors.append(f"deepCs.methodology.stationStates keys must be locked/ready/completed (got {state_keys}).")
        if meth.get("spacedRecallDays") != EXPECTED_RECALL_DAYS:
            errors.append(f"deepCs.methodology.spacedRecallDays must be {EXPECTED_RECALL_DAYS}.")

    # 2. DAG & recommendedRoutes
    dag = deepcs.get("dag")
    hard_gates: dict[str, list[str]] = {}
    if not isinstance(dag, dict):
        errors.append("deepCs.dag must be an object.")
    else:
        hg = dag.get("hardGates")
        if not isinstance(hg, dict):
            errors.append("deepCs.dag.hardGates must be an object mapping ch1..ch5.")
        else:
            for cid in EXPECTED_CHAPTER_IDS:
                if cid not in hg or not isinstance(hg[cid], list):
                    errors.append(f"deepCs.dag.hardGates missing list for '{cid}'.")
                else:
                    prereqs = hg[cid]
                    hard_gates[cid] = prereqs
                    if len(prereqs) > 2:
                        errors.append(f"deepCs.dag.hardGates['{cid}'] exceeds max fan-in 2 (got {len(prereqs)}).")
                    for p in prereqs:
                        if p not in chapter_ids:
                            errors.append(f"deepCs.dag.hardGates['{cid}'] references unknown chapter '{p}'.")
            if hg.get("ch1") != []:
                errors.append("deepCs.dag.hardGates['ch1'] must be empty (unlocked by default).")
        nodes = dag.get("nodes")
        if not isinstance(nodes, list) or len(nodes) != len(EXPECTED_CHAPTER_IDS):
            errors.append("deepCs.dag.nodes must contain all 5 chapter nodes.")

    # 2b. 17-station 2D branching stationDag
    station_dag = deepcs.get("stationDag")
    if not isinstance(station_dag, dict):
        errors.append("deepCs.stationDag must be an object.")
    else:
        stations = station_dag.get("stations")
        if not isinstance(stations, list) or len(stations) != EXPECTED_STATION_COUNT:
            errors.append(
                f"deepCs.stationDag.stations must contain {EXPECTED_STATION_COUNT} stations "
                f"(got {len(stations) if isinstance(stations, list) else type(stations).__name__})."
            )
        else:
            st_map: dict[str, dict[str, Any]] = {}
            covered_lessons: list[str] = []
            for s_idx, st in enumerate(stations):
                if not isinstance(st, dict):
                    errors.append(f"deepCs.stationDag.stations[{s_idx}] must be an object.")
                    continue
                sid = str(st.get("id") or "").strip()
                if not sid:
                    errors.append(f"deepCs.stationDag.stations[{s_idx}] missing 'id'.")
                    continue
                if sid in st_map:
                    errors.append(f"deepCs.stationDag duplicate station id '{sid}'.")
                st_map[sid] = st
                if st.get("chapterId") not in chapter_ids:
                    errors.append(f"deepCs.stationDag station '{sid}' has unknown chapterId '{st.get('chapterId')}'.")
                if st.get("zone") not in VALID_DEPTH_ZONES:
                    errors.append(f"deepCs.stationDag station '{sid}' has invalid zone '{st.get('zone')}'.")
                for req_sf in ("region", "depthRange", "title", "curiosityHook"):
                    if not str(st.get(req_sf) or "").strip():
                        errors.append(f"deepCs.stationDag station '{sid}' missing '{req_sf}'.")
                s_lessons = st.get("lessonIds")
                if not isinstance(s_lessons, list) or not s_lessons:
                    errors.append(f"deepCs.stationDag station '{sid}' must have a non-empty 'lessonIds' list.")
                else:
                    for lid in s_lessons:
                        if lid not in lesson_chapter_map:
                            errors.append(f"deepCs.stationDag station '{sid}' references unknown lessonId '{lid}'.")
                        covered_lessons.append(lid)
                s_prereqs = st.get("prereqs")
                if not isinstance(s_prereqs, list):
                    errors.append(f"deepCs.stationDag station '{sid}' must have a 'prereqs' list.")
                elif len(s_prereqs) > 2:
                    errors.append(f"deepCs.stationDag station '{sid}' exceeds max fan-in 2 (got {len(s_prereqs)}).")

            for sid, st in st_map.items():
                for p in st.get("prereqs") or []:
                    if p not in st_map:
                        errors.append(f"deepCs.stationDag station '{sid}' references unknown prereq '{p}'.")

            # Verify entryStations
            entries = station_dag.get("entryStations")
            if not isinstance(entries, list) or len(entries) < 3:
                errors.append("deepCs.stationDag.entryStations must list at least 3 parallel entry stations.")
            else:
                for eid in entries:
                    if eid not in st_map:
                        errors.append(f"deepCs.stationDag.entryStations references unknown station '{eid}'.")
                    elif st_map[eid].get("prereqs"):
                        errors.append(f"deepCs.stationDag entry station '{eid}' must have empty prereqs.")

            # Verify softLinks
            s_links = station_dag.get("softLinks")
            if isinstance(s_links, list):
                for sl_idx, pair in enumerate(s_links):
                    if not isinstance(pair, list) or len(pair) != 2 or pair[0] not in st_map or pair[1] not in st_map:
                        errors.append(f"deepCs.stationDag.softLinks[{sl_idx}] must be a valid [from, to] station pair.")

            # Verify acyclic via Kahn's algorithm
            in_deg = {sid: len(st.get("prereqs") or []) for sid, st in st_map.items()}
            adj: dict[str, list[str]] = {sid: [] for sid in st_map}
            for sid, st in st_map.items():
                for p in st.get("prereqs") or []:
                    if p in adj:
                        adj[p].append(sid)
            queue = [sid for sid, deg in in_deg.items() if deg == 0]
            visited_cnt = 0
            while queue:
                cur = queue.pop(0)
                visited_cnt += 1
                for nxt in adj[cur]:
                    in_deg[nxt] -= 1
                    if in_deg[nxt] == 0:
                        queue.append(nxt)
            if visited_cnt != len(st_map):
                errors.append("deepCs.stationDag contains a prerequisite cycle.")

            # Verify exact partition of all lessons
            if len(covered_lessons) != len(set(covered_lessons)):
                errors.append("deepCs.stationDag assigns one or more lessons to multiple stations.")
            missing_in_stations = sorted(set(lesson_chapter_map.keys()) - set(covered_lessons))
            if missing_in_stations:
                errors.append(f"deepCs.stationDag missing lessonIds: {', '.join(missing_in_stations)}.")

    routes = deepcs.get("recommendedRoutes")
    if not isinstance(routes, list) or len(routes) < 3:
        errors.append("deepCs.recommendedRoutes must contain at least 3 recommended routes.")
    else:
        for r_idx, route in enumerate(routes):
            if not isinstance(route, dict):
                errors.append(f"deepCs.recommendedRoutes[{r_idx}] must be an object.")
                continue
            for r_field in ("id", "title", "description", "chapters", "targets"):
                if not route.get(r_field):
                    errors.append(f"deepCs.recommendedRoutes[{r_idx}] missing '{r_field}'.")
            r_chs = route.get("chapters")
            if isinstance(r_chs, list) and hard_gates:
                passed: set[str] = set()
                for cid in r_chs:
                    if cid not in chapter_ids:
                        errors.append(f"deepCs.recommendedRoutes[{r_idx}] references unknown chapter '{cid}'.")
                        continue
                    missing_p = [p for p in hard_gates.get(cid, []) if p not in passed]
                    if missing_p:
                        errors.append(
                            f"deepCs.recommendedRoutes[{r_idx}] violates hardGates at '{cid}' (missing {missing_p})."
                        )
                    passed.add(cid)

    # 3. Exemption checks (ch2..ch5, each 3 questions: 2 predict + 1 quick-fix, passPercent == 80)
    ex_checks = deepcs.get("exemptionChecks")
    if not isinstance(ex_checks, dict):
        errors.append("deepCs.exemptionChecks must be an object keyed by ch2..ch5.")
    else:
        for cid in EXPECTED_EXEMPTION_CHAPTER_IDS:
            chk = ex_checks.get(cid)
            if not isinstance(chk, dict):
                errors.append(f"deepCs.exemptionChecks missing entry for '{cid}'.")
                continue
            c_label = f"deepCs.exemptionChecks['{cid}']"
            if chk.get("chapterId") != cid:
                errors.append(f"{c_label}: chapterId must be '{cid}'.")
            if chk.get("timeLimitMinutes") != 3:
                errors.append(f"{c_label}: timeLimitMinutes must be 3.")
            if chk.get("passPercent") != 80:
                errors.append(f"{c_label}: passPercent must be 80.")
            for f_str in ("id", "prereqChapterId", "title", "description"):
                if not str(chk.get(f_str) or "").strip():
                    errors.append(f"{c_label}: missing '{f_str}'.")
            qs = chk.get("questions")
            if not isinstance(qs, list) or len(qs) != 3:
                errors.append(f"{c_label}: must contain exactly 3 questions.")
                continue
            predict_cnt = 0
            quickfix_cnt = 0
            for q_idx, q in enumerate(qs):
                q_label = f"{c_label}.questions[{q_idx}]"
                if not isinstance(q, dict):
                    errors.append(f"{q_label}: must be an object.")
                    continue
                qid = str(q.get("id") or "").strip()
                if not qid:
                    errors.append(f"{q_label}: missing 'id'.")
                elif qid in seen_all_qids:
                    errors.append(f"{q_label}: duplicate question id '{qid}'.")
                else:
                    seen_all_qids.add(qid)
                qtype = q.get("type")
                if qtype == "predict":
                    predict_cnt += 1
                elif qtype == "quick-fix":
                    quickfix_cnt += 1
                else:
                    errors.append(f"{q_label}: type must be 'predict' or 'quick-fix' (got {qtype!r}).")
                q_lid = str(q.get("lessonId") or "").strip()
                if not q_lid or q_lid not in lesson_chapter_map:
                    errors.append(f"{q_label}: references unknown lessonId '{q_lid}'.")
                for q_req in ("topic", "question", "explanation"):
                    if not str(q.get(q_req) or "").strip():
                        errors.append(f"{q_label}: missing '{q_req}'.")
                q_text = str(q.get("question") or "").strip()
                if q_text:
                    norm_t = _normalize_question_text(q_text)
                    if norm_t in seen_all_qtexts:
                        errors.append(
                            f"{q_label}: duplicate question text matching '{seen_all_qtexts[norm_t]}'."
                        )
                    else:
                        seen_all_qtexts[norm_t] = qid or q_label
                opts = q.get("options")
                if not isinstance(opts, dict):
                    errors.append(f"{q_label}: 'options' must be an object with keys A..D.")
                else:
                    for opt_k in VALID_OPTION_KEYS:
                        if not str(opts.get(opt_k) or "").strip():
                            errors.append(f"{q_label}: missing option '{opt_k}'.")
                if q.get("correct") not in VALID_OPTION_KEYS:
                    errors.append(f"{q_label}: invalid 'correct' value '{q.get('correct')}'.")
            if predict_cnt != 2 or quickfix_cnt != 1:
                errors.append(
                    f"{c_label}: expected 2 'predict' + 1 'quick-fix' questions, found {predict_cnt} predict + {quickfix_cnt} quick-fix."
                )

    # 4. Per-chapter deepCs
    for ch in data.get("chapters", []):
        if not isinstance(ch, dict):
            continue
        cid = str(ch.get("id") or "?")
        ch_dc = ch.get("deepCs")
        if not isinstance(ch_dc, dict):
            errors.append(f"Chapter '{cid}' missing 'deepCs' metadata.")
            continue
        if ch_dc.get("depthZone") not in VALID_DEPTH_ZONES:
            errors.append(f"Chapter '{cid}' deepCs.depthZone invalid: {ch_dc.get('depthZone')!r}.")
        for req_k in ("hardGates", "softLinks", "gateCriteria", "deepCsSummary"):
            if req_k not in ch_dc or ch_dc[req_k] in (None, ""):
                errors.append(f"Chapter '{cid}' deepCs missing '{req_k}'.")

    # 5. Per-lesson deepCs (all 31 lessons)
    for lesson in data.get("lessons", []):
        if not isinstance(lesson, dict):
            continue
        lid = str(lesson.get("id") or "?")
        ls_dc = lesson.get("deepCs")
        if not isinstance(ls_dc, dict):
            errors.append(f"Lesson '{lid}' missing 'deepCs' metadata.")
            continue
        if ls_dc.get("depthZone") not in VALID_DEPTH_ZONES:
            errors.append(f"Lesson '{lid}' deepCs.depthZone invalid: {ls_dc.get('depthZone')!r}.")
        if ls_dc.get("schulteLevel") not in VALID_SCHULTE_LEVELS:
            errors.append(f"Lesson '{lid}' deepCs.schulteLevel invalid: {ls_dc.get('schulteLevel')!r}.")
        if ls_dc.get("primmStage") not in VALID_PRIMM_STAGES:
            errors.append(f"Lesson '{lid}' deepCs.primmStage invalid: {ls_dc.get('primmStage')!r}.")

        beats = ls_dc.get("beats")
        if not isinstance(beats, dict):
            errors.append(f"Lesson '{lid}' deepCs.beats must be an object.")
        else:
            for b_req in ("touch", "predictPrompt", "predictExplain", "anchorSummary"):
                if not str(beats.get(b_req) or "").strip():
                    errors.append(f"Lesson '{lid}' deepCs.beats missing '{b_req}'.")
            hint_val = beats.get("doHintSocratic")
            if isinstance(hint_val, list):
                if not hint_val or not all(isinstance(step, str) and step.strip() for step in hint_val):
                    errors.append(f"Lesson '{lid}' deepCs.beats.doHintSocratic list must contain non-empty strings.")
            elif not str(hint_val or "").strip():
                errors.append(f"Lesson '{lid}' deepCs.beats missing 'doHintSocratic'.")
            p_opts = beats.get("predictOptions")
            if not isinstance(p_opts, dict):
                errors.append(f"Lesson '{lid}' deepCs.beats.predictOptions must be an object A..D.")
            else:
                for opt_k in VALID_OPTION_KEYS:
                    if not str(p_opts.get(opt_k) or "").strip():
                        errors.append(f"Lesson '{lid}' deepCs.beats.predictOptions missing '{opt_k}'.")
            if beats.get("predictCorrect") not in VALID_OPTION_KEYS:
                errors.append(f"Lesson '{lid}' deepCs.beats.predictCorrect invalid: {beats.get('predictCorrect')!r}.")

        mb = ls_dc.get("metaphorBreakpoint")
        if not isinstance(mb, dict):
            errors.append(f"Lesson '{lid}' deepCs.metaphorBreakpoint must be an object.")
        else:
            for mb_req in ("surfaceMetaphor", "breakpointScenario", "notionalMachine"):
                if not str(mb.get(mb_req) or "").strip():
                    errors.append(f"Lesson '{lid}' deepCs.metaphorBreakpoint missing '{mb_req}'.")

        sr = ls_dc.get("spacedRecall")
        if not isinstance(sr, dict):
            errors.append(f"Lesson '{lid}' deepCs.spacedRecall must be an object.")
        else:
            if sr.get("intervalsDays") != EXPECTED_RECALL_DAYS:
                errors.append(f"Lesson '{lid}' deepCs.spacedRecall.intervalsDays must be {EXPECTED_RECALL_DAYS}.")
            if not str(sr.get("transferPrompt") or "").strip():
                errors.append(f"Lesson '{lid}' deepCs.spacedRecall missing 'transferPrompt'.")


def sync_practices_and_quizzes(
    data: dict[str, Any],
    practices_dir: Path = DEFAULT_PRACTICES_DIR,
    quizzes_dir: Path = DEFAULT_QUIZZES_DIR,
    edition_root: Path | None = None,
) -> tuple[int, int, bool]:
    """Load practices, chapter quizzes, and final exam into db data with deterministic ordering."""
    chapter_order_map = {
        ch["id"]: int(ch.get("order", 99)) for ch in data.get("chapters", []) if "id" in ch
    }

    practices = load_practices_from_dir(practices_dir, edition_root=edition_root)
    if practices:
        practices.sort(
            key=lambda pr: (
                chapter_order_map.get(str(pr.get("chapterId", "")), 99),
                str(pr.get("id", "")),
            )
        )
        data["practices"] = practices

    quizzes = load_chapter_quizzes_from_dir(quizzes_dir)
    if quizzes:
        quizzes.sort(
            key=lambda qz: (
                chapter_order_map.get(str(qz.get("chapterId", "")), 99),
                str(qz.get("id", "")),
            )
        )
        data["quizzes"] = quizzes

    final_exam = load_final_exam_from_dir(quizzes_dir)
    has_final = final_exam is not None
    if has_final:
        data["finalExam"] = final_exam

    recalculate_chapter_counts(data)
    return len(practices), len(quizzes), has_final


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


def _normalize_question_text(text: str) -> str:
    """Normalize question text to detect duplicates regardless of whitespace/casing."""
    cleaned = re.sub(r"\s+", " ", text.strip().lower())
    return cleaned


def _validate_rubric(rubric: Any, context: str, errors: list[str]) -> None:
    """Validate a rubric list of {criterion, points} objects summing to exactly 10."""
    if not isinstance(rubric, list) or not rubric:
        errors.append(f"{context}: 'rubric' must be a non-empty list.")
        return
    total_points = 0.0
    for idx, item in enumerate(rubric):
        if not isinstance(item, dict):
            errors.append(f"{context}: rubric[{idx}] must be an object.")
            continue
        if not str(item.get("criterion") or "").strip():
            errors.append(f"{context}: rubric[{idx}] missing 'criterion'.")
        pts = item.get("points")
        if not isinstance(pts, (int, float)) or isinstance(pts, bool) or pts <= 0:
            errors.append(f"{context}: rubric[{idx}] 'points' must be a positive number.")
        else:
            total_points += float(pts)
    if abs(total_points - 10.0) > 1e-6:
        errors.append(f"{context}: rubric points sum to {total_points:g}, expected 10.")


def _validate_question(
    question: Any,
    context: str,
    expected_chapter_id: str | None,
    chapter_ids: set[str],
    lesson_chapter_map: dict[str, str],
    seen_question_ids: set[str],
    seen_question_texts: dict[str, str],
    errors: list[str],
) -> None:
    """Validate a multiple-choice question object and check for duplicate IDs/texts."""
    if not isinstance(question, dict):
        errors.append(f"{context}: question must be an object.")
        return
    qid = str(question.get("id") or "").strip()
    if not qid:
        errors.append(f"{context}: missing question 'id'.")
    elif qid in seen_question_ids:
        errors.append(f"{context}: duplicate question id '{qid}'.")
    else:
        seen_question_ids.add(qid)

    q_label = f"{context} ({qid or '?'})"
    q_cid = str(question.get("chapterId") or "").strip()
    if expected_chapter_id is not None:
        if q_cid != expected_chapter_id:
            errors.append(f"{q_label}: chapterId '{q_cid}' does not match expected '{expected_chapter_id}'.")
    elif q_cid not in chapter_ids:
        errors.append(f"{q_label}: unknown chapterId '{q_cid}'.")

    q_lid = str(question.get("lessonId") or "").strip()
    if not q_lid or q_lid not in lesson_chapter_map:
        errors.append(f"{q_label}: references unknown lessonId '{q_lid}'.")
    elif q_cid and lesson_chapter_map[q_lid] != q_cid:
        errors.append(
            f"{q_label}: lessonId '{q_lid}' belongs to '{lesson_chapter_map[q_lid]}', not '{q_cid}'."
        )

    for field in ("topic", "difficulty", "bloomLevel", "question", "explanation"):
        if not str(question.get(field) or "").strip():
            errors.append(f"{q_label}: missing or empty '{field}'.")

    q_text = str(question.get("question") or "").strip()
    if q_text:
        norm_text = _normalize_question_text(q_text)
        if norm_text in seen_question_texts:
            errors.append(
                f"{q_label}: duplicate question text matching '{seen_question_texts[norm_text]}'."
            )
        else:
            seen_question_texts[norm_text] = qid or q_label

    options = question.get("options")
    if not isinstance(options, dict):
        errors.append(f"{q_label}: 'options' must be an object with keys A, B, C, D.")
    else:
        for opt_key in VALID_OPTION_KEYS:
            if opt_key not in options or not str(options.get(opt_key) or "").strip():
                errors.append(f"{q_label}: missing or empty option '{opt_key}'.")

    correct = question.get("correct")
    if correct not in VALID_OPTION_KEYS:
        errors.append(f"{q_label}: invalid 'correct' value '{correct}' (must be A/B/C/D).")


def lint_zero_icons(root_dir: Path) -> list[str]:
    """Scan all .md and .json files under root_dir (or a single file) for any Unicode emoji/icon."""
    violations: list[str] = []
    if not root_dir.exists():
        return [f"Zero-Icons Lint: missing path {root_dir}"]

    if root_dir.is_file():
        files = [root_dir] if root_dir.suffix.lower() in (".md", ".json") else []
    else:
        files = sorted(
            p
            for p in root_dir.rglob("*")
            if p.is_file() and p.suffix.lower() in (".md", ".json")
        )

    for file_path in files:
        try:
            rel_path = file_path.resolve().relative_to(REPO_ROOT.resolve()).as_posix()
        except ValueError:
            rel_path = str(file_path)

        text = file_path.read_text(encoding="utf-8-sig")
        for line_no, line in enumerate(text.splitlines(), start=1):
            matches = ICON_EMOJI_PATTERN.findall(line)
            if matches:
                codes = ", ".join(sorted({f"U+{ord(ch):04X}" for ch in matches}))
                snippet = line.strip()
                if len(snippet) > 120:
                    snippet = snippet[:117] + "..."
                violations.append(
                    f"Zero-Icons Lint [{rel_path}:{line_no}]: disallowed icon/emoji ({codes}) in: {snippet}"
                )
    return violations


def lint_standard_theme_purity(standard_root: Path = STANDARD_ROOT) -> list[str]:
    """Scan all .md and .json files under curriculum/standard/ for banned ocean/gamification terms."""
    violations: list[str] = []
    if not standard_root.exists():
        return [f"Theme Purity Lint: missing directory {standard_root}"]

    files = sorted(
        p
        for p in standard_root.rglob("*")
        if p.is_file() and p.suffix.lower() in (".md", ".json")
    )
    for file_path in files:
        try:
            rel_path = file_path.resolve().relative_to(REPO_ROOT.resolve()).as_posix()
        except ValueError:
            rel_path = str(file_path)

        text = file_path.read_text(encoding="utf-8-sig")
        for line_no, line in enumerate(text.splitlines(), start=1):
            for term, pattern in STANDARD_BANNED_PATTERNS:
                if pattern.search(line):
                    snippet = line.strip()
                    if len(snippet) > 120:
                        snippet = snippet[:117] + "..."
                    violations.append(
                        f"Theme Purity Lint [{rel_path}:{line_no}]: banned term '{term}' in: {snippet}"
                    )
    return violations


def validate_db(db_path: Path, edition: str | None = None) -> list[str]:
    """Validate a built DB JSON comprehensively: chapters, lessons, practices, quizzes, finalExam & uniqueness."""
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

    detected_edition = edition
    if detected_edition is None:
        course_obj = data.get("course")
        if isinstance(course_obj, dict) and course_obj.get("edition") in ("ocean-themed", "standard"):
            detected_edition = str(course_obj["edition"])
        else:
            detected_edition = "legacy"

    is_dual = detected_edition in ("ocean-themed", "standard")
    is_standard = detected_edition == "standard"

    for key in ("course", "chapters", "lessons", "practices", "quizzes", "finalExam"):
        if key not in data:
            errors.append(f"Missing top-level key '{key}'.")

    # 1. Validate chapters (must contain all 5 expected chapters ch1..ch5)
    chapters = data.get("chapters", [])
    if not isinstance(chapters, list):
        errors.append("'chapters' must be a list.")
        chapters = []

    chapter_ids = {ch.get("id") for ch in chapters if isinstance(ch, dict) and ch.get("id")}
    if len(chapter_ids) != len(chapters):
        errors.append("Duplicate or missing chapter id in 'chapters'.")
    missing_chapters = [cid for cid in EXPECTED_CHAPTER_IDS if cid not in chapter_ids]
    if missing_chapters:
        errors.append(f"Missing expected chapters: {', '.join(missing_chapters)}.")
    if len(chapters) != len(EXPECTED_CHAPTER_IDS):
        errors.append(f"Expected {len(EXPECTED_CHAPTER_IDS)} chapters, found {len(chapters)}.")

    if is_standard:
        for ch in chapters:
            if not isinstance(ch, dict):
                continue
            cid = ch.get("id", "?")
            for forbidden in OCEAN_ONLY_CHAPTER_KEYS:
                if forbidden in ch and ch[forbidden] not in (None, ""):
                    errors.append(f"Standard chapter '{cid}' must not contain ocean metadata key '{forbidden}'.")

    # 2. Validate lessons
    lessons = data.get("lessons", [])
    if not isinstance(lessons, list):
        errors.append("'lessons' must be a list.")
        lessons = []

    seen_lesson_ids: set[str] = set()
    lesson_chapter_map: dict[str, str] = {}
    lesson_counts_by_ch: dict[str, int] = {cid: 0 for cid in chapter_ids}
    published_counts_by_ch: dict[str, int] = {cid: 0 for cid in chapter_ids}

    for idx, lesson in enumerate(lessons):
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
        lid = str(lesson.get("id", "")).strip()
        if lid in seen_lesson_ids:
            errors.append(f"Duplicate lesson id '{lid}'.")
        seen_lesson_ids.add(lid)
        cid = str(lesson.get("chapterId", "")).strip()
        if cid not in chapter_ids:
            errors.append(f"Lesson '{lid}' references unknown chapterId '{cid}'.")
        else:
            lesson_chapter_map[lid] = cid
            lesson_counts_by_ch[cid] = lesson_counts_by_ch.get(cid, 0) + 1
            if lesson.get("status") == "published":
                published_counts_by_ch[cid] = published_counts_by_ch.get(cid, 0) + 1

        if is_standard:
            for forbidden in ("oceanLayer", "depth"):
                if lesson.get(forbidden) not in (None, ""):
                    errors.append(f"Standard lesson '{lid}' must not contain '{forbidden}'.")

    expected_total_lessons = sum(EXPECTED_LESSONS_PER_CHAPTER.values())
    if is_dual and len(lessons) != expected_total_lessons:
        errors.append(f"Expected {expected_total_lessons} lessons in {detected_edition}, found {len(lessons)}.")

    for ch in chapters:
        if not isinstance(ch, dict):
            continue
        cid = ch.get("id")
        if not cid:
            continue
        actual_cnt = lesson_counts_by_ch.get(cid, 0)
        if actual_cnt == 0:
            errors.append(f"Chapter '{cid}' has 0 lessons.")
        if is_dual and cid in EXPECTED_LESSONS_PER_CHAPTER and actual_cnt != EXPECTED_LESSONS_PER_CHAPTER[cid]:
            errors.append(
                f"Chapter '{cid}' expected {EXPECTED_LESSONS_PER_CHAPTER[cid]} lessons, found {actual_cnt}."
            )
        if ch.get("lessonCount") != actual_cnt:
            errors.append(f"Chapter '{cid}' lessonCount={ch.get('lessonCount')} != actual {actual_cnt}.")
        actual_pub = published_counts_by_ch.get(cid, 0)
        if ch.get("publishedCount") != actual_pub:
            errors.append(
                f"Chapter '{cid}' publishedCount={ch.get('publishedCount')} != actual {actual_pub}."
            )

    # 3. Validate practices
    practices = data.get("practices")
    seen_practice_ids: set[str] = set()
    practice_counts_by_ch: dict[str, int] = {cid: 0 for cid in chapter_ids}

    if not isinstance(practices, list) or not practices:
        errors.append("'practices' must be a non-empty list.")
    else:
        expected_total_practices = sum(EXPECTED_PRACTICES_PER_CHAPTER.values())
        if is_dual and len(practices) != expected_total_practices:
            errors.append(
                f"Expected {expected_total_practices} practices in {detected_edition}, found {len(practices)}."
            )

        for idx, pr in enumerate(practices):
            if not isinstance(pr, dict):
                errors.append(f"practices[{idx}] must be an object.")
                continue
            pid = str(pr.get("id") or "").strip()
            p_label = f"practices[{idx}] ({pid or '?'})"
            for req in REQUIRED_PRACTICE_FIELDS:
                val = pr.get(req)
                if val in (None, "") or (isinstance(val, list) and not val):
                    errors.append(f"{p_label}: missing or empty '{req}'.")
            if is_dual:
                if not str(pr.get("contentMd") or "").strip():
                    errors.append(f"{p_label}: missing or empty 'contentMd' (check sourceFile TH-*.md).")
                if not str(pr.get("contentHtml") or "").strip():
                    errors.append(f"{p_label}: missing or empty 'contentHtml'.")
                if pr.get("skillGroup") not in VALID_SKILL_GROUPS:
                    errors.append(
                        f"{p_label}: invalid or missing 'skillGroup' ({pr.get('skillGroup')!r}; expected one of {VALID_SKILL_GROUPS})."
                    )
                if pr.get("sandboxType") not in VALID_SANDBOX_TYPES:
                    errors.append(
                        f"{p_label}: invalid or missing 'sandboxType' ({pr.get('sandboxType')!r}; expected one of {VALID_SANDBOX_TYPES})."
                    )

            if pid:
                if pid in seen_practice_ids:
                    errors.append(f"Duplicate practice id '{pid}'.")
                seen_practice_ids.add(pid)

            p_cid = str(pr.get("chapterId") or "").strip()
            if p_cid not in chapter_ids:
                errors.append(f"{p_label}: references unknown chapterId '{p_cid}'.")
            else:
                practice_counts_by_ch[p_cid] = practice_counts_by_ch.get(p_cid, 0) + 1

            p_lid = str(pr.get("lessonId") or "").strip()
            if not p_lid or p_lid not in lesson_chapter_map:
                errors.append(f"{p_label}: references unknown lessonId '{p_lid}'.")
            elif p_cid and lesson_chapter_map[p_lid] != p_cid:
                errors.append(
                    f"{p_label}: lessonId '{p_lid}' belongs to '{lesson_chapter_map[p_lid]}', not '{p_cid}'."
                )

            est = pr.get("estimatedMinutes")
            if not isinstance(est, int) or isinstance(est, bool) or est <= 0:
                errors.append(f"{p_label}: 'estimatedMinutes' must be a positive integer.")

            steps = pr.get("steps")
            if isinstance(steps, list):
                for s_idx, step in enumerate(steps):
                    if not isinstance(step, dict):
                        errors.append(f"{p_label}: steps[{s_idx}] must be an object.")
                        continue
                    for s_req in ("order", "actionType", "instruction"):
                        if step.get(s_req) in (None, ""):
                            errors.append(f"{p_label}: steps[{s_idx}] missing '{s_req}'.")

            _validate_rubric(pr.get("rubric"), p_label, errors)

        for ch in chapters:
            if not isinstance(ch, dict):
                continue
            cid = ch.get("id")
            if not cid:
                continue
            actual_pr = practice_counts_by_ch.get(cid, 0)
            if actual_pr == 0:
                errors.append(f"Chapter '{cid}' has 0 practices.")
            if is_dual and cid in EXPECTED_PRACTICES_PER_CHAPTER and actual_pr != EXPECTED_PRACTICES_PER_CHAPTER[cid]:
                errors.append(
                    f"Chapter '{cid}' expected {EXPECTED_PRACTICES_PER_CHAPTER[cid]} practices, found {actual_pr}."
                )
            if ch.get("practiceCount") != actual_pr:
                errors.append(
                    f"Chapter '{cid}' practiceCount={ch.get('practiceCount')} != actual {actual_pr}."
                )

        # Verify every lesson's non-empty practiceId points to a real practice
        for lesson in lessons:
            if not isinstance(lesson, dict):
                continue
            ref_pid = str(lesson.get("practiceId") or "").strip()
            if ref_pid and ref_pid not in seen_practice_ids:
                errors.append(
                    f"Lesson '{lesson.get('id', '?')}' references unknown practiceId '{ref_pid}'."
                )

    # Track unique question IDs and normalized question texts across ALL quizzes + finalExam
    seen_all_qids: set[str] = set()
    seen_all_qtexts: dict[str, str] = {}

    # 4. Validate chapter quizzes
    quizzes = data.get("quizzes")
    if not isinstance(quizzes, list) or not quizzes:
        errors.append("'quizzes' must be a non-empty list.")
    else:
        seen_quiz_ids: set[str] = set()
        seen_quiz_chapters: set[str] = set()

        for idx, qz in enumerate(quizzes):
            if not isinstance(qz, dict):
                errors.append(f"quizzes[{idx}] must be an object.")
                continue
            qz_id = str(qz.get("id") or "").strip()
            qz_cid = str(qz.get("chapterId") or "").strip()
            qz_label = f"quizzes[{idx}] ({qz_id or '?'})"

            if not qz_id:
                errors.append(f"{qz_label}: missing 'id'.")
            elif qz_id in seen_quiz_ids:
                errors.append(f"Duplicate quiz id '{qz_id}'.")
            else:
                seen_quiz_ids.add(qz_id)

            if qz_cid not in chapter_ids:
                errors.append(f"{qz_label}: unknown chapterId '{qz_cid}'.")
            elif qz_cid in seen_quiz_chapters:
                errors.append(f"{qz_label}: duplicate quiz for chapter '{qz_cid}'.")
            else:
                seen_quiz_chapters.add(qz_cid)

            if not str(qz.get("title") or "").strip():
                errors.append(f"{qz_label}: missing 'title'.")

            boss = qz.get("boss")
            if is_standard:
                if boss is not None:
                    errors.append(f"{qz_label}: standard edition quiz must omit 'boss' or set it to null.")
            else:
                if not isinstance(boss, dict):
                    errors.append(f"{qz_label}: missing 'boss' object.")
                else:
                    for b_field in ("name", "tierLabel", "maxHp", "damagePerCorrect", "oxygenTanks"):
                        if boss.get(b_field) in (None, ""):
                            errors.append(f"{qz_label}: boss missing '{b_field}'.")

            rules = qz.get("rules")
            expected_bank_size = 15
            if not isinstance(rules, dict):
                errors.append(f"{qz_label}: missing 'rules' object.")
            else:
                if rules.get("questionCount") != 10:
                    errors.append(f"{qz_label}: rules.questionCount must be 10.")
                bank_size_val = rules.get("bankSize")
                if not isinstance(bank_size_val, int) or isinstance(bank_size_val, bool) or bank_size_val < 15:
                    errors.append(f"{qz_label}: rules.bankSize must be an integer >= 15 (got {bank_size_val!r}).")
                else:
                    expected_bank_size = bank_size_val
                if rules.get("timeLimitMinutes") != 15:
                    errors.append(f"{qz_label}: rules.timeLimitMinutes must be 15.")
                if rules.get("passScore") != 7:
                    errors.append(f"{qz_label}: rules.passScore must be 7.")
                if rules.get("maxScore") != 10:
                    errors.append(f"{qz_label}: rules.maxScore must be 10.")
                if not str(rules.get("unlocksChapterId") or "").strip():
                    errors.append(f"{qz_label}: rules missing 'unlocksChapterId'.")
                if rules.get("unlimitedRetries") is not True:
                    errors.append(f"{qz_label}: rules.unlimitedRetries must be true.")

            questions = qz.get("questions")
            if not isinstance(questions, list):
                errors.append(f"{qz_label}: 'questions' must be a list.")
                continue
            if len(questions) != expected_bank_size:
                errors.append(
                    f"{qz_label}: expected {expected_bank_size} bank questions (matching rules.bankSize), found {len(questions)}."
                )

            default_exam_count = 0
            for q_idx, q in enumerate(questions):
                if isinstance(q, dict) and q.get("inDefaultExam") is True:
                    default_exam_count += 1
                elif isinstance(q, dict) and not isinstance(q.get("inDefaultExam"), bool):
                    errors.append(f"{qz_label} questions[{q_idx}]: 'inDefaultExam' must be boolean.")
                _validate_question(
                    q,
                    f"{qz_label} questions[{q_idx}]",
                    qz_cid if qz_cid in chapter_ids else None,
                    chapter_ids,
                    lesson_chapter_map,
                    seen_all_qids,
                    seen_all_qtexts,
                    errors,
                )

            if default_exam_count != 10:
                errors.append(
                    f"{qz_label}: expected exactly 10 questions with inDefaultExam=true, found {default_exam_count}."
                )

        missing_quiz_chapters = [cid for cid in EXPECTED_CHAPTER_IDS if cid not in seen_quiz_chapters]
        if missing_quiz_chapters:
            errors.append(f"Missing chapter quizzes for: {', '.join(missing_quiz_chapters)}.")

    # 5. Validate finalExam
    final_exam = data.get("finalExam")
    if not isinstance(final_exam, dict):
        errors.append("'finalExam' must be a JSON object.")
    else:
        if final_exam.get("id") != "quiz-final":
            errors.append(f"finalExam: id must be 'quiz-final' (got '{final_exam.get('id')}').")
        if final_exam.get("type") != "final-exam":
            errors.append(f"finalExam: type must be 'final-exam' (got '{final_exam.get('type')}').")
        if not str(final_exam.get("title") or "").strip():
            errors.append("finalExam: missing 'title'.")

        req_chs = final_exam.get("requiresChapters")
        if not isinstance(req_chs, list) or set(req_chs) != set(EXPECTED_CHAPTER_IDS):
            errors.append("finalExam: 'requiresChapters' must cover ch1..ch5.")

        f_rules = final_exam.get("rules")
        if not isinstance(f_rules, dict):
            errors.append("finalExam: missing 'rules' object.")
        else:
            expected_final_rules = {
                "questionCount": 25,
                "timeLimitMinutes": 40,
                "passScore": 18,
                "maxScore": 25,
                "passPercent": 72,
                "practicalWeightPercent": 40,
                "theoryWeightPercent": 60,
            }
            for rk, rv in expected_final_rules.items():
                if f_rules.get(rk) != rv:
                    errors.append(f"finalExam: rules.{rk} must be {rv} (got {f_rules.get(rk)!r}).")

        t_questions = final_exam.get("theoryQuestions")
        if not isinstance(t_questions, list):
            errors.append("finalExam: 'theoryQuestions' must be a list.")
        else:
            if len(t_questions) != 25:
                errors.append(f"finalExam: expected 25 theoryQuestions, found {len(t_questions)}.")
            final_counts_by_ch: dict[str, int] = {cid: 0 for cid in EXPECTED_CHAPTER_IDS}
            for q_idx, q in enumerate(t_questions):
                _validate_question(
                    q,
                    f"finalExam.theoryQuestions[{q_idx}]",
                    None,
                    chapter_ids,
                    lesson_chapter_map,
                    seen_all_qids,
                    seen_all_qtexts,
                    errors,
                )
                if isinstance(q, dict):
                    q_cid = str(q.get("chapterId") or "").strip()
                    if q_cid in final_counts_by_ch:
                        final_counts_by_ch[q_cid] += 1
            for cid in EXPECTED_CHAPTER_IDS:
                if final_counts_by_ch[cid] != 5:
                    errors.append(
                        f"finalExam: expected 5 questions for '{cid}', found {final_counts_by_ch[cid]}."
                    )

        capstone = final_exam.get("practicalCapstone")
        if not isinstance(capstone, dict):
            errors.append("finalExam: missing 'practicalCapstone' object.")
        else:
            if not str(capstone.get("title") or "").strip():
                errors.append("finalExam.practicalCapstone: missing 'title'.")
            tasks = capstone.get("tasks")
            if not isinstance(tasks, list) or len(tasks) != 3:
                errors.append("finalExam.practicalCapstone: 'tasks' must be a list of 3 tasks.")
            has_deliverables = (
                (isinstance(capstone.get("deliverables"), list) and len(capstone["deliverables"]) > 0)
                or bool(str(capstone.get("deliverable") or "").strip())
            )
            if not has_deliverables:
                errors.append("finalExam.practicalCapstone: missing 'deliverables'.")
            _validate_rubric(capstone.get("rubric"), "finalExam.practicalCapstone", errors)

    # 6. Validate DEEP-CS v2.0 metadata (root, 5 chapters, 31 lessons, 4 exemptionChecks)
    if is_dual or "deepCs" in data:
        _validate_deepcs(
            data,
            detected_edition,
            chapter_ids,
            lesson_chapter_map,
            seen_all_qids,
            seen_all_qtexts,
            errors,
        )

    return errors


def collect_markdown_files(inputs: list[str], default_dir: Path = DEFAULT_LESSONS_DIR) -> list[Path]:
    """Resolve input .md files, or scan default_dir when none given."""
    files: list[Path] = []
    if not inputs:
        if not default_dir.exists():
            return []
        for path in sorted(default_dir.rglob("*.md")):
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


def build_edition(
    edition: str,
    *,
    db_override: Path | None = None,
    sync_root: bool = False,
    dry_run: bool = False,
) -> int:
    """Build a complete edition database from its lessons, practices, and quizzes directories."""
    paths = get_edition_paths(edition)
    md_files = collect_markdown_files([], default_dir=paths["lessons"])
    records = [build_lesson_record(src_path) for src_path in md_files]

    if dry_run:
        preview = [
            {
                "edition": edition,
                "id": r["id"],
                "chapterId": r["chapterId"],
                "order": r["order"],
                "title": r["title"],
                "practiceId": r["practiceId"],
                "sourceFile": r["sourceFile"],
            }
            for r in records
        ]
        print(json.dumps(preview, ensure_ascii=False, indent=2))
        return 0

    data = create_fresh_edition_db(edition)
    inserted, updated = upsert_lessons(data, records)
    practices_cnt, quizzes_cnt, has_final = sync_practices_and_quizzes(
        data,
        practices_dir=paths["practices"],
        quizzes_dir=paths["quizzes"],
        edition_root=paths["root"],
    )
    dc_ch, dc_ls, dc_ex = apply_deepcs_metadata(data, edition=edition)

    out_path = db_override or paths["db"]
    out_path.parent.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    out_path.write_text(serialized, encoding="utf-8")

    # Emit companion JS bundle so opening pages directly via file:// loads full curriculum without CORS errors
    bundle_key = "ocean" if edition == "ocean-themed" else "standard"
    bundle_path = out_path.with_suffix(".js")
    bundle_json = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    bundle_path.write_text(
        "window.__THP_CURRICULUM_BUNDLES = window.__THP_CURRICULUM_BUNDLES || {};\n"
        f'window.__THP_CURRICULUM_BUNDLES["{bundle_key}"] = {bundle_json};\n',
        encoding="utf-8",
    )

    print(
        f"[{edition}] Built {out_path} (+ {bundle_path.name}): {len(data['lessons'])} lessons (+{inserted}/~{updated}), "
        f"{practices_cnt} practices, {quizzes_cnt} chapter quizzes, "
        f"finalExam={'yes' if has_final else 'no'}, "
        f"deepCs=({dc_ch}ch/{dc_ls}ls/{dc_ex}ex) across {len(data['chapters'])} chapters."
    )

    if sync_root and out_path.resolve() != DEFAULT_DB_PATH.resolve():
        DEFAULT_DB_PATH.write_text(serialized, encoding="utf-8")
        print(f"[{edition}] Synced root database -> {DEFAULT_DB_PATH}")

    return 0


def _print_validation_ok(db_path: Path, edition_label: str) -> None:
    data = json.loads(db_path.read_text(encoding="utf-8-sig"))
    practices_cnt = len(data.get("practices", []))
    quizzes_list = data.get("quizzes", [])
    bank_cnt = sum(len(q.get("questions", [])) for q in quizzes_list if isinstance(q, dict))
    final_q_cnt = len((data.get("finalExam") or {}).get("theoryQuestions", []))
    dc = data.get("deepCs") or {}
    dc_ch = sum(1 for c in data.get("chapters", []) if isinstance(c, dict) and isinstance(c.get("deepCs"), dict))
    dc_ls = sum(1 for l in data.get("lessons", []) if isinstance(l, dict) and isinstance(l.get("deepCs"), dict))
    dc_ex = len(dc.get("exemptionChecks") or {})
    dc_st = len(((dc.get("stationDag") or {}).get("stations")) or [])
    print(
        f"OK [{edition_label}]: {len(data['chapters'])} chapters, {len(data['lessons'])} lessons, "
        f"{practices_cnt} practices, {len(quizzes_list)} chapter quizzes ({bank_cnt} bank questions), "
        f"1 final exam ({final_q_cnt} theory questions + capstone), "
        f"DEEP-CS v2.0 ({dc.get('mode', '?')}: {dc_ch} ch, {dc_st} stations, {dc_ls} lessons, {dc_ex} exemption checks) in {db_path}"
    )


def main(argv: list[str] | None = None) -> int:
    _configure_stdio_utf8()

    parser = argparse.ArgumentParser(description="Import Markdown (.md) lessons into TinHocPortal db.json.")
    parser.add_argument("inputs", nargs="*", help="Markdown files or directories (defaults to edition lessons/)")
    parser.add_argument(
        "--edition",
        choices=["legacy", "ocean-themed", "standard", "all"],
        default=None,
        help="Curriculum edition to build or validate (legacy, ocean-themed, standard, or all)",
    )
    parser.add_argument(
        "--sync-root",
        action="store_true",
        help="Also write the built edition DB to root db.json (useful with --edition ocean-themed or standard)",
    )
    parser.add_argument("--db", default=None, help="Override output/validation path to db.json")
    parser.add_argument("--chapter", help="Override chapterId (e.g. ch1..ch5)")
    parser.add_argument("--order", type=int, help="Override lesson order integer")
    parser.add_argument("--status", choices=["published", "draft"], help="Override lesson status")
    parser.add_argument("--copy", action="store_true", help="Copy external .md files into lessons dir")
    parser.add_argument("--dry-run", action="store_true", help="Print parsed summary without writing db.json")
    parser.add_argument("--validate", action="store_true", help="Validate db schema (and Theme Purity Lint) and exit")
    args = parser.parse_args(argv)

    # Validation mode
    if args.validate:
        if args.edition == "all":
            all_errors: list[str] = []
            targets = [
                ("ocean-themed", get_edition_paths("ocean-themed")["db"]),
                ("standard", get_edition_paths("standard")["db"]),
                ("ocean-themed", DEFAULT_DB_PATH),
            ]
            for ed_name, target_db in targets:
                errs = validate_db(target_db, edition=ed_name)
                if errs:
                    for e in errs:
                        all_errors.append(f"[{ed_name} | {target_db.name}] {e}")
                else:
                    label = f"{ed_name} (root)" if target_db == DEFAULT_DB_PATH else ed_name
                    _print_validation_ok(target_db, label)

            purity_errs = lint_standard_theme_purity(STANDARD_ROOT)
            if purity_errs:
                all_errors.extend(purity_errs)
            else:
                print(f"OK [Theme Purity Lint]: 0 banned ocean/gamification terms in {STANDARD_ROOT}")

            for icon_label, icon_root in (
                ("ocean-themed", OCEAN_ROOT),
                ("standard", STANDARD_ROOT),
                ("deep-cs-metadata", DEEP_CS_META_PATH),
            ):
                icon_errs = lint_zero_icons(icon_root)
                if icon_errs:
                    all_errors.extend(icon_errs)
                else:
                    print(f"OK [Zero-Icons Lint | {icon_label}]: 0 icons/emojis in {icon_root}")

            if all_errors:
                for e in all_errors:
                    print(f"ERROR: {e}", file=sys.stderr)
                return 1
            return 0

        if args.edition in ("ocean-themed", "standard", "legacy"):
            target_db = Path(args.db) if args.db else get_edition_paths(args.edition)["db"]
            errs = validate_db(target_db, edition=args.edition)
            if args.edition == "standard":
                purity_errs = lint_standard_theme_purity(STANDARD_ROOT)
                errs.extend(purity_errs)
                if not purity_errs:
                    print(f"OK [Theme Purity Lint]: 0 banned ocean/gamification terms in {STANDARD_ROOT}")
            if args.edition in ("ocean-themed", "standard"):
                ed_root = get_edition_paths(args.edition)["root"]
                icon_errs = lint_zero_icons(ed_root) + lint_zero_icons(DEEP_CS_META_PATH)
                errs.extend(icon_errs)
                if not icon_errs:
                    print(f"OK [Zero-Icons Lint | {args.edition}]: 0 icons/emojis in {ed_root}")
            if errs:
                for e in errs:
                    print(f"ERROR: {e}", file=sys.stderr)
                return 1
            _print_validation_ok(target_db, args.edition)
            return 0

        # Backward-compatible --validate without --edition
        target_db = Path(args.db) if args.db else DEFAULT_DB_PATH
        errs = validate_db(target_db, edition=None)
        if target_db.exists():
            errs.extend(lint_zero_icons(target_db))
        if errs:
            for e in errs:
                print(f"ERROR: {e}", file=sys.stderr)
            return 1
        _print_validation_ok(target_db, "auto")
        return 0

    # Dual-edition build mode
    if args.edition == "all":
        build_edition("ocean-themed", sync_root=True, dry_run=args.dry_run)
        build_edition("standard", sync_root=False, dry_run=args.dry_run)
        return 0

    if args.edition in ("ocean-themed", "standard") and not args.inputs:
        db_override = Path(args.db) if args.db else None
        return build_edition(
            args.edition,
            db_override=db_override,
            sync_root=args.sync_root,
            dry_run=args.dry_run,
        )

    # Legacy or explicit input-file import mode (100% backward compatible)
    active_edition = args.edition or "legacy"
    paths = get_edition_paths(active_edition)
    db_path = Path(args.db) if args.db else paths["db"]
    lessons_dir = paths["lessons"]

    md_files = collect_markdown_files(args.inputs, default_dir=lessons_dir)
    if not md_files and args.inputs:
        print("No Markdown lesson files found to import.")
        return 0

    records: list[dict[str, Any]] = []
    for src_path in md_files:
        target_path = src_path
        if args.copy and not args.dry_run:
            lessons_dir.mkdir(parents=True, exist_ok=True)
            dest = lessons_dir / src_path.name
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

    data = load_db(db_path, edition=active_edition)
    inserted, updated = upsert_lessons(data, records)
    practices_cnt = len(data.get("practices", [])) if isinstance(data.get("practices"), list) else 0
    quizzes_cnt = len(data.get("quizzes", [])) if isinstance(data.get("quizzes"), list) else 0
    has_final = isinstance(data.get("finalExam"), dict)

    if not args.inputs:
        practices_cnt, quizzes_cnt, has_final = sync_practices_and_quizzes(
            data,
            practices_dir=paths["practices"],
            quizzes_dir=paths["quizzes"],
            edition_root=paths["root"],
        )
    else:
        recalculate_chapter_counts(data)

    apply_deepcs_metadata(data, edition=active_edition)

    db_path.parent.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    db_path.write_text(serialized, encoding="utf-8")

    print(
        f"Updated {db_path}: +{inserted} inserted, ~{updated} updated "
        f"(total {len(data['lessons'])} lessons, {practices_cnt} practices, "
        f"{quizzes_cnt} chapter quizzes, finalExam={'yes' if has_final else 'no'} "
        f"across {len(data['chapters'])} chapters)."
    )

    if args.sync_root and db_path.resolve() != DEFAULT_DB_PATH.resolve():
        DEFAULT_DB_PATH.write_text(serialized, encoding="utf-8")
        print(f"Synced root database -> {DEFAULT_DB_PATH}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
