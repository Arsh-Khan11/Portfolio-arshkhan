#!/usr/bin/env bash
# Simple curl test for the send-contact function
# Usage:
#   ./scripts/test-send-contact.sh https://<project>.functions.supabase.co "Your Name" "you@example.com" "Hello from test"

FUNCTION_URL="$1"
NAME="${2:-Test User}"
EMAIL="${3:-me@example.com}"
MESSAGE="${4:-Hello from test}"

if [ -z "$FUNCTION_URL" ]; then
  echo "Usage: $0 <function_url> [name] [email] [message]"
  exit 1
fi

curl -sS -X POST "$FUNCTION_URL/send-contact" \
  -H "Content-Type: application/json" \
  -d "{ \"name\": \"$NAME\", \"email\": \"$EMAIL\", \"message\": \"$MESSAGE\" }" \
  | jq .
