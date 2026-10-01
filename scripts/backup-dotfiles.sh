#!/bin/sh
# Box never uploads files or folders whose names start with a dot.
# This packs every dot file in the project (including inside node_modules)
# into one ordinary file, dotfiles-backup.tar, which Box does upload.
# It runs automatically after every git commit and every npm install.
# To restore after a reinstall, run this inside site/   tar -xf dotfiles-backup.tar
cd "$(dirname "$0")/.." || exit 0
COPYFILE_DISABLE=1
export COPYFILE_DISABLE
find . \( -path ./node_modules/.vite -o -path ./node_modules/.astro -o -path ./.astro \) -prune \
  -o -name '.*' ! -name '.' ! -name '.DS_Store' -print0 -prune \
  | tar --null -cf dotfiles-backup.tar.part -T - 2>/dev/null \
  && mv -f dotfiles-backup.tar.part dotfiles-backup.tar
exit 0
