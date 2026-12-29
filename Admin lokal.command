#!/bin/bash
set -eu
cd "$(dirname "$0")"
if [ ! -s .local/access ]; then echo 'Jalankan Mulai MAXY terlebih dahulu.'; exit 1; fi
if ! grep -qx 'LOCAL_DB=1' .env.local; then echo 'Khusus mode lokal.'; exit 1; fi
echo 'Pengguna lokal editor@localhost.test'
echo 'Tekan Return untuk menyalin kata sandi lokal ke papan klip dan membuka admin. Setelah masuk, salin teks lain untuk menggantinya.'
read -r
tr -d '\n' < .local/access | pbcopy
open http://127.0.0.1:3727/admin
