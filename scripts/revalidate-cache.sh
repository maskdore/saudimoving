#!/bin/bash

# Script to revalidate cache for 313 Saudi Moving website
# Usage: ./revalidate-cache.sh [path] [--local] [--all] [--debug]
# If no path is provided or --all is specified, revalidates all paths
# Use --local to force using localhost instead of the production URL
# Use --debug to enable verbose output for troubleshooting

# Default debug setting
DEBUG=false

# Display help if requested
if [ "$1" == "--help" ] || [ "$1" == "-h" ]; then
  echo "Usage: ./revalidate-cache.sh [path] [--local] [--all] [--debug]"
  echo ""
  echo "Options:"
  echo "  [path]    Optional path to revalidate (e.g., /riyadh)"
  echo "            If not provided, all paths will be revalidated"
  echo "  --all     Revalidate all paths"
  echo "  --local   Use localhost:3002 instead of the production URL"
  echo "  --debug   Enable verbose debug output"
  echo "  --help    Display this help message"
  echo ""
  echo "Examples:"
  echo "  ./revalidate-cache.sh             # Revalidate all paths using production URL"
  echo "  ./revalidate-cache.sh --all       # Revalidate all paths using production URL"
  echo "  ./revalidate-cache.sh --local     # Revalidate all paths using localhost"
  echo "  ./revalidate-cache.sh /riyadh     # Revalidate /riyadh path using production URL"
  echo "  ./revalidate-cache.sh /riyadh --local  # Revalidate /riyadh path using localhost"
  echo "  ./revalidate-cache.sh --debug     # Run with debug output"
  exit 0
fi

# Parse command line arguments first to check for debug flag
for arg in "$@"; do
  if [ "$arg" == "--debug" ]; then
    DEBUG=true
  fi
done

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
ROOT_DIR="$SCRIPT_DIR/.."

# Load the environment file directly
if [ -f "$ROOT_DIR/.env" ]; then
  if $DEBUG; then echo "Loading environment from .env file"; fi
  source "$ROOT_DIR/.env"
fi

# If REVALIDATION_SECRET is still not set, try to extract it manually
if [ -z "$REVALIDATION_SECRET" ]; then
  if [ -f "$ROOT_DIR/.env" ]; then
    if $DEBUG; then echo "Manually extracting REVALIDATION_SECRET from .env file"; fi
    REVALIDATION_SECRET=$(grep -E "^REVALIDATION_SECRET=" "$ROOT_DIR/.env" | cut -d '=' -f2-)
  fi
fi

# If REVALIDATION_SECRET is still not set, use a default for development
if [ -z "$REVALIDATION_SECRET" ]; then
  echo "Warning: REVALIDATION_SECRET not found in environment files."
  echo "Using default secret for development only."
  REVALIDATION_SECRET="random-revalidation-token-313moving"
else
  if $DEBUG; then 
    echo "Using REVALIDATION_SECRET: ${REVALIDATION_SECRET}" 
  else
    echo "REVALIDATION_SECRET found in environment"
  fi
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
  elif [ "$arg" == "--debug" ]; then
    # Already handled above
    :
  elif [[ "$arg" == --* ]]; then
    echo "Warning: Unknown option $arg"
  else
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

# Store the response in a variable
if $REVALIDATE_ALL; then
  echo "Revalidating all paths..."
  ENDPOINT="$SITE_URL/api/revalidate-all/?secret=$REVALIDATION_SECRET"
  if $DEBUG; then 
    echo "Calling endpoint: ${ENDPOINT/secret=$REVALIDATION_SECRET/secret=***SECRET***}"
  fi
  RESPONSE=$(curl -s -w "\n%{http_code}" "$ENDPOINT")
else
  echo "Revalidating path: $PATH_TO_REVALIDATE"
  ENDPOINT="$SITE_URL/api/revalidate/?secret=$REVALIDATION_SECRET&path=$PATH_TO_REVALIDATE"
  if $DEBUG; then 
    echo "Calling endpoint: ${ENDPOINT/secret=$REVALIDATION_SECRET/secret=***SECRET***}"
  fi
  RESPONSE=$(curl -s -w "\n%{http_code}" "$ENDPOINT")
fi

# Extract the HTTP status code and response body
HTTP_STATUS=$(echo "$RESPONSE" | tail -n1)
RESPONSE_BODY=$(echo "$RESPONSE" | sed '$d')

if $DEBUG; then
  echo "HTTP Status: $HTTP_STATUS"
  echo "Response: $RESPONSE_BODY"
fi

# Check the status code and provide appropriate feedback
if [ "$HTTP_STATUS" -eq 200 ]; then
  echo "✅ Success: Cache revalidation completed successfully."
  echo "$RESPONSE_BODY"
elif [ "$HTTP_STATUS" -eq 401 ]; then
  echo "❌ Error: Authentication failed (HTTP 401 Unauthorized)"
  echo "$RESPONSE_BODY"
  echo ""
  echo "The REVALIDATION_SECRET in your production environment doesn't match the one in your script."
  echo "Please ensure the same REVALIDATION_SECRET is set in your production environment variables."
  exit 1
elif [ "$HTTP_STATUS" -eq 404 ]; then
  echo "❌ Error: Endpoint not found (HTTP 404 Not Found)"
  echo "Please check that the API routes are properly deployed and accessible."
  exit 1
elif [ "$HTTP_STATUS" -eq 500 ]; then
  echo "❌ Error: Server error occurred (HTTP 500 Internal Server Error)"
  echo "$RESPONSE_BODY"
  echo ""
  echo "Check your server logs for more details on what went wrong."
  exit 1
else
  echo "❌ Error: Unexpected response (HTTP $HTTP_STATUS)"
  echo "$RESPONSE_BODY"
  exit 1
fi 