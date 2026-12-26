# Alembic

The Alchemist’s Garden

Make two exact mixtures using six different ingredients from a shelf of seven. Drops alternate between A and B. The first reaction on each drop sends one point to the other vessel after the local chain.

![Alembic on a phone, from the title screen to a live challenge](docs/mobile.webp)

## Playing

The gold label and open socket mark the next vessel. Each drop fills a socket with its ingredient. Follow the arrow between the flasks to see which way the last spark crossed. The five gauges show the current levels, with a black line at each target. Read the numbers underneath for an exact comparison.

Tap an ingredient to commit it. The shelf shows the outgoing spark. Notebook shows the committed reaction chain. A full vessel can still receive a spark. A challenge round allows two submissions. Restarting early forfeits the round. Practice covers one submission with undo.

The outlined vessel receives the next drop. Ingredient labels show the axes they change. The arrow names the other cup and the spark it will receive. Used ingredients keep their shelf positions in challenges.

After a missed first pair, compare both final mixtures. Positive differences show an excess, negative differences show a shortage, and a check mark means an exact match. **Study last drop** shows the committed changes in order. **Begin try 2** resets the vessels and keeps the first recipe in Notebook. You can leave and return during the review.

Choose **Learn to play** for a worked example or **Practice** for two shorter positions with undo. **Casebook** holds 24 challenges with separate saves. Filter by **Unsolved** or **Solved** to find a case. The case button resumes your current challenge or suggests an unsolved case after a win. Committed challenge moves are final. Retrying keeps earlier wins.

The game records progress under `alembic:edition-v` in the current browser. If storage is blocked, progress lasts for the open tab. **Playtest record** exports up to 100 ended or restarted attempts as Edition V JSON, including any optional ratings. Guided and practice games stay out of the export. Nothing is sent to a server.

On a first visit, **Learn to play** comes first. In portrait play, the turn counter shares the navigation bar. Browser Back can dismiss an open panel. For the mobile regression checks see [Phone checks](docs/phone-checks.md).

## Running it

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |

Anything merged into `main` is tested, built and published at <https://hamorjoshua.github.io/Alembic/>.

## Checking a build

1. Serve the production build with `npm run preview` and open it on localhost. Service workers also work over HTTPS. Wait for the first installation.
2. Start the guide, reload partway through and complete it. Try undo in practice. A practice win should leave the challenge count unchanged.
3. At the end of the guide, check how the last drop in B changes A. In a challenge, miss once and inspect the first submission in Notebook.
4. Play a challenge, go offline and reload. The same position should return. Reconnect before testing an update.

## Source

- `src/main.ts` starts the app and handles navigation and input. `src/board.ts` draws the position, reference panels, history and results. `src/vessels.ts` draws the flasks, spark and gauges from the reaction log.
- `src/rules.ts` applies checked actions to immutable positions. `src/catalog.ts` and `src/content.ts` contain the game tables and fixed scenarios.
- `src/save.ts` checks saved command histories and stores local progress. `src/solutions.test.ts` contains spoilers and stays out of the browser bundle.
- [The shared frame](src/frame/README.md) handles installation, offline caches, updates and safe areas.
- `src/style.css` handles the responsive layout. `src/theme.css` styles the board. The cover painting and illustrated sheet in `src/art/` are original AI-generated artwork depicting a botanical workshop and sixteen ingredient illustrations. `src/icons.ts` maps the illustrations to their positions and provides the navigation icons.
- The install icons and launch screens in `public/` use the design in `src/art/emblem.svg`. Fraunces and DM Sans are bundled locally with their SIL Open Font Licenses in [src/fonts](src/fonts/). All game assets are available offline after the first install.
