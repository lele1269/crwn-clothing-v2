#!/bin/zsh
# Doppio clic dal Finder per avviare l'app. Ctrl+C per fermarla.

cd "${0:A:h}" || exit 1

# Uno script lanciato dal Finder non legge .zshrc: carichiamo qui Node.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
[[ -s "$NVM_DIR/nvm.sh" ]] && source "$NVM_DIR/nvm.sh"

fail() {
  echo "\n❌ $1"
  read -k 1 "?Premi un tasto per chiudere..."
  exit 1
}

command -v npm >/dev/null || fail "npm non trovato: installa Node.js."

if [[ ! -d node_modules ]]; then
  echo "📦 Installo le dipendenze..."
  npm install || fail "npm install non riuscito."
fi

echo "🚀 Avvio crwn-clothing con Node $(node -v)..."
npm start || fail "L'app si è fermata con un errore."
