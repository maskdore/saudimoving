#!/bin/bash

echo "Replacing firebase-admin imports..."

# Create a temporary directory for processing files
mkdir -p .tmp-build

# Function to process a file
process_file() {
  local file=$1
  echo "Processing $file"
  
  # Create a backup of the original file
  cp "$file" ".tmp-build/$(basename "$file").bak"
  
  # Replace various import patterns
  # 1. Replace 'import X from "firebase-admin/app"'
  sed -E 's/import[[:space:]]+\{[[:space:]]*(.*)[[:space:]]*\}[[:space:]]+from[[:space:]]+"firebase-admin\/app"/import * as admin from "firebase-admin"/g' "$file" > ".tmp-build/temp" && mv ".tmp-build/temp" "$file"
  
  # 2. Replace 'import X from "firebase-admin/firestore"'
  sed -E 's/import[[:space:]]+\{[[:space:]]*(.*)[[:space:]]*\}[[:space:]]+from[[:space:]]+"firebase-admin\/firestore"/import * as admin from "firebase-admin"/g' "$file" > ".tmp-build/temp" && mv ".tmp-build/temp" "$file"
  
  # 3. Replace 'import X from "firebase-admin/auth"'
  sed -E 's/import[[:space:]]+\{[[:space:]]*(.*)[[:space:]]*\}[[:space:]]+from[[:space:]]+"firebase-admin\/auth"/import * as admin from "firebase-admin"/g' "$file" > ".tmp-build/temp" && mv ".tmp-build/temp" "$file"
  
  # 4. Replace 'import X from "firebase-admin/storage"'
  sed -E 's/import[[:space:]]+\{[[:space:]]*(.*)[[:space:]]*\}[[:space:]]+from[[:space:]]+"firebase-admin\/storage"/import * as admin from "firebase-admin"/g' "$file" > ".tmp-build/temp" && mv ".tmp-build/temp" "$file"
  
  # 5. Replace any other firebase-admin subpath imports
  sed -E 's/from[[:space:]]+"firebase-admin\/([^"]+)"/from "firebase-admin"/g' "$file" > ".tmp-build/temp" && mv ".tmp-build/temp" "$file"
}

# Find all TypeScript files that might use Firebase Admin
find src -type f -name "*.ts" -o -name "*.tsx" | while read file; do
  # Check if the file contains firebase-admin imports
  if grep -q "firebase-admin/" "$file"; then
    process_file "$file"
  fi
done

# Clean up
rm -rf .tmp-build

# Run the Next.js build
echo "Running Next.js build..."
next build
