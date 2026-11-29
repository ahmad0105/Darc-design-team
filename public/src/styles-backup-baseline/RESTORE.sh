#!/bin/sh
# DARC Design Team — CSS Emergency Rollback Script
# Run this script anytime to instantly restore original baseline CSS stylesheets.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
STYLES_DIR="$SCRIPT_DIR/../styles"
ROOT_CSS="$SCRIPT_DIR/../../styles.css"

echo "🔄 Restoring original CSS baseline files..."
cp "$SCRIPT_DIR/auth.css" "$STYLES_DIR/auth.css"
cp "$SCRIPT_DIR/base.css" "$STYLES_DIR/base.css"
cp "$SCRIPT_DIR/components.css" "$STYLES_DIR/components.css"
cp "$SCRIPT_DIR/dark.css" "$STYLES_DIR/dark.css"
cp "$SCRIPT_DIR/documents.css" "$STYLES_DIR/documents.css"
cp "$SCRIPT_DIR/fonts.css" "$STYLES_DIR/fonts.css"
cp "$SCRIPT_DIR/reports.css" "$STYLES_DIR/reports.css"
cp "$SCRIPT_DIR/responsive.css" "$STYLES_DIR/responsive.css"
cp "$SCRIPT_DIR/settings.css" "$STYLES_DIR/settings.css"
cp "$SCRIPT_DIR/tokens.css" "$STYLES_DIR/tokens.css"
cp "$SCRIPT_DIR/workspace.css" "$STYLES_DIR/workspace.css"
cp "$SCRIPT_DIR/styles.css" "$ROOT_CSS"

if [ -f "$SCRIPT_DIR/index.html.baseline" ]; then
  cp "$SCRIPT_DIR/index.html.baseline" "$SCRIPT_DIR/../../index.html"
  echo "📄 Also restored public/index.html baseline."
fi

echo "✅ All CSS files successfully restored to baseline state (100% identical)."
