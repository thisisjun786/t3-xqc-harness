#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

SKILLS=(
  "swarm"
  "cook"
  "review"
  "spec"
)

LEGACY_SKILLS=(
  "t3-swarm-playbook"
  "t3-neon-swarm"
  "cook-mode"
  "good-cop-bad-cop"
  "translator"
  "swarm-everything-ultra-mode"
)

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
Installs the 4 concise t3-xqc-harness skills (${SKILLS[*]}) across local agent runtimes.
EOF
      exit 0
      ;;
    *)
      echo "Unknown option: $arg" >&2
      exit 1
      ;;
  esac
done

if $UNINSTALL; then
  for dir in "${TARGET_DIRS[@]}"; do
    for skill in "${SKILLS[@]}" "${LEGACY_SKILLS[@]}"; do
      dest="$dir/$skill"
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

for skill in "${SKILLS[@]}"; do
  src="$SCRIPT_DIR/skills/$skill"
  if [[ ! -d "$src" ]]; then
    echo "Missing skill source: $src" >&2
    exit 1
  fi
done

for dir in "${TARGET_DIRS[@]}"; do
  if $DRY_RUN; then
    echo "[dry-run] mkdir -p $dir"
  else
    mkdir -p "$dir"
  fi
  for old in "${LEGACY_SKILLS[@]}"; do
    old_dest="$dir/$old"
    if [[ -e "$old_dest" || -L "$old_dest" ]]; then
      if $DRY_RUN; then
        echo "[dry-run] rm -rf $old_dest"
      else
        rm -rf "$old_dest"
        echo "Cleaned legacy $old_dest"
      fi
    fi
  done
  for skill in "${SKILLS[@]}"; do
    src="$SCRIPT_DIR/skills/$skill"
    dest="$dir/$skill"
    if $DRY_RUN; then
      echo "[dry-run] cp -R $src -> $dest"
    else
      rm -rf "$dest"
      cp -R "$src" "$dest"
      echo "Installed $skill -> $dest"
    fi
  done
done

echo "Done. Installed ${#SKILLS[@]} skills across ${#TARGET_DIRS[@]} runtimes."
