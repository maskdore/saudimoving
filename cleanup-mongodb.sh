#!/bin/bash

# Script to clean up unused MongoDB files and standardize on database.ts

echo "Creating backup directory..."
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/313moving/backup/db

# Backup the mongodb.ts file before removing
echo "Backing up mongodb.ts..."
cp /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db/mongodb.ts /Users/ahmedsalem/313saudimoving-2-1/313moving/backup/db/

# Find all files that import from mongodb.ts and update them to use database.ts
echo "Updating imports from mongodb.ts to database.ts..."
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "from '@/lib/db/mongodb'" | while read file; do
  echo "Updating $file"
  sed -i '' "s|from '@/lib/db/mongodb'|from '@/lib/db/database'|g" "$file"
done

# Also update any setupTTLIndex imports
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "import { setupTTLIndex } from '@/lib/db/mongodb'" | while read file; do
  echo "Updating setupTTLIndex import in $file"
  sed -i '' "s|import { setupTTLIndex } from '@/lib/db/mongodb'|import { setupTTLIndex } from '@/lib/db/database'|g" "$file"
done

# Remove the mongodb.ts file
echo "Removing mongodb.ts..."
rm /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db/mongodb.ts

echo "Done! All imports now use database.ts and mongodb.ts has been removed."
echo "A backup of mongodb.ts has been created in /Users/ahmedsalem/313saudimoving-2-1/313moving/backup/db/"