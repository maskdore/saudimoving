#!/bin/bash

# Script to remove all MongoDB and Firebase connections, files and dependencies
echo "Starting cleanup of MongoDB and Firebase connections..."

# 1. Update package.json to remove MongoDB and Firebase dependencies
echo "Removing MongoDB and Firebase dependencies from package.json..."
npm uninstall mongodb firebase-admin

# 2. Remove MongoDB connection file (keeping the database.ts stub implementation)
echo "Removing MongoDB connection file..."
rm -f src/lib/db/mongodb.ts

# 3. Update imports in all files to use only the database.ts stub
echo "Updating import references to use database.ts stub only..."

# Find files that import from mongodb.ts and update them
find src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "from '@/lib/db/mongodb'" | while read file; do
  echo "Updating imports in $file"
  sed -i '' -e "s/import { connectToDatabase } from '@\/lib\/db\/mongodb';/import { connectToDatabase } from '@\/lib\/db\/database';/g" "$file"
done

# 4. Check for any remaining MongoDB references
echo "Checking for remaining MongoDB references..."
grep -r "mongodb" --include="*.ts" --include="*.tsx" src/

# 5. Check for any remaining Firebase references
echo "Checking for remaining Firebase references..."
grep -r "firebase" --include="*.ts" --include="*.tsx" src/

echo "Cleanup complete!" 