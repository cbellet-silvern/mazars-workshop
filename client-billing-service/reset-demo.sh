#!/usr/bin/env bash
# Reset to pre-workshop state. Safe to run between sessions.
set -euo pipefail
cd "$(dirname "$0")"

cp -f .reset-snapshots/lib/invoice.js  lib/invoice.js
cp -f .reset-snapshots/lib/ledger.js   lib/ledger.js
cp -f .reset-snapshots/CLAUDE.md       CLAUDE.md

rm -rf .reconcile-history/

echo "✓ Reset complete. Run: npm test  (expect: all pass)"
