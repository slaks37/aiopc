#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077
if [ ! -f .env.local ]; then cp .env.example .env.local; fi
if ! grep -qx 'LOCAL_DB=1' .env.local; then echo 'Khusus mode lokal.'; exit 1; fi
export LOCAL_DB=1
if [ ! -d node_modules ]; then npm ci; fi
npm run db
if [ ! -s .local/access ]; then
  openssl rand -hex 24 > .local/access
  NEW_ADMIN_PASSWORD="$(cat .local/access)" npm run admin editor@localhost.test super
fi
if [ ! -s .local/analyst ]; then
  openssl rand -hex 24 > .local/analyst
  NEW_ADMIN_PASSWORD="$(cat .local/analyst)" npm run admin read@localhost.test analyst
fi
