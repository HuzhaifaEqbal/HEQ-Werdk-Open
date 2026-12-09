#!/usr/bin/env python3
"""
Validation script for English translation files (*.en.json) in HEQ-Werdk-Open.

Checks every X.en.json paired with an X.json in the repository:
  1. Valid UTF-8 (without BOM) and valid JSON syntax.
  2. Exact same keys in the exact same order at every level
     (allowing `matn_translation` right after `matn` in ALnawoi/).
  3. Same array lengths and same value types at every level.
  4. All non-translatable values from Section 4.1 (ids, numbers, booleans,
     type, question_type, URLs, file paths) are identical to the Arabic file.
  5. Every Arabic Quran quote or hadith matn that must stay is byte-identical.
  6. Reports (without failing) any Arabic letters remaining in translated
     English values, as well as any unresolved [[quran-meaning:?]] markers.
"""

from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

# Ensure UTF-8 output on Windows consoles (cp1252 / cp1256)
if sys.stdout.encoding != "utf-8":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

ARABIC_RE = re.compile(r"[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+")
ORNATE_QURAN_RE = re.compile(r"﴿([^﴾]+)﴾")
QAWLUHU_PAREN_RE = re.compile(r"(?:قوله تعالى|قال تعالى)\s*:?\s*\(([^)]+)\)")
UNRESOLVED_MARKER_RE = re.compile(r"\[\[(?:quran-meaning|hadith-translation):\?\]\]")

EXACT_MATCH_KEYS = {
    "id",
    "hadithId",
    "nodeId",
    "activityId",
    "narratorId",
    "type",
    "question_type",
    "image_url",
    "audio_url",
    "audio_example",
    "link",
    "url",
    "file",
    "path",
    "icon",
    "matn",
    "timestamp",
    "period",
    "modernCountry",
}

SKIP_DIRS = {
    ".git",
    "node_modules",
    "__pycache__",
    "audio",
    "images",
    "icons",
    "fonts",
    "logo",
    "map_decorations",
    "wallper",
    "quran",
}


def is_id_or_path_key(key: str) -> bool:
    if key in EXACT_MATCH_KEYS:
        return True
    if key.endswith("Id") or key.endswith("_id"):
        return True
    if key.endswith("_url") or key.endswith("Url") or key.endswith("_path"):
        return True
    return False


def is_url(val: str) -> bool:
    return val.startswith("http://") or val.startswith("https://")


def check_no_bom(path: Path) -> bool:
    raw = path.read_bytes()
    return not raw.startswith(b"\xef\xbb\xbf")


def extract_quran_quotes(ar_str: str) -> list[str]:
    quotes = []
    for m in ORNATE_QURAN_RE.finditer(ar_str):
        quotes.append(m.group(0))
    for m in QAWLUHU_PAREN_RE.finditer(ar_str):
        quotes.append(f"({m.group(1)})")
    return quotes


def compare_nodes(
    ar,
    en,
    path: str,
    rel_file: str,
    errors: list[str],
    arabic_reports: list[tuple[str, str, list[str]]],
    unresolved_markers: list[tuple[str, str, str]],
):
    in_alnawoi = rel_file.replace("\\", "/").startswith("ALnawoi/")
    in_quran_oasis = rel_file.replace("\\", "/").startswith("quran_oasis/juz_")

    # Type check (note: in Python bool is a subclass of int)
    if type(ar) is not type(en):
        errors.append(
            f"{rel_file} {path}: type mismatch (ar={type(ar).__name__}, en={type(en).__name__})"
        )
        return

    if isinstance(ar, dict):
        ar_keys = list(ar.keys())
        en_keys = list(en.keys())

        expected_en_keys = list(ar_keys)
        if in_alnawoi and "matn" in ar_keys and "matn_translation" in en_keys:
            idx = expected_en_keys.index("matn")
            expected_en_keys.insert(idx + 1, "matn_translation")

        if en_keys != expected_en_keys:
            errors.append(
                f"{rel_file} {path}: key mismatch or order changed "
                f"(expected={expected_en_keys}, got={en_keys})"
            )
            return

        for k in ar_keys:
            child_path = f"{path}.{k}" if path else k
            compare_nodes(
                ar[k],
                en[k],
                child_path,
                rel_file,
                errors,
                arabic_reports,
                unresolved_markers,
            )

        if in_alnawoi and "matn_translation" in en and "matn_translation" not in ar:
            mt = en["matn_translation"]
            if not isinstance(mt, str) or not mt.startswith("[[hadith-translation:"):
                errors.append(
                    f"{rel_file} {path}.matn_translation: expected [[hadith-translation:...]] placeholder"
                )
        return

    if isinstance(ar, list):
        if len(ar) != len(en):
            errors.append(
                f"{rel_file} {path}: array length mismatch (ar={len(ar)}, en={len(en)})"
            )
            return
        for i, (a_item, e_item) in enumerate(zip(ar, en)):
            compare_nodes(
                a_item,
                e_item,
                f"{path}[{i}]",
                rel_file,
                errors,
                arabic_reports,
                unresolved_markers,
            )
        return

    # Primitives: numbers, booleans, None
    if isinstance(ar, (int, float, bool)) or ar is None:
        if ar != en:
            errors.append(f"{rel_file} {path}: non-string value changed (ar={ar!r}, en={en!r})")
        return

    # Strings
    if isinstance(ar, str):
        key_name = path.split(".")[-1].split("[")[0] if path else ""

        # quran_oasis: only `title` is translated; everything else stays byte-identical
        if in_quran_oasis and key_name != "title":
            if ar != en:
                errors.append(
                    f"{rel_file} {path}: quran_oasis non-title value modified"
                )
            return

        # 4.1 non-translatable fields & matn
        if is_id_or_path_key(key_name) or is_url(ar):
            if ar != en:
                errors.append(
                    f"{rel_file} {path}: protected value modified (ar={ar!r}, en={en!r})"
                )
            return

        # Check 5: byte-identical Quran quotes inside text
        quotes = extract_quran_quotes(ar)
        for q in quotes:
            if q not in en:
                errors.append(
                    f"{rel_file} {path}: quoted Quran text missing or altered: {q}"
                )

        # Check for unresolved placeholders
        for m in UNRESOLVED_MARKER_RE.finditer(en):
            unresolved_markers.append((rel_file, path, m.group(0)))

        # Check 6: report remaining Arabic runs (informational, non-failing)
        ar_runs = ARABIC_RE.findall(en)
        if ar_runs:
            arabic_reports.append((rel_file, path, ar_runs))


def find_en_pairs(root: Path) -> list[tuple[Path, Path]]:
    pairs = []
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in sorted(dirnames) if d not in SKIP_DIRS]
        for fname in sorted(filenames):
            if fname.endswith(".en.json"):
                en_path = Path(dirpath) / fname
                ar_name = fname[:-8] + ".json"
                ar_path = Path(dirpath) / ar_name
                pairs.append((ar_path, en_path))
    return pairs


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    pairs = find_en_pairs(root)

    if not pairs:
        print("[INFO] No *.en.json files found.")
        return 0

    print(f"[INFO] Found {len(pairs)} English JSON file(s) to check.")
    errors: list[str] = []
    arabic_reports: list[tuple[str, str, list[str]]] = []
    unresolved_markers: list[tuple[str, str, str]] = []

    for ar_path, en_path in pairs:
        rel_en = str(en_path.relative_to(root)).replace("\\", "/")

        if not ar_path.exists():
            errors.append(f"{rel_en}: missing paired Arabic file {ar_path.name}")
            continue

        if not check_no_bom(en_path):
            errors.append(f"{rel_en}: file contains a UTF-8 BOM (must be UTF-8 without BOM)")

        try:
            ar_data = json.loads(ar_path.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"{rel_en}: failed to parse paired Arabic JSON: {exc}")
            continue

        try:
            en_data = json.loads(en_path.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"{rel_en}: invalid JSON: {exc}")
            continue

        compare_nodes(
            ar_data,
            en_data,
            "$",
            rel_en,
            errors,
            arabic_reports,
            unresolved_markers,
        )

    print("\n=== Check 6: Remaining Arabic Text Report (informational) ===")
    if not arabic_reports:
        print("None.")
    else:
        for rel_file, node_path, runs in arabic_reports:
            sample = ", ".join(runs)
            print(f"  [AR] {rel_file} {node_path}: {sample}")

    if unresolved_markers:
        print("\n=== Unresolved Translation Markers ===")
        for rel_file, node_path, marker in unresolved_markers:
            print(f"  [?] {rel_file} {node_path}: {marker}")

    print("\n=== Summary ===")
    print(f"Files checked: {len(pairs)}")
    print(f"Errors: {len(errors)}")
    print(f"Fields with kept Arabic text (informational): {len(arabic_reports)}")
    print(f"Unresolved markers: {len(unresolved_markers)}")

    if errors:
        print("\n=== Errors ===")
        for err in errors:
            print(f"  [ERROR] {err}")
        return 1

    print("[SUCCESS] All structural, type, protected-value, and Quran/matn checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
