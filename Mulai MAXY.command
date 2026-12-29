#!/bin/bash
set -eu
cd "$(dirname "$0")"
if ! command -v node >/dev/null; then
  export NVM_DIR="$HOME/.nvm"
  if [ -f "$NVM_DIR/nvm.sh" ]; then . "$NVM_DIR/nvm.sh"; fi
fi
if curl -fsS -o /dev/null http://127.0.0.1:3727/; then open http://127.0.0.1:3727/; exit 0; fi
bash scripts/local.sh
if [ ! -s .next/BUILD_ID ]; then npm run build; fi
(sleep 3; open http://127.0.0.1:3727/)&
npm start
