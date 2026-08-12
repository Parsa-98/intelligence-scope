#!/bin/bash
# Intelligence Scope Studio, for macOS.
# Double-click this file. Leave the window open while you work.
cd "$(dirname "$0")"
echo ""
echo "  Starting Studio. Your browser will open in a moment."
echo "  Leave this window open. Close it to stop."
echo ""
sleep 1
open "http://localhost:4400" 2>/dev/null &
node tools/studio.mjs
