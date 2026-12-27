#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

TARGET_DIRS=(
  "$HOME/.gemini/config/skills"
  "$HOME/.claude/skills"
  "$HOME/.codex/skills"
  "$HOME/.agents/skills"
)

if [[ -d "$HOME/.cursor/skills" ]]; then
  TARGET_DIRS+=("$HOME/.cursor/skills")
fi

DRY_RUN=false
UNINSTALL=false

for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=true ;;
    --uninstall) UNINSTALL=true ;;
    -h|--help)
      cat <<EOF
Usage: $(basename "$0") [--dry-run | --uninstall]
Installs all skills under skills/doors/ and skills/internal/ across local agent runtimes.
EOF
      exit 0
      ;;
    *)
      echo "Unknown option: $arg" >&2
      exit 1
      ;;
  esac
done

SKILL_PATHS=()
for group in doors internal; do
  group_dir="$SCRIPT_DIR/skills/$group"
  [[ -d "$group_dir" ]] || continue
  for skill_dir in "$group_dir"/*; do
    [[ -f "$skill_dir/SKILL.md" ]] || continue
    SKILL_PATHS+=("$skill_dir")
  done
done

if [[ ${#SKILL_PATHS[@]} -eq 0 ]]; then
  echo "No skills found under $SCRIPT_DIR/skills" >&2
  exit 1
fi

if $UNINSTALL; then
  for dir in "${TARGET_DIRS[@]}"; do
    for src in "${SKILL_PATHS[@]}"; do
      name="$(basename "$src")"
      dest="$dir/$name"
      if [[ -e "$dest" || -L "$dest" ]]; then
        if $DRY_RUN; then
          echo "[dry-run] rm -rf $dest"
        else
          rm -rf "$dest"
          echo "Removed $dest"
        fi
      fi
    done
  done
  exit 0
fi

for dir in "${TARGET_DIRS[@]}"; do
  if $DRY_RUN; then
    echo "[dry-run] mkdir -p $dir"
  else
    mkdir -p "$dir"
  fi
  for src in "${SKILL_PATHS[@]}"; do
    name="$(basename "$src")"
    dest="$dir/$name"
    if $DRY_RUN; then
      echo "[dry-run] cp -R $src -> $dest"
    else
      rm -rf "$dest"
      cp -R "$src" "$dest"
      echo "Installed $name -> $dest"
    fi
  done
done

echo "Done. Installed ${#SKILL_PATHS[@]} skills across ${#TARGET_DIRS[@]} runtimes."
