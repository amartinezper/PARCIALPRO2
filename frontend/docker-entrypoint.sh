#!/bin/sh
cat <<EOF >/usr/share/nginx/html/env.js
window.__APP_CONFIG__ = {
  VITE_AUTH_API_URL: "${VITE_AUTH_API_URL}",
  VITE_CARWASH_API_URL: "${VITE_CARWASH_API_URL}"
};
EOF
