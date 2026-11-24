# Math study app

The course material as a study app: lessons, the teacher's homework, worked solutions, and your own progress.
It runs on your computer. Nothing is sent anywhere and nobody else sees what you have done.

## Setup (once)

1. Install **Node.js, version 22 or newer**, from <https://nodejs.org>. Any version the download page offers today is fine. On Windows, keep the default options in the installer.
2. Install Git if you do not have it: <https://git-scm.com/downloads>. On a Mac, running `git` in Terminal offers to install it.
3. Open a terminal (Terminal on a Mac, **Command Prompt** on Windows, not PowerShell, which blocks `npm` by default) and run:

```sh
git clone https://github.com/madmach-course/Madmach.git
cd Madmach
npm install
```

The repo is private, so `git clone` asks you to sign in. On Windows a GitHub login window opens. On a Mac it asks for a
username and password in the terminal: the password is a personal access token, not your GitHub password. Make one at
<https://github.com/settings/tokens> (classic token, `repo` scope) and paste it; the Mac remembers it afterwards.

## Running

```sh
npm run dev
```

The app opens in your browser. Leave the terminal window open while you study; close it, or press `Ctrl+C` there, to stop.
Next time, open a terminal in the `Madmach` folder (`cd Madmach`) and run `npm run dev` again.

## Getting new lessons

When a new lesson is pushed, stop the app (`Ctrl+C` in its terminal), then in the `Madmach` folder run:

```sh
git pull
npm install
npm run dev
```

`npm install` is only needed when the app's dependencies changed, but it is quick and harmless, so run it every time.

## Your progress

Everything you tick is saved in the `progress` folder inside `Madmach`, one file per course. Git ignores that folder:
it never leaves your computer and `git pull` never touches it. To start over in a course, delete that course's file while the app is stopped.
Deleting the `Madmach` folder deletes your progress with it.

## If something fails

- `git pull` complains about local changes: you edited a file in the repo. Run `git checkout .` to discard the edit, then pull again. Your progress is not affected.
- `npm run dev` fails right after a pull: run `npm install` and try again.
- The clone fails on Windows with an error about a file name: tell Almog which file.
