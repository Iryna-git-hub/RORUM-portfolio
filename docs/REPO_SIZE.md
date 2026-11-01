# Repository size — options and decision

Measured on 2026-11-01 at commit `02bbf84` (sizes are uncompressed blob sizes, all branches).

## Where the size is

| Part | Size |
|---|---|
| Everything git stores (all versions of all files) | **665 MB** |
| — files in the current commit | 551 MB |
| — files that exist only in history (deleted or older versions) | 114 MB |

Current commit, by folder:

| Folder | Size | Files |
|---|---|---|
| `public/images/` (mostly 2–5 MB PNGs) | 471 MB | 250 |
| `tests/visual.spec.ts-snapshots/` | 56 MB | 60 |
| `public/videos/` (`home-hero.mp4` is 44 MB) | 47 MB | 3 |
| all source code, scripts, docs | ~4 MB | — |

History-only, by folder: `public/images/` 40 MB, visual snapshots 29 MB, older code and docs ~45 MB.

Without the three media folders, the whole history would be about **48 MB**.

## Why this is not just a history problem

- 203 of the 253 image and video files (483 MB) are still referenced by source code:
  `lib/galleryImages.ts`, `lib/cateringMenu.ts`, `lib/data.ts` and a few pages. These are the
  hard-coded fallbacks that T-14…T-17 remove, since Sanity is the content source.
- 50 images (35 MB) are referenced nowhere in `app/`, `components/`, `lib/`, `sanity/`, `shared/`
  (string search for each `/images/...` path; no dynamically built image paths were found).
- The visual snapshots are Windows-only (`*-chromium-win32.png`), are not run in CI, and are
  regenerated with `npm run test:visual:update`.

Rewriting history now would remove only ~114 MB, and the history would have to be rewritten
again after the images are deleted. A history rewrite changes every commit id and needs a force
push, so it should happen **once**.

## Options

| Option | Effect | Cost / risk |
|---|---|---|
| A. Do nothing yet | — | Clones stay ~665 MB for now. |
| B. Delete the 50 unused images now | Current checkout −35 MB; history unchanged | Low. Check the pages in the browser first. |
| C. Compress the PNGs (WebP/JPEG) | Current checkout −~400 MB; history grows | Wasted effort if the images are deleted after T-17. |
| D. Rewrite history with `git filter-repo` | Repo ~48 MB | Force push; every clone must be re-cloned. Only useful after the images are gone from the current code. |
| E. Git LFS | Moves media out of git objects | GitHub LFS free quota (storage and bandwidth) is small; adds tooling. Not recommended. |

## Decision (2026-11-01)

**Option A — do nothing now.** Revisit after T-17, following the recommendation below.

## Recommendation

1. Now: A (optionally B).
2. Finish T-14…T-17, so no code references `public/images/` or the hard-coded video.
3. Delete `public/images/` and `public/videos/` in a normal commit; decide whether to keep visual
   snapshots in git (or add `tests/visual.spec.ts-snapshots/` to `.gitignore`).
4. Then run the history rewrite below once.

## History rewrite — commands (owner runs these)

Before you start: all work is pushed, no open pull requests you still need, nobody else is pushing.
Replace `<repo-url>` with the GitHub URL of the repository.

```bash
# 0. Install the tool (once). It is a single Python script.
pip install git-filter-repo

# 1. Backup: a full copy of the repository as it is now. Keep it until you are sure.
git clone --mirror <repo-url> rorum-backup.git

# 2. Work in a fresh clone (filter-repo refuses to run in a used clone).
git clone --no-local <repo-url> rorum-clean
cd rorum-clean
git fetch origin '+refs/heads/*:refs/heads/*'   # local copies of all branches

# 3. Remove the folders from every commit of every branch.
git filter-repo \
  --path public/images \
  --path public/videos \
  --path tests/visual.spec.ts-snapshots \
  --invert-paths

# 4. Check: size, and that the code is all there.
git count-objects -vH
git log --oneline | head

# 5. filter-repo removes the 'origin' remote on purpose. Add it back and force push.
git remote add origin <repo-url>
git push origin --force --all
git push origin --force --tags
```

After the push:

- Every other clone (other computers, old folders) must be deleted and cloned again. Pulling into
  an old clone would bring the removed files back.
- Vercel needs nothing special; trigger a redeploy to confirm the build still works.
- GitHub may keep the old objects for a while (for example through old pull request refs), so the
  size shown on GitHub can drop later than the size of a new clone.
