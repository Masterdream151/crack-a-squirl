# Crack-a-Squirl

A touchscreen whack-a-mole arcade game with unhinged squirrels, paper tickets and a prize counter full of silly hammers.

**Play it here: https://masterdream151.github.io/crack-a-squirl/**

The whole game is one file: `index.html`. Open it in any modern browser to play. There is nothing to install or build.

## How to play

- The clock starts at 45 seconds. Squirrels start slow, then get faster and pop up in groups.
- Hits in a row raise the multiplier: x1.5 at 5, x2 at 10, x3 at 15, x5 at 20, x8 at 30. Any missed swing resets it.
- Every 5 hits in a row adds 5 seconds. The clock holds 60 seconds at most, and bonus time stops after 2 minutes of play.
- Don't hit the stuffed squirrel with dynamite strapped to it: it costs 5 seconds, 50 points and the streak.
- About 1 in 8 pop-ups is a fake-out that can't be hit. Leave it alone for +20.
- Any swing that hits nothing costs 10 points. The score can't go below 0.
- Score turns into tickets. **Keep playing** leaves the strip hanging so it grows. **Take tickets** banks it for the prize counter.

**Send score** opens the phone's share menu with the score and a link to the game. Where there is no share menu, it copies the message instead.

Progress saves in the player's own browser.

## Adding art

Put PNGs in the `art` folder, then add their paths to the `ART` list at the top of the script in `index.html`. See [art/README.md](art/README.md).

## Settings

`CFG`, `HAMMERS` and `SQUIRRELS` sit just below the `ART` list. They control round length, speed, fake-out chance, points, ticket rate and prices.

The "Add my art" screen, which includes free test tickets, is hidden on the public site. Add `#art` to the end of the address to show it.
