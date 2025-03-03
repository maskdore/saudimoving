#!/bin/bash

# Script to revalidate cache for 313 Saudi Moving website
# Usage: ./revalidate-cache.sh [path] [--local]
# If no path is provided, revalidates all paths
# Use --local to force using localhost instead of the production URL

# Display help if requested
if [ "$1" == "--help" ] || [ "$1" == "-h" ]; then
  echo "Usage: ./revalidate-cache.sh [path] [--local]"
  echo ""
  echo "Options:"
  echo "  [path]    Optional path to revalidate (e.g., /riyadh)"
  echo "            If not provided, all paths will be revalidated"
  echo "  --local   Use localhost:3002 instead of the production URL"
  echo "  --help    Display this help message"
  echo ""
  echo "Examples:"
  echo "  ./revalidate-cache.sh             # Revalidate all paths using production URL"
  echo "  ./revalidate-cache.sh --local     # Revalidate all paths using localhost"
  echo "  ./revalidate-cache.sh /riyadh     # Revalidate /riyadh path using production URL"
  echo "  ./revalidate-cache.sh /riyadh --local  # Revalidate /riyadh path using localhost"
  exit 0
fi

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
ROOT_DIR="$SCRIPT_DIR/.."

# Function to extract a variable from an env file
extract_var() {
  local file=$1
  local var_name=$2
  grep -E "^$var_name=" "$file" | cut -d '=' -f2-
}

# Try to find the REVALIDATION_SECRET in the env files
if [ -f "$ROOT_DIR/.env.local" ]; then
  REVALIDATION_SECRET=$(extract_var "$ROOT_DIR/.env.local" "REVALIDATION_SECRET")
elif [ -f "$ROOT_DIR/.env.production" ]; then
  REVALIDATION_SECRET=$(extract_var "$ROOT_DIR/.env.production" "REVALIDATION_SECRET")
elif [ -f "$ROOT_DIR/.env" ]; then
  REVALIDATION_SECRET=$(extract_var "$ROOT_DIR/.env" "REVALIDATION_SECRET")
fi

# If REVALIDATION_SECRET is still not set, use a default for development
if [ -z "$REVALIDATION_SECRET" ]; then
  echo "Warning: REVALIDATION_SECRET not found in environment files."
  echo "Using default secret for development only."
  REVALIDATION_SECRET="random-revalidation-token-313moving"
fi

# Get site URL from environment variable or use localhost
SITE_URL="http://localhost:3002"

# Try to find the NEXT_PUBLIC_SITE_URL in the env files
if [ -f "$ROOT_DIR/.env.local" ]; then
  NEXT_PUBLIC_SITE_URL=$(extract_var "$ROOT_DIR/.env.local" "NEXT_PUBLIC_SITE_URL")
elif [ -f "$ROOT_DIR/.env.production" ]; then
  NEXT_PUBLIC_SITE_URL=$(extract_var "$ROOT_DIR/.env.production" "NEXT_PUBLIC_SITE_URL")
elif [ -f "$ROOT_DIR/.env" ]; then
  NEXT_PUBLIC_SITE_URL=$(extract_var "$ROOT_DIR/.env" "NEXT_PUBLIC_SITE_URL")
fi

# Use NEXT_PUBLIC_SITE_URL if found, otherwise use default
if [ -n "$NEXT_PUBLIC_SITE_URL" ] && [ "$1" != "--local" ] && [ "$2" != "--local" ]; then
  SITE_URL="$NEXT_PUBLIC_SITE_URL"
else
  SITE_URL="http://localhost:3002"
  echo "Using local development URL"
fi

echo "Using site URL: $SITE_URL"

# Check if a specific path was provided
if [ "$1" == "--local" ]; then
  # Revalidate all paths with local flag
  echo "Revalidating all paths..."
  curl -X GET "$SITE_URL/api/revalidate-all/?secret=$REVALIDATION_SECRET"
elif [ -z "$1" ]; then
  # Revalidate all paths
  echo "Revalidating all paths..."
  curl -X GET "$SITE_URL/api/revalidate-all/?secret=$REVALIDATION_SECRET"
elif [ "$2" == "--local" ]; then
  # Revalidate specific path with local flag
  echo "Revalidating path: $1"
  curl -X GET "$SITE_URL/api/revalidate/?secret=$REVALIDATION_SECRET&path=$1"
else
  # Revalidate specific path
  echo "Revalidating path: $1"
  curl -X GET "$SITE_URL/api/revalidate/?secret=$REVALIDATION_SECRET&path=$1"
fi

echo ""
echo "Cache revalidation completed." 