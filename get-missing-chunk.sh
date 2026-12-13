#!/bin/sh
# Downloads the one JS file that the saved Webild page is missing.
# Run from the repo root:  sh get-missing-chunk.sh
curl -fL -o js/062o1ycv_bxyf.js "https://www.webild.io/_next/static/chunks/062o1ycv_bxyf.js" \
  && echo "Done. Now run: npx serve . -l 3000"
