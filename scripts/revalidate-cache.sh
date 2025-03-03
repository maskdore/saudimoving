#!/bin/bash

# Script to revalidate cache for 313 Saudi Moving website
# Usage: ./revalidate-cache.sh [path] [--local] [--all]
# If no path is provided or --all is specified, revalidates all paths
# Use --local to force using localhost instead of the production URL

# Enable for verbose debugging output
DEBUG=false

# Display help if requested
if [ "$1" == "--help" ] || [ "$1" == "-h" ]; then
  echo "Usage: ./revalidate-cache.sh [path] [--local] [--all]"
  echo ""
  echo "Options:"
  echo "  [path]    Optional path to revalidate (e.g., /riyadh)"
  echo "            If not provided, all paths will be revalidated"
  echo "  --all     Revalidate all paths"
  echo "  --local   Use localhost:3002 instead of the production URL"
  echo "  --help    Display this help message"
  echo ""
  echo "Examples:"
  echo "  ./revalidate-cache.sh             # Revalidate all paths using production URL"
  echo "  ./revalidate-cache.sh --all       # Revalidate all paths using production URL"
  echo "  ./revalidate-cache.sh --local     # Revalidate all paths using localhost"
  echo "  ./revalidate-cache.sh /riyadh     # Revalidate /riyadh path using production URL"
  echo "  ./revalidate-cache.sh /riyadh --local  # Revalidate /riyadh path using localhost"
  exit 0
fi

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
ROOT_DIR="$SCRIPT_DIR/.."

# Load the environment file directly
if [ -f "$ROOT_DIR/.env" ]; then
  if $DEBUG; then echo "Loading environment from .env"; fi
  source "$ROOT_DIR/.env"
fi

# If REVALIDATION_SECRET is still not set, try to extract it manually
if [ -z "$REVALIDATION_SECRET" ]; then
  if [ -f "$ROOT_DIR/.env" ]; then
    if $DEBUG; then echo "Manually extracting from .env"; fi
    REVALIDATION_SECRET=$(grep -E "^REVALIDATION_SECRET=" "$ROOT_DIR/.env" | cut -d '=' -f2-)
  fi
fi

# If REVALIDATION_SECRET is still not set, use a default for development
if [ -z "$REVALIDATION_SECRET" ]; then
  echo "Warning: REVALIDATION_SECRET not found in environment files."
  echo "Using default secret for development only."
  REVALIDATION_SECRET="random-revalidation-token-313moving"
else
  if $DEBUG; then echo "Using REVALIDATION_SECRET: ${REVALIDATION_SECRET:0:5}..."; fi
fi

# Parse command line arguments
USE_LOCAL=false
REVALIDATE_ALL=false
PATH_TO_REVALIDATE=""

for arg in "$@"; do
  if [ "$arg" == "--local" ]; then
    USE_LOCAL=true
  elif [ "$arg" == "--all" ]; then
    REVALIDATE_ALL=true
  elif [ "$arg" != "--debug" ]; then
    PATH_TO_REVALIDATE="$arg"
  fi
done

# If no specific path and not explicitly --all, default to all
if [ -z "$PATH_TO_REVALIDATE" ] && ! $REVALIDATE_ALL; then
  REVALIDATE_ALL=true
fi

# Set site URL based on arguments
if $USE_LOCAL; then
  SITE_URL="http://localhost:3002"
  echo "Using local development URL"
else
  # Use NEXT_PUBLIC_SITE_URL from .env if available
  if [ -n "$NEXT_PUBLIC_SITE_URL" ]; then
    SITE_URL="$NEXT_PUBLIC_SITE_URL"
  else
    SITE_URL="https://www.saudimoving.com"
  fi
fi

echo "Using site URL: $SITE_URL"

# Perform the revalidation
if $REVALIDATE_ALL; then
  echo "Revalidating all paths..."
  curl -v -X GET "$SITE_URL/api/revalidate-all/?secret=$REVALIDATION_SECRET"
else
  echo "Revalidating path: $PATH_TO_REVALIDATE"
  curl -v -X GET "$SITE_URL/api/revalidate/?secret=$REVALIDATION_SECRET&path=$PATH_TO_REVALIDATE"
fi

echo ""
echo "Cache revalidation completed." 