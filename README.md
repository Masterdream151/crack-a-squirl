# Crack-a-Squirl

A touchscreen whack-a-mole arcade game with unhinged squirrels, paper tickets and a prize counter full of silly hammers.

**Play it here: https://masterdream151.github.io/crack-a-squirl/**

The whole game is one file: `index.html`. Open it in any modern browser to play. There is nothing to install or build.

## How to play

- Each round lasts 45 seconds. Squirrels start slow, then get faster and pop up in groups.
- Streaks raise each whack from +10 to +50. Swinging at nothing resets the streak.
- About 1 in 8 pop-ups is a fake-out that can't be hit. Leave it alone for +20.
- Any swing that hits nothing costs 10 points. The score can't go below 0.
- Score turns into tickets. **Keep playing** leaves the strip hanging so it grows. **Take tickets** banks it for the prize counter.

Progress saves in the player's own browser.

## Adding art

Put PNGs in the `art` folder, then add their paths to the `ART` list at the top of the script in `index.html`. See [art/README.md](art/README.md).

## Settings

`CFG`, `HAMMERS` and `SQUIRRELS` sit just below the `ART` list. They control round length, speed, fake-out chance, points, ticket rate and prices.

The "Add my art" screen, which includes free test tickets, is hidden on the public site. Add `#art` to the end of the address to show it.
