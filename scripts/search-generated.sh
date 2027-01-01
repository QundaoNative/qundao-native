#!/usr/bin/env bash
# Run after the production build and search checks.
set -euo pipefail

mode=${1:-check}
if [[ "$mode" != check && "$mode" != patch ]]; then
  echo 'Usage: search-generated.sh [check|patch OUTPUT]' >&2
  exit 2
fi

if [[ -n $(git ls-files --others --exclude-standard) ]]; then
  echo 'The build produced unexpected untracked files.' >&2
  git ls-files --others --exclude-standard >&2
  exit 1
fi

changed=()
while IFS= read -r -d '' file; do
  case "$file" in
    manifesto/index.html|field-notes/index.html|journal/index.html|connect/index.html|public/sitemap.xml)
      changed+=("$file")
      ;;
    *)
      echo "Unexpected generated change: $file" >&2
      exit 1
      ;;
  esac
done < <(git diff --no-renames --name-only -z HEAD)

if [[ ${#changed[@]} == 0 ]]; then
  echo 'Generated search artifacts match the checkout.'
  exit 0
fi

git diff --check HEAD
printf 'Generated artifact drift: %s\n' "${changed[@]}"
if [[ "$mode" == check ]]; then
  echo 'Run npm run generate:pages and commit the regenerated files.' >&2
  exit 1
fi

output=${2:?Patch mode requires an output path}
if [[ -e "$output" || -L "$output" ]]; then
  echo 'Patch output already exists. Use a fresh output path.' >&2
  exit 1
fi

git diff --binary --full-index HEAD -- "${changed[@]}" > "$output"
printf 'Review patch for %s written to %s\n' "$(git rev-parse HEAD)" "$output"
