#!/bin/bash

# Migration script from Next.js to Vite
echo "🚀 Migrating from Next.js to Vite..."

# Backup old files
echo "📦 Backing up old configuration..."
mv package.json package-next.json.bak
mv tailwind.config.js tailwind-next.config.js.bak

# Move new files into place
echo "✨ Installing new configuration..."
mv package-vite.json package.json
mv tailwind-vite.config.js tailwind.config.js

# Remove Next.js specific files/folders
echo "🧹 Cleaning up Next.js files..."
rm -rf .next
rm -rf pages
rm -rf node_modules
rm -f next.config.js
rm -f .eslintrc.json

# Create new .eslintrc.json for Vite
cat > .eslintrc.json << 'EOF'
{
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended"
  ],
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "settings": {
    "react": {
      "version": "detect"
    }
  },
  "rules": {
    "react/prop-types": "off"
  }
}
EOF

echo "📥 Installing dependencies..."
npm install

echo "✅ Migration complete!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Your app will be available at: http://localhost:3000"
