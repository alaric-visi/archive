#!/bin/bash
killall git || true
rm -f .git/index.lock
git config core.fsmonitor false
git reset -q 5413e14d2732282b948947934eab9baecb71e238
git add src public netlify astro.config.mjs package.json package-lock.json tailwind.config.js postcss.config.js tsconfig.json tsconfig.app.json tsconfig.node.json README.md stitch-design.html test*.js test*.mjs test*.cjs replace_script*.py inspect-glitch.cjs fix_animations.py .oxlintrc.json .gitignore
git commit -q -m "Restore project and apply updates"
git push -f origin main
