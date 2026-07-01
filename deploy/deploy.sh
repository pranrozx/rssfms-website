#!/usr/bin/env bash
# Runs on the Hostinger VPS. Triggered by .github/workflows/deploy.yml on every push to main.
# One-time setup steps (clone repo, install nginx/systemd units) are documented in deploy/README.md
# and are NOT part of this script — this script only handles repeat deploys.
set -euo pipefail

REPO_DIR="/var/www/rssfms"
cd "$REPO_DIR"

git fetch origin main
git reset --hard origin/main

npm install

npm run build --prefix apps/web

sudo systemctl restart pocketbase
sudo systemctl reload nginx

echo "Deploy complete: $(git rev-parse --short HEAD)"
