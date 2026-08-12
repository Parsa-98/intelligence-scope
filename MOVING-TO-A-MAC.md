# Moving your work to the Mac

## First, the thing that is not changing

Your website is hosted by Netlify, and that does not move. Your live site keeps
running the whole time. Visitors notice nothing. Your address, your articles,
your contact form, all untouched.

What moves is your **working copy**, the folder you edit in. And because every
version of it is already stored on GitHub, you are not really transferring
anything. You are downloading it again on the other machine.

Nothing here is risky. If the Mac setup goes wrong, your Windows laptop still
works exactly as it did.

---

## Part 1, on the Windows laptop, before you touch the Mac

### Step 1. Make sure nothing is left behind

Open Studio and press **Publish**. If it says nothing has changed, good, you are
already safe. If it publishes something, also good, that was work that only
existed on this laptop.

Do not skip this. Anything you have not published exists in one place only.

### Step 2. Check the Remove folder

Look in your `my-site` folder for one called `_removed`. If it is there, it has
articles you took off the site. Those stay on this laptop.

If you want any of them, put the file back into the right folder under
`src/pages` and publish. If you do not want them, do nothing.

### Step 3. Stop sending the whole world to GitHub

Your project has no `.gitignore`, which means every publish has probably been
uploading the `node_modules` folder as well. That folder holds thousands of
installed files, it is enormous, and it does not need to be there because any
machine can rebuild it in a minute.

This is worth fixing before you download on the Mac, or the download will be
very slow.

The zip that came with this guide includes the `.gitignore` file. Once you have
put it in place, open a terminal in `my-site` and run these three, one at a time:

    git rm -r --cached node_modules dist .astro

    git add -A

    git commit -m "Stop tracking installed packages and build output"

Then publish as normal.

The first command sounds alarming and is not. `--cached` means "stop tracking
these in git". The files stay on your disk and your site keeps working. You are
telling git to forget them, not deleting them.

---

## Part 2, on the Mac

### Step 4. Install the two things it needs

**Node**, which runs the site. Go to nodejs.org, download the version marked
LTS, open it, click through. To check it worked, open Terminal, from
Applications then Utilities, and type:

    node -v

A number appears. That is all you need.

**Git**, which talks to GitHub. Type this in the same window:

    git --version

If it prints a number, you already have it. If a box appears offering to
install developer tools, click Install and wait.

### Step 5. Download your site

In Terminal, one line at a time:

    cd ~/Documents

    git clone https://github.com/Parsa-98/intelligence-scope.git my-site

    cd my-site

    npm install

The clone brings down every article, picture and setting. The install rebuilds
the packages. Give it a minute.

The first time you clone, GitHub asks who you are. Use your GitHub username,
and for the password use a **personal access token**, not your account
password. GitHub stopped accepting account passwords for this. If you do not
have a token, make one at github.com under Settings, Developer settings,
Personal access tokens, and give it repository access.

### Step 6. Check it works

    npm run dev

Open `localhost:4321` in your browser. Your site should be there, all of it.

### Step 7. Start Studio

The `.bat` files are Windows only and do nothing on a Mac. Use these instead,
both included:

- **dev.command** starts the preview
- **studio.command** starts the editor

Double-click either one. The first time, macOS may say it cannot be opened
because it is from an unidentified developer. Right-click the file, choose
**Open**, then **Open** again in the box. You only do this once per file.

If that does not work, in Terminal inside `my-site`:

    chmod +x studio.command dev.command

Then double-clicking works from then on.

---

## Part 3, the daily routine on a Mac

Exactly the same as before, with two windows open.

1. Double-click **dev.command**. Leave it running.
2. Double-click **studio.command**. Your browser opens at localhost:4400.
3. Work.
4. Press **Publish** in Studio.

The commands underneath are identical. Terminal on a Mac and PowerShell on
Windows run `npm` and `git` the same way. The only differences are how you open
a terminal, and that Mac uses forward slashes in paths.

| | Windows | Mac |
|---|---|---|
| Open a terminal in the folder | Right-click the folder, Open in Terminal | Right-click the folder, New Terminal at Folder |
| Start the preview | `npm run dev` | `npm run dev` |
| Start Studio | double-click `studio.bat` | double-click `studio.command` |
| Publish | Studio's Publish button | Studio's Publish button |
| Your folder | `C:\Users\parsa\Documents\my-site` | `/Users/yourname/Documents/my-site` |

---

## Using both laptops

You can. They both talk to the same GitHub repository, which keeps them in step.
One rule: **before you start work, get the other machine's changes first.**

In a terminal in `my-site`:

    git pull

Then work as normal. If you forget, git will refuse to publish and tell you to
pull first, which is annoying but is git protecting you from overwriting
yourself.

If you would rather not think about it, use one laptop for the site and leave
the other alone.

---

## What did not come across

**node_modules** was not downloaded, on purpose. `npm install` rebuilt it.

**The `_removed` folder** stays on the old laptop. Nothing on your live site
depends on it.

**Your GitHub login** is per machine. You sign in once on the Mac.

**Netlify** needs nothing from you. It watches GitHub, not your laptop, so it
never knew which machine you were using.

---

## If something goes wrong

**"command not found: npm"** on the Mac means Node did not install, or the
Terminal window was open before you installed it. Close the window, open a new
one, try again.

**The clone asks for a password and rejects it.** It wants a personal access
token, not your GitHub password. See step 5.

**`npm run dev` fails after cloning.** You are probably not inside the folder.
Type `cd ~/Documents/my-site` first, then try again.

**The site looks broken on the Mac but fine on Windows.** Run `npm install`
again. A half-finished install is the usual cause.

**Publish fails saying the remote has changes.** Run `git pull`, then publish
again. The other laptop got there first.
