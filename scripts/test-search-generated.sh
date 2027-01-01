#!/usr/bin/env bash
set -euo pipefail
script="$(cd "$(dirname "$0")" && pwd)/search-generated.sh"
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
mkdir "$work/checkout"
cd "$work/checkout"
git init -q
mkdir manifesto
printf 'old\n' > manifesto/index.html
printf 'policy\n' > robots.txt
git add .
git -c user.name='Test' -c user.email='test@example.invalid' commit -qm fixture
base=$(git rev-parse HEAD)

patch="$work/generated.patch"
bash "$script" patch "$patch"
test ! -e "$patch"

printf 'unexpected\n' > robots.txt
if bash "$script" patch "$patch"; then exit 1; fi
test ! -e "$patch"
git restore robots.txt

printf 'regenerated\n' > manifesto/index.html
if bash "$script" check; then exit 1; fi
bash "$script" patch "$patch"
test -s "$patch"
git restore manifesto/index.html
git apply --check "$patch"
git apply "$patch"
test "$(cat manifesto/index.html)" = regenerated
test "$(git rev-parse HEAD)" = "$base"
test -z "$(git remote)"
printf 'Generated patch verified without repository writes.\n'
