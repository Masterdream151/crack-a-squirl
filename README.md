# Crack-a-Squirl

A touchscreen whack-a-mole arcade game with unhinged squirrels, paper tickets and a prize counter full of silly hammers.

**Play it here: https://masterdream151.github.io/crack-a-squirl/**

The whole game is one file: `index.html`. Accounts are an optional extra in `firebase.bundle.js`. Open it in any modern browser to play. There is nothing to install or build.

## How to play

- The clock starts at 45 seconds. Squirrels start slow, then get faster and pop up in groups.
- Hits in a row raise the multiplier: x1.5 at 5, x2 at 10, x3 at 15, x5 at 20, x8 at 30. Any missed swing resets it.
- Every 5 hits in a row adds 5 seconds. The clock holds 60 seconds at most, and bonus time stops after 2 minutes of play.
- Don't hit the stuffed squirrel with dynamite strapped to it: it costs 5 seconds, 50 points and the streak.
- About 1 in 8 pop-ups is a fake-out that can't be hit. Leave it alone for +20.
- Any swing that hits nothing costs 10 points. The score can't go below 0.
- Score turns into tickets. **Keep playing** leaves the strip hanging so it grows. **Take tickets** banks it for the prize counter.

## Ranks

| Rank | Score |
| --- | --- |
| S | 9,000+ |
| A+ | 8,000 |
| A | 7,000 |
| B+ | 4,500 |
| B | 2,500 |
| C+ | 1,750 |
| C | 1,000 |
| D | 500 |
| F | under 500 |

Change them in the `RANKS` list in `index.html`.

## Leaderboards

Any round that makes a top 50 asks for a name. **This device** scores stay in the player's browser. **Global** scores live in Cloud Firestore, in a collection called `scores`.

To set up the global board: create a Firebase project, create a Firestore database in production mode, publish the rules in `firestore.rules`, then put the project ID in `firebaseProject` near the top of the script in `index.html`. No keys are needed. To remove a score, delete it from the `scores` collection in the Firebase console.

## Accounts

Players can sign in with Google, email, or as a guest to save their tickets and prizes. Text-message sign-in is built but off: it needs the Firebase project on the Blaze plan, then `phone: true` in `firebase-config.js`. Game Center only works in native Apple apps, so it is not offered here.

After changing `firebase/firebase.js`, run `npm install` and `npm run build:firebase`.

## Sharing

**Send score** opens the phone's share menu with a message and a link. **Share screenshot** sends a picture of the results along with the message. The arrow next to it downloads the picture. Where there is no share menu, the game copies the message or shows the picture to save.

Progress saves in the player's own browser.

## Adding art

Put PNGs in the `art` folder, then add their paths to the `ART` list at the top of the script in `index.html`. See [art/README.md](art/README.md).

## Settings

`CFG`, `HAMMERS` and `SQUIRRELS` sit just below the `ART` list. They control round length, speed, fake-out chance, points, ticket rate and prices.

The "Add my art" screen, which includes free test tickets, is hidden on the public site. Add `#art` to the end of the address to show it.
