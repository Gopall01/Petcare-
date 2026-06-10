#!/bin/bash
set -e

if [ -d "./prisma/migrations" ]; then
  echo "Running Prisma migrations..."
  npx prisma migrate deploy
else
  echo "Pushing Prisma schema to the database..."
  npx prisma db push --accept-data-loss
fi

echo "Seeding database..."
npx prisma db seed

echo "Starting server..."
node server.js
