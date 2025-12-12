#!/usr/bin/env bash
# Automated deploy helper for this project (runs locally and requires you to be logged into CLIs)
#
# What this script does (interactive):
#  - Checks for `supabase` and `vercel` CLIs
#  - Links to your Supabase project ref
#  - Prompts for SendGrid and optional Supabase service-role secrets and sets them via `supabase secrets set`
#  - Creates the `contact_submissions` table (if you confirm)
#  - Deploys the `send-contact` Edge Function
#  - Builds the frontend and deploys to Vercel
#  - Attempts to add the `VITE_SUPABASE_FUNCTIONS_URL` env var to Vercel (falls back to instructions)
#
# Usage: run from project root
#   chmod +x scripts/deploy.sh
#   ./scripts/deploy.sh

set -euo pipefail

PROJECT_REF_DEFAULT="ehgfpviqxjsaifvtavau"

echo "Starting automated deploy helper"

command -v supabase >/dev/null 2>&1 || { echo >&2 "supabase CLI is not installed. Install it and re-run: brew install supabase/tap/supabase"; exit 1; }
command -v vercel >/dev/null 2>&1 || { echo >&2 "vercel CLI is not installed. Install it and re-run: npm i -g vercel"; exit 1; }

read -p "Supabase project ref [${PROJECT_REF_DEFAULT}]: " PROJECT_REF
PROJECT_REF=${PROJECT_REF:-$PROJECT_REF_DEFAULT}

echo "You will be asked to log in if not already. Proceeding to link and login..."
supabase login || true
supabase link --project-ref "$PROJECT_REF"

echo "Now the script will set required secrets for the send-contact function."
read -p "Set SENDGRID_API_KEY now? (y/N) " set_sg
if [[ "$set_sg" =~ ^[Yy]$ ]]; then
  read -s -p "Enter SENDGRID_API_KEY: " SENDGRID_API_KEY
  echo
  supabase secrets set SENDGRID_API_KEY="$SENDGRID_API_KEY" --project-ref "$PROJECT_REF"
fi

read -p "Set SENDGRID_SENDER_EMAIL now? (y/N) " set_sender
if [[ "$set_sender" =~ ^[Yy]$ ]]; then
  read -p "Enter SENDGRID_SENDER_EMAIL (verified in SendGrid): " SENDGRID_SENDER_EMAIL
  supabase secrets set SENDGRID_SENDER_EMAIL="$SENDGRID_SENDER_EMAIL" --project-ref "$PROJECT_REF"
fi

read -p "Set RECEIVER_EMAIL now? (y/N) " set_receiver
if [[ "$set_receiver" =~ ^[Yy]$ ]]; then
  read -p "Enter RECEIVER_EMAIL (where contact messages will go): " RECEIVER_EMAIL
  supabase secrets set RECEIVER_EMAIL="$RECEIVER_EMAIL" --project-ref "$PROJECT_REF"
fi

read -p "(Optional) Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for DB backup? (y/N) " set_db
if [[ "$set_db" =~ ^[Yy]$ ]]; then
  read -p "Enter SUPABASE_URL (e.g. https://${PROJECT_REF}.supabase.co): " SUPABASE_URL
  read -s -p "Enter SUPABASE_SERVICE_ROLE_KEY: " SUPABASE_SERVICE_ROLE_KEY
  echo
  supabase secrets set SUPABASE_URL="$SUPABASE_URL" --project-ref "$PROJECT_REF"
  supabase secrets set SUPABASE_SERVICE_ROLE_KEY="$SUPABASE_SERVICE_ROLE_KEY" --project-ref "$PROJECT_REF"
fi

read -p "Create `contact_submissions` table in DB? (recommended) (y/N) " create_table
if [[ "$create_table" =~ ^[Yy]$ ]]; then
  echo "Creating table..."
  supabase db query "CREATE EXTENSION IF NOT EXISTS \"pgcrypto\"; CREATE TABLE IF NOT EXISTS public.contact_submissions ( id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, email text NOT NULL, message text, metadata jsonb DEFAULT '{}'::jsonb, created_at timestamptz DEFAULT now());" --project-ref "$PROJECT_REF"
  supabase db query "CREATE INDEX IF NOT EXISTS idx_contact_submissions_email ON public.contact_submissions (email);" --project-ref "$PROJECT_REF"
fi

echo "Deploying send-contact Edge Function..."
supabase functions deploy send-contact --project-ref "$PROJECT_REF"

FUNCTIONS_URL="https://${PROJECT_REF}.functions.supabase.co"
echo "Assuming functions base URL: $FUNCTIONS_URL"

echo "Building frontend..."
npm run build

echo "Deploying frontend to Vercel (this may open a browser to login if necessary)..."
vercel --prod --confirm || true

echo "Attempting to set Vercel env var VITE_SUPABASE_FUNCTIONS_URL to ${FUNCTIONS_URL} for production"
set +e
echo "$FUNCTIONS_URL" | vercel env add VITE_SUPABASE_FUNCTIONS_URL production
if [[ $? -ne 0 ]]; then
  echo "Could not add Vercel env var automatically. Please add VITE_SUPABASE_FUNCTIONS_URL=${FUNCTIONS_URL} in the Vercel Dashboard under Project → Settings → Environment Variables and redeploy."
fi
set -e

echo "Deploy script finished."
echo "Frontend deployed (check Vercel output above). Function base URL: ${FUNCTIONS_URL}/send-contact"
echo "Test it with: curl -X POST ${FUNCTIONS_URL}/send-contact -H 'Content-Type: application/json' -d '{"name":"Test","email":"test@example.com","message":"Hello"}'"
