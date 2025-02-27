#!/bin/bash

echo "Replacing firebase-admin imports..."
# Replace firebase-admin imports with empty exports to avoid issues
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

echo "Running Next.js build with export..."
# Build the project with export to generate static files
NEXT_PUBLIC_SITE_URL=https://saudimoving.com next build
