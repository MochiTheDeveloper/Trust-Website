Trust website
=============
Plain HTML + CSS + a tiny script. No build step. Upload the whole folder to any
static host (Vercel, GitHub Pages, Netlify, Cloudflare Pages).

DOWNLOAD BUTTONS
  They link to "TrustSetup.exe" next to index.html. Put the file there when it's ready.

REAL SCREENSHOTS
  Put PNG screenshots of Trust in assets/shots/ with these names. Each one
  automatically replaces the drawn picture on the site (no code changes needed):

    start.png       Trust with the start page open (whole window)      – home hero
    spaces.png      the spaces menu / sidebar with several spaces      – home + features
    guard.png       a Trust Guard warning page                          – home
    passwords.png   the password vault                                  – home + features
    ai.png          Trust AI with a code answer                         – home + features
    protection.png  the shield / protection popup                       – features
    share.png       the "hidden on screen share" curtain                – features
    settings.png    Settings → Appearance                               – features

  Tips: Win+Shift+S, 1600 px wide or more, no personal info visible.
  start.png should be the whole window; the others can be a window or a single panel.

MEMORY CHART
  In index.html find  <div class="ram" data-trust="" data-chrome="" data-edge="">
  and fill in megabytes you measured (Task Manager, same 10 tabs in each browser,
  wait a minute, add up all of each browser's processes). Example:
    data-trust="900" data-chrome="1700" data-edge="1500"
  Leave them empty and the box shows "How Trust saves memory" instead.
