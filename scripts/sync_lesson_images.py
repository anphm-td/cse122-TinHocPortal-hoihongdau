#!/usr/bin/env python3
"""Scan assets/lessons/ for rendered images (.jpg/.jpeg/.webp/.png) and update assets/lessons/manifest.json."""
import json
from pathlib import Path

LESSONS_ASSETS = Path(__file__).resolve().parent.parent / "assets" / "lessons"
EXTS = {".jpg", ".jpeg", ".webp", ".png"}


def sync_manifest() -> list[str]:
    LESSONS_ASSETS.mkdir(parents=True, exist_ok=True)
    files = sorted(
        p.name for p in LESSONS_ASSETS.iterdir()
        if p.is_file() and p.suffix.lower() in EXTS
    )
    out = LESSONS_ASSETS / "manifest.json"
    out.write_text(json.dumps({"files": files}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Synced {len(files)} lesson image(s) -> {out}")
    return files


if __name__ == "__main__":
    sync_manifest()
