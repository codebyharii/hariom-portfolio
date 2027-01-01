#!/bin/sh
# Deploys a clean copy (no .git, env files, keys or node_modules) to Vercel production.
set -eu
src=$(cd "$(dirname "$0")" && pwd)
dir=$(mktemp -d)/hari-om-singh-portfolio
mkdir "$dir"
rsync -a --exclude .git --exclude node_modules --exclude dist --exclude '.env*' --exclude '*.pem' --exclude '*.key' --exclude .vercel "$src/" "$dir/"
cd "$dir"
vercel link --yes --project hari-om-singh-portfolio
vercel deploy --prod --yes
