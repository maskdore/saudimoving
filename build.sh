#!/bin/bash

# Replace firebase-admin/app and firebase-admin/firestore imports with firebase-admin
echo "Replacing firebase-admin imports..."
sed -i 's/from "firebase-admin\/app"/from "firebase-admin"/g' src/lib/db/firestore.ts
sed -i 's/from "firebase-admin\/firestore"/from "firebase-admin"/g' src/lib/db/firestore.ts
sed -i 's/from "firebase-admin\/app"/from "firebase-admin"/g' src/lib/db/database.ts
sed -i 's/from "firebase-admin\/firestore"/from "firebase-admin"/g' src/lib/db/database.ts

# Run the Next.js build
echo "Running Next.js build..."
next build
