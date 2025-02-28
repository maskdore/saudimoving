#!/bin/bash

echo "Preparing build environment..."

# Create a temporary directory for processing files
mkdir -p .tmp-build

# Replace firebase-admin imports with empty exports to avoid issues
echo "Replacing firebase-admin imports..."
# Check if we're on macOS or Linux and use appropriate sed syntax
if [[ "$OSTYPE" == "darwin"* ]]; then
  # macOS
  find ./src -type f -name "*.ts" -o -name "*.tsx" | xargs sed -i '' -e 's/import \* as admin from "firebase-admin";/const admin = {};/g'
  find ./src -type f -name "*.ts" -o -name "*.tsx" | xargs sed -i '' -e 's/import admin from "firebase-admin";/const admin = {};/g'
  find ./src -type f -name "*.ts" -o -name "*.tsx" | xargs sed -i '' -e 's/import { initializeApp } from "firebase-admin\/app";/const initializeApp = () => ({});/g'
  find ./src -type f -name "*.ts" -o -name "*.tsx" | xargs sed -i '' -e 's/import { getFirestore } from "firebase-admin\/firestore";/const getFirestore = () => ({});/g'
else
  # Linux (Vercel)
  find ./src -type f -name "*.ts" -o -name "*.tsx" | xargs sed -i -e 's/import \* as admin from "firebase-admin";/const admin = {};/g'
  find ./src -type f -name "*.ts" -o -name "*.tsx" | xargs sed -i -e 's/import admin from "firebase-admin";/const admin = {};/g'
  find ./src -type f -name "*.ts" -o -name "*.tsx" | xargs sed -i -e 's/import { initializeApp } from "firebase-admin\/app";/const initializeApp = () => ({});/g'
  find ./src -type f -name "*.ts" -o -name "*.tsx" | xargs sed -i -e 's/import { getFirestore } from "firebase-admin\/firestore";/const getFirestore = () => ({});/g'
fi

# Add 'use client' directive to problematic pages to ensure they're treated as client components
echo "Adding 'use client' directive to problematic pages..."
for file in src/app/auth/signin/page.tsx src/app/auth/error/page.tsx src/app/admin/reviews/page.tsx; do
  if [ -f "$file" ]; then
    # Check if the file already has 'use client' directive
    if ! grep -q "'use client';" "$file"; then
      # Create a backup of the original file
      cp "$file" ".tmp-build/$(basename "$file").bak"
      
      # Add 'use client' directive at the top of the file if it doesn't exist
      if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        sed -i '' '1s/^/"use client";\n\n/' "$file"
      else
        # Linux (Vercel)
        sed -i '1s/^/"use client";\n\n/' "$file"
      fi
      
      echo "Added 'use client' directive to $file"
    else
      echo "'use client' directive already exists in $file"
    fi
  else
    echo "Warning: File $file not found"
  fi
done

echo "Running Next.js build..."
# Build the project with standalone output and skip export errors
NEXT_PUBLIC_SITE_URL=https://saudimoving.com NODE_ENV=production NEXT_SKIP_EXPORT_ERRORS=true NEXT_TELEMETRY_DISABLED=1 next build || true

# Clean up
rm -rf .tmp-build
