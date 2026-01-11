#!/bin/bash

# Modern Web VS Code Theme Installer
echo "Installing Modern Web VS Code Theme..."

VSCODE_DIR="$HOME/.vscode"
EXTENSIONS_DIR="$VSCODE_DIR/extensions"
CUSTOM_CSS_DIR="$VSCODE_DIR/custom-css"

# Check if custom-css extension is installed
if [ ! -d "$EXTENSIONS_DIR" ]; then
    echo "VS Code extensions directory not found."
    exit 1
fi

# Create custom CSS directory
mkdir -p "$CUSTOM_CSS_DIR"

# Copy theme files
cp -r themes/* "$CUSTOM_CSS_DIR/"
cp -r styles/* "$CUSTOM_CSS_DIR/"
cp -r scripts/* "$CUSTOM_CSS_DIR/"
cp -r assets/* "$CUSTOM_CSS_DIR/"

# Create loader configuration
cat > "$CUSTOM_CSS_DIR/loader.json" << EOF
{
  "version": "1.0.0",
  "cssFiles": [
    "styles/main.css",
    "styles/animations.css",
    "styles/overrides.css",
    "assets/fonts/fonts.css"
  ],
  "jsFiles": [
    "scripts/interactions.js"
  ],
  "settings": {
    "enableAnimations": true,
    "reduceMotion": false,
    "highContrast": false
  }
}
EOF

echo "Theme files installed to $CUSTOM_CSS_DIR"
echo ""
echo "Next steps:"
echo "1. Install the 'custom-css' extension from VS Code marketplace"
echo "2. Open VS Code settings and add:"
echo "   \"vscode_custom_css.imports\": [\"file://$CUSTOM_CSS_DIR/loader.json\"]"
echo "3. Reload VS Code with Ctrl+Shift+P -> 'Reload Custom CSS and JS'"
echo ""
echo "To apply the color theme:"
echo "1. Copy .json files from themes/ to ~/.vscode/extensions/"
echo "2. Select 'Modern Web Dark' or 'Modern Web Light' from theme picker"