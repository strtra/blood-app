#!/usr/bin/env bash
BRANCH=${1:-feature/theme}
MESSAGE=${2:-"feat: add dark/light theme and responsive styles"}

echo "Staging changes..."
git add .

echo "Committing: $MESSAGE"
git commit -m "$MESSAGE" || { echo "Commit failed"; exit 1; }

echo "Pushing to origin/$BRANCH..."
git push -u origin "$BRANCH" || { echo "Push failed"; exit 1; }

echo "Done. Branch pushed: origin/$BRANCH"