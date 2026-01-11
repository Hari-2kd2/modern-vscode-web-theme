#!/bin/bash

# Modern Web VS Code Theme Uninstaller
echo "Uninstalling Modern Web VS Code Theme..."

VSCODE_DIR="$HOME/.vscode"
CUSTOM_CSS_DIR="$VSCODE_DIR/custom-css"

if [ -d "$CUSTOM_CSS_DIR" ]; then
    rm -rf "$CUSTOM_CSS_DIR"
    echo "Theme files removed from $CUSTOM_CSS_DIR"
else
    echo "Theme directory not found."
fi

echo ""
echo "To complete uninstallation:"
echo "1. Remove the custom CSS import from VS Code settings"
echo "2. Select a different theme from the theme picker"
echo "3. Reload VS Code"