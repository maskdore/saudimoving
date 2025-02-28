#!/bin/bash

echo "Starting simple static build process..."

# Create output directory
mkdir -p out

# Create fallback directories for dynamic routes
mkdir -p out/riyadh/furniture-moving
mkdir -p out/jeddah/furniture-moving
mkdir -p out/makkah/furniture-moving
mkdir -p out/dammam/furniture-moving

# Create furniture-moving-company directories
mkdir -p out/riyadh/furniture-moving-company
mkdir -p out/jeddah/furniture-moving-company
mkdir -p out/makkah/furniture-moving-company
mkdir -p out/dammam/furniture-moving-company

# Copy fallback HTML files for dynamic routes
cp src/app/\[city\]/\[service\]/fallback.html out/riyadh/furniture-moving/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/jeddah/furniture-moving/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/makkah/furniture-moving/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/dammam/furniture-moving/index.html

# Copy fallback HTML files for furniture-moving-company
cp src/app/\[city\]/\[service\]/fallback.html out/riyadh/furniture-moving-company/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/jeddah/furniture-moving-company/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/makkah/furniture-moving-company/index.html
cp src/app/\[city\]/\[service\]/fallback.html out/dammam/furniture-moving-company/index.html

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
echo "Creating static fallback for home page..."
cp src/app/static-fallback.html out/index.html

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
    },
    {
      "page": "/riyadh/furniture-moving-company",
      "regex": "^/riyadh/furniture-moving-company(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/riyadh/furniture-moving-company(?:/)?$"
    },
    {
      "page": "/jeddah/furniture-moving-company",
      "regex": "^/jeddah/furniture-moving-company(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/jeddah/furniture-moving-company(?:/)?$"
    },
    {
      "page": "/makkah/furniture-moving-company",
      "regex": "^/makkah/furniture-moving-company(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/makkah/furniture-moving-company(?:/)?$"
    },
    {
      "page": "/dammam/furniture-moving-company",
      "regex": "^/dammam/furniture-moving-company(?:/)?$",
      "routeKeys": {},
      "namedRegex": "^/dammam/furniture-moving-company(?:/)?$"
    }
  ],
  "dataRoutes": [],
  "i18n": false
}
EOF
echo "Created routes-manifest.json"

echo "Simple static build completed successfully"
