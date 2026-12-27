#!/usr/bin/env python3
"""Offline validator for t3-xqc-harness following Agent Skills progressive-disclosure best practices."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
EXPECTED_SKILLS = ["swarm", "cook", "review", "spec"]
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
MAX_SKILL_LINES = 40
MAX_DESC_CHARS = 1024

errors: list[str] = []

skills_dir = ROOT / "skills"
found = sorted(p.name for p in skills_dir.iterdir() if p.is_dir())
if sorted(EXPECTED_SKILLS) != found:
    errors.append(f"Expected skills {sorted(EXPECTED_SKILLS)}, found {found}")

for skill in EXPECTED_SKILLS:
    path = skills_dir / skill / "SKILL.md"
    if not path.exists():
        errors.append(f"Missing {path}")
        continue
    text = path.read_text(encoding="utf-8")
    lines = text.strip().splitlines()
    if len(lines) > MAX_SKILL_LINES:
        errors.append(f"{path.relative_to(ROOT)} has {len(lines)} lines (> {MAX_SKILL_LINES})")

    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        errors.append(f"Missing YAML frontmatter in {path}")
        continue
    fm = m.group(1)
    if f"name: {skill}" not in fm or not NAME_RE.match(skill):
        errors.append(f"Invalid or mismatched frontmatter name in {path}")
    desc_match = re.search(r"description:\s*(?:>-\n)?(.*)", fm, re.S)
    if not desc_match:
        errors.append(f"Missing description in {path}")
    else:
        desc = " ".join(desc_match.group(1).split())
        if len(desc) > MAX_DESC_CHARS:
            errors.append(f"Description too long ({len(desc)} chars) in {path}")
        if "use when" not in desc.lower():
            errors.append(f"Description missing 'Use when' trigger clause in {path}")

    refs = list((skills_dir / skill / "references").glob("*.md"))
    if not refs:
        errors.append(f"Missing Level-3 references/*.md for {skill}")
    elif "./references/" not in text and "references/" not in text:
        errors.append(f"{path.relative_to(ROOT)} does not link to its references/")

for md in ROOT.rglob("*.md"):
    text = md.read_text(encoding="utf-8")
    for link in re.findall(r"\[[^\]]+\]\(([^)#]+)\)", text):
        if link.startswith(("http://", "https://", "mailto:")):
            continue
        target = (md.parent / link).resolve()
        if not target.exists():
            errors.append(f"Broken relative link '{link}' in {md.relative_to(ROOT)}")

for required in ["LICENSE", "README.md", "install.sh", "rules/AGENTS.md"]:
    if not (ROOT / required).exists():
        errors.append(f"Missing required file: {required}")

if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)

print(f"OK: validated {len(EXPECTED_SKILLS)} progressive-disclosure skills (<= {MAX_SKILL_LINES} lines each) and repo links.")
