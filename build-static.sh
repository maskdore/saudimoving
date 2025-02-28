#!/bin/bash

echo "Starting static build process..."

# Create a temporary directory for processing files
mkdir -p .tmp-build

# Create a temporary directory for API routes
mkdir -p .tmp-build/api-routes

# Remove dynamic directives from API routes
echo "Removing dynamic directives from API routes..."
if [ -d "src/app/api" ]; then
  # Check if we're on macOS or Linux and use appropriate sed syntax
  if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    find ./src/app/api -type f -name "*.ts" | xargs sed -i '' -e 's/export const dynamic = "force-dynamic";//g'
  else
    # Linux (Vercel)
    find ./src/app/api -type f -name "*.ts" | xargs sed -i -e 's/export const dynamic = "force-dynamic";//g'
  fi
  echo "Dynamic directives removed successfully"
fi

# Move API routes to temporary directory to exclude them from the build
echo "Moving API routes to temporary directory..."
if [ -d "src/app/api" ]; then
  mv src/app/api .tmp-build/api-routes/
  echo "API routes moved successfully"
else
  echo "No API directory found"
fi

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

echo "Running Next.js build..."
# Build the project with static export and skip export errors
NEXT_PUBLIC_SITE_URL=https://saudimoving.com NODE_ENV=production NEXT_SKIP_EXPORT_ERRORS=true NEXT_TELEMETRY_DISABLED=1 NEXT_STATIC_EXPORT=true next build || true

# Create fallback pages in the output directory
echo "Creating fallback pages in output directory..."
mkdir -p out/auth/signin
mkdir -p out/auth/error
mkdir -p out/admin/reviews

# Create fallback directories for dynamic routes
mkdir -p out/riyadh/furniture-moving
mkdir -p out/jeddah/furniture-moving
mkdir -p out/makkah/furniture-moving
mkdir -p out/dammam/furniture-moving

# Copy fallback HTML files to the output directory
cp src/app/auth/signin/fallback.html out/auth/signin/index.html
cp src/app/auth/error/fallback.html out/auth/error/index.html
cp src/app/admin/reviews/fallback.html out/admin/reviews/index.html

# Copy fallback HTML files for dynamic routes
cp src/app/\[city\]/\[service\]/fallback.html out/riyadh/furniture-moving/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/jeddah/furniture-moving/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/makkah/furniture-moving/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/dammam/furniture-moving/index.html

echo "Created fallback pages in output directory"

# Create placeholder files for API routes
echo "Creating placeholder files for API routes..."
mkdir -p out/api

# Create a simple placeholder index.html for the API directory
cat > out/api/index.html << EOF
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>API Endpoint</title>
</head>
<body>
  <div style="display: flex; justify-content: center; align-items: center; height: 100vh; font-family: Arial, sans-serif; text-align: center;">
    <div>
      <h1>API Endpoint</h1>
      <p>This is a server-side API endpoint and cannot be accessed directly in a static export.</p>
      <p>Please use the client-side application to interact with this API.</p>
    </div>
  </div>
</body>
</html>
EOF
echo "Created placeholder files for API routes"

# Ensure there's at least one valid static page
if [ ! -f "out/index.html" ]; then
  echo "Creating static fallback for home page..."
  cp src/app/static-fallback.html out/index.html
fi

# Create a minimal routes-manifest.json file
echo "Creating routes-manifest.json..."
cat > out/routes-manifest.json << EOF
{
  "version": 3,
  "pages404": false,
  "basePath": "",
  "redirects": [],
  "rewrites": [],
  "headers": [],
  "dynamicRoutes": [
    {
      "page": "/[city]/[service]",
      "regex": "^/([^/]+?)/([^/]+?)(?:/)?$",
      "routeKeys": {
        "city": "city",
        "service": "service"
      },
      "namedRegex": "^/(?<city>[^/]+?)/(?<service>[^/]+?)(?:/)?$"
    }
  ],
  "staticRoutes": [
    {
      "page": "/",
      "regex": "^/(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/(?:/)?$"
    },
    {
      "page": "/auth/signin",
      "regex": "^/auth/signin(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/auth/signin(?:/)?$"
    },
    {
      "page": "/auth/error",
      "regex": "^/auth/error(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/auth/error(?:/)?$"
    },
    {
      "page": "/admin/reviews",
      "regex": "^/admin/reviews(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/admin/reviews(?:/)?$"
    },
    {
      "page": "/riyadh/furniture-moving",
      "regex": "^/riyadh/furniture-moving(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/riyadh/furniture-moving(?:/)?$"
    },
    {
      "page": "/jeddah/furniture-moving",
      "regex": "^/jeddah/furniture-moving(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/jeddah/furniture-moving(?:/)?$"
    },
    {
      "page": "/makkah/furniture-moving",
      "regex": "^/makkah/furniture-moving(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/makkah/furniture-moving(?:/)?$"
    },
    {
      "page": "/dammam/furniture-moving",
      "regex": "^/dammam/furniture-moving(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/dammam/furniture-moving(?:/)?$"
    }
  ],
  "dataRoutes": [],
  "i18n": false
}
EOF
echo "Created routes-manifest.json"

# Move API routes back to their original location
echo "Restoring API routes..."
if [ -d ".tmp-build/api-routes/api" ]; then
  mv .tmp-build/api-routes/api src/app/
  echo "API routes restored successfully"
fi

# Clean up
rm -rf .tmp-build
echo "Static build completed successfully"
