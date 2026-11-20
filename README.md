# Chaupal — Ancient Games of India

Six of India’s oldest games, rebuilt for the browser and played against the computer:

| Game | Also known as | Earliest record |
| --- | --- | --- |
| Chaturanga | The ancestor of chess | c. 600 CE |
| Gyan Chaupar | The game of knowledge, later Snakes and Ladders | Boards survive from the 1700s |
| Chausar | Pachisi’s sibling, played with long pasa dice | Royal courts, 1500s |
| Ashta Chamma | Chowka Bara, Daayakattam | Folk game, centuries old |
| Pallanguzhi | A mancala game | Folk game, centuries old |
| Aadu Puli Aattam | Goats and Tigers | Folk game, centuries old |

Each game has Easy, Normal and Hard levels and earns up to three stars.

## Look and feel

Lamp-lit dark theme with SVG material filters (wood, cloth, paper, stone, chalk, brass),
standing lathe-turned 3D pieces, and canvas effects: drifting gold dust, capture sparks,
landing dust, banners and a marigold-petal shower on wins.

## Run locally

No build step. Serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. The site works offline after the first visit (service worker).

Live: https://ateetgogineni.github.io/chaupal/

## Structure

- `index.html`, `css/style.css`: page shell and styles
- `js/main.js`: hall, game dialog, play screen, stars
- `js/art.js`: all SVG art (materials, pieces, card and hero scenes)
- `js/fx.js`: particle effects, banners, floating text
- `js/lib.js`: DOM, sound and animation helpers
- `js/games/*.js`: one module per game (rules, board and computer player)
