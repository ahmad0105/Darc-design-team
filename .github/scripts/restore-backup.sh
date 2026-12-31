#!/usr/bin/env bash

# ==============================================================================
# DARC Design Team — Database Backup Decryptor & Restoration Tool (DARCGCM1)
# Usage: BACKUP_ENCRYPTION_KEY=... ./restore-backup.sh <backup_file.sql.gz.enc>
# ==============================================================================

set -euo pipefail

ENCRYPTED_FILE="${1:-}"

if [ -z "$ENCRYPTED_FILE" ]; then
  echo "Usage: BACKUP_ENCRYPTION_KEY=<passphrase> $0 <path_to_backup.sql.gz.enc>"
  exit 1
fi

if [ ! -f "$ENCRYPTED_FILE" ]; then
  echo "Error: File not found: $ENCRYPTED_FILE"
  exit 1
fi

# Fail-closed SHA-256 integrity verification (checksum file is mandatory)
CHECKSUM_FILE="${ENCRYPTED_FILE}.sha256"
if [ ! -f "$CHECKSUM_FILE" ]; then
  echo "❌ Refusing to decrypt: mandatory checksum file missing ($CHECKSUM_FILE)."
  exit 1
fi

echo "🔍 Verifying SHA-256 checksum..."
if command -v sha256sum >/dev/null 2>&1; then
  (cd "$(dirname "$ENCRYPTED_FILE")" && sha256sum -c "$(basename "$CHECKSUM_FILE")")
else
  (cd "$(dirname "$ENCRYPTED_FILE")" && shasum -a 256 -c "$(basename "$CHECKSUM_FILE")")
fi
echo "✅ Checksum verified: File is authentic and untampered."

if [ -z "${BACKUP_ENCRYPTION_KEY:-}" ]; then
  read -r -s -p "Enter BACKUP_ENCRYPTION_KEY: " BACKUP_ENCRYPTION_KEY
  echo ""
  export BACKUP_ENCRYPTION_KEY
fi

OUTPUT_FILE="${ENCRYPTED_FILE%.enc}"
SQL_FILE="${OUTPUT_FILE%.gz}"

echo "🔓 Decrypting $ENCRYPTED_FILE with AES-256-GCM (DARCGCM1)..."
ENCRYPTED_FILE="$ENCRYPTED_FILE" OUTPUT_FILE="$OUTPUT_FILE" node -e '
  const fs = require("fs");
  const crypto = require("crypto");
  const raw = fs.readFileSync(process.env.ENCRYPTED_FILE);
  const magic = raw.subarray(0, 8).toString("utf8");
  if (magic !== "DARCGCM1" || raw.length < 52) {
    console.error("ERROR: Unsupported or corrupted backup header (expected DARCGCM1 AES-256-GCM).");
    process.exit(1);
  }
  const salt = raw.subarray(8, 24);
  const iv = raw.subarray(24, 36);
  const tag = raw.subarray(36, 52);
  const ct = raw.subarray(52);
  const key = crypto.pbkdf2Sync(Buffer.from(process.env.BACKUP_ENCRYPTION_KEY, "utf8"), salt, 100000, 32, "sha256");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAAD(Buffer.concat([Buffer.from("DARCGCM1", "utf8"), salt, iv]));
  decipher.setAuthTag(tag);
  const plain = Buffer.concat([decipher.update(ct), decipher.final()]);
  fs.writeFileSync(process.env.OUTPUT_FILE, plain);
'

echo "📦 Decompressing..."
gunzip -k -f "$OUTPUT_FILE"
rm -f "$OUTPUT_FILE"

echo "✨ Success! Decrypted SQL dump ready at: $SQL_FILE"
echo "To restore into Supabase, use PGHOST/PGPORT/PGUSER/PGPASSWORD/PGDATABASE with psql -v ON_ERROR_STOP=1 -f \"$SQL_FILE\""
