#!/usr/bin/env bash
# Prépare le site exporté par Expo (dist/) pour Vercel (lancé par vercel.json).
# - Les routes dynamiques ([id].html) sont copiées sous un nom sans crochets
#   (_id.html) : vercel.json y renvoie /aliment/<id>, /appareil/<id>, /recette/<id>.
# - La page « introuvable » d'Expo (+not-found.html) devient 404.html, servie par Vercel.
set -euo pipefail
cd "$(dirname "$0")/.."
test -f dist/index.html || { echo "dist/ absent : lancer d'abord npx expo export -p web" >&2; exit 1; }
for r in aliment appareil recette; do
  if [ -f "dist/$r/[id].html" ]; then cp "dist/$r/[id].html" "dist/$r/_id.html"; fi
done
if [ -f "dist/+not-found.html" ]; then cp "dist/+not-found.html" dist/404.html; fi
echo "dist/ prêt pour Vercel"
