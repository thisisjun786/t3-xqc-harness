#!/usr/bin/env python3
"""Offline validator for t3-xqc-harness skills, links, and manifests."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
EXPECTED_SKILLS = [
    "t3-swarm-playbook",
    "cook-mode",
    "good-cop-bad-cop",
    "translator",
]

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
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        errors.append(f"Missing YAML frontmatter in {path}")
        continue
    fm = m.group(1)
    if f"name: {skill}" not in fm:
        errors.append(f"Frontmatter name mismatch in {path}")
    if "description:" not in fm:
        errors.append(f"Missing description in {path}")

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

print(f"OK: validated {len(EXPECTED_SKILLS)} skills, links, and repository files.")
