#!/usr/bin/env bash
# Run after the production build and search checks.
set -euo pipefail

mode=${1:-check}
if [[ "$mode" != check && "$mode" != repair ]]; then
  echo 'Usage: search-generated.sh [check|repair]' >&2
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

: "${GITHUB_REPOSITORY:?}" "${GITHUB_REF_NAME:?}" "${GITHUB_SHA:?}" "${GH_TOKEN:?}"
base=$(gh api "repos/$GITHUB_REPOSITORY" --jq .default_branch)
base_sha=$(gh api "repos/$GITHUB_REPOSITORY/commits/$base" --jq .sha)
if [[ "$GITHUB_REF_NAME" != "$base" || "$(git rev-parse HEAD)" != "$base_sha" || "$GITHUB_SHA" != "$base_sha" ]]; then
  echo 'Default branch moved or this run is from another ref. A fresh default-branch run will check drift.'
  exit 0
fi

branch="automation/search-artifacts-$base_sha"
owner=${GITHUB_REPOSITORY%%/*}
existing_pr=$(gh pr list --repo "$GITHUB_REPOSITORY" --head "$branch" --state all --json url,isCrossRepository,headRepositoryOwner \
  --jq ".[] | select(.isCrossRepository == false and .headRepositoryOwner.login == \"$owner\") | .url")
if [[ -n "$existing_pr" ]]; then
  echo "A repair pull request already exists: $existing_pr"
  exit 0
fi

git add -- "${changed[@]}"
expected_tree=$(git write-tree)
gh auth setup-git --hostname github.com
remote_ref="refs/heads/$branch"
if git ls-remote --exit-code origin "$remote_ref" >/dev/null; then
  git fetch --no-tags origin "$remote_ref"
  if [[ "$(git rev-parse FETCH_HEAD^{tree})" != "$expected_tree" || "$(git rev-list --parents -n 1 FETCH_HEAD | cut -d ' ' -f2-)" != "$base_sha" ]]; then
    echo 'The repair branch has unexpected changes. Maintainer review is required.' >&2
    exit 1
  fi
else
  lookup_status=$?
  if [[ "$lookup_status" != 2 ]]; then
    exit "$lookup_status"
  fi
  git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
    commit -m 'Regenerate search artifacts'
  git push --force-with-lease="$remote_ref:" origin "HEAD:$remote_ref"
fi

gh pr create --repo "$GITHUB_REPOSITORY" --head "$branch" --base "$base" \
  --title 'Regenerate search artifacts' \
  --body 'Regenerates the checked-in static HTML and sitemap from the current default branch. The production build, brand checks and search checks passed before this pull request was opened.'
