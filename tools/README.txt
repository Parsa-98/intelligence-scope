STUDIO
======

A small editor for this site that runs on your own machine. Nothing is sent
anywhere. It reads and writes the same files Astro reads, so the preview and
the published site both come from the same place they always did.

TO START IT
  Windows   double-click studio.bat
  Mac       double-click studio.command
  Either    in a terminal:  node tools/studio.mjs

  On a Mac, the first time you double-click, the system may refuse because the
  file did not come from the App Store. Right-click it, choose Open, then Open
  again. You only do that once.

  Then open http://localhost:4400

  Keep npm run dev running in another terminal, so localhost:4321 shows your
  changes as you save them.

WHAT IT DOES
  Add articles        One box that takes both. Drop the zip packages, loose .md
                      files, or a mix, as many at once as you like.

                      A zip carries its own answers, so it just goes in: the
                      article to the right folder, the pictures where the
                      article expects them. Anything in the zip that does not
                      belong to the site is listed as ignored rather than
                      quietly dropped.

                      A .md file usually says which section it belongs to in
                      its own settings, and Studio reads that. When it does not
                      say, the row turns amber and you pick from a dropdown
                      before anything is written.

                      The file name becomes the web address. So sending an
                      updated copy of an article replaces the original in place
                      rather than making a second copy at a new address. The
                      row says "replaces" when that is what will happen.

  Write one           Start from a blank template, choose the section, and it files it
                      in the right folder with the right settings. If the file
                      already has a settings block, that is kept as written and
                      only the lines that decide where it belongs are set.

  Edit an article     Title, description, dates, keywords, the takeaways box,
                      the questions and the body, each in its own field. The
                      body is plain markdown.

  Checks              The same house rules the audit scripts enforce, shown
                      while you write: description length, em dashes, missing
                      takeaways, too many links, a chart that points at a file
                      that is not there.

  Guide               A plain language walkthrough of everything in here,
                      built into the tool. Top right.

  Going live          The one field you must change when your own domain
                      starts working, plus the full list of what has to happen
                      and in what order. Top right.

  Pictures            In an article's Settings tab you can upload a picture,
                      choose one already in the site, or clear it. A preview
                      shows underneath so a broken address is obvious.

  Preview             Top right, with a dot beside it. Green means your site is
                      running at localhost:4321. Grey means it is not, and
                      clicking it opens a screen with a Start button. Studio
                      runs npm run dev for you and shows what it printed, so a
                      failure appears on screen rather than in a black window
                      you have to know to read.

                      Closing Studio does not stop the preview. Astro's dev
                      server keeps running on its own, and Studio finds it again
                      next time it starts. Stop it from the Preview screen.

  Refresh             Re-reads the folder. Studio loads the article list once
                      when it starts, so if you change a file in VS Code or in
                      File Explorer, press this. It only reads, never writes.

  Publish             Runs the three git commands and shows you exactly what
                      they printed.

  Remove              Moves an article to a _removed folder. It does not delete
                      anything, so a mistake is one drag away from undone.

TWO FILES
  tools/studio.mjs    the server. Plain Node, no packages to install.
  tools/studio.html   the page you look at.

SAFETY
  It will only ever write to .md files inside src/pages. It cannot touch
  anything else in the project, and it is not reachable from the internet.

IF SOMETHING LOOKS WRONG
  Press Reload in the top left of the list. If the article list is empty,
  check that the window you started it from is still open.

IF THE BROWSER SAYS THE SITE CANNOT BE REACHED
  localhost:4400 is not a website. It is this program, running on your own
  machine. If the program is not running, there is nothing at that address and
  the browser says it cannot be reached. That is the whole of it.

  So the fix is always the same: start it again, and read the black window.

  Double-click studio.bat on Windows, or studio.command on a Mac. The window
  now checks things before it starts and says in plain words what is wrong,
  rather than failing quietly. The browser opens by itself once the program is
  actually ready, so if the window is up and the browser is not, wait a second
  and go to http://localhost:4400 yourself.

  The four things that go wrong, in the order they happen:

    You closed the black window          Studio stops with it. Start it again.
    The window opened and shut instantly Node is missing. Get it from
                                         nodejs.org, the button marked LTS,
                                         then open a NEW window.
    "cannot find the site"               studio.bat is not in my-site, or the
                                         update landed in a folder inside it.
    "already running"                    An older window is still holding the
                                         port. It opens that one for you.

  If none of that lands, double-click CHECK-STUDIO.bat. It writes a file called
  studio-check.txt to your Desktop with the answer in it. It only looks, it
  changes nothing.
