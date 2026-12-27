# Lucky Yasss 🍀

[![Deploy to Netlify](https://github.com/leon-luna-ray/lucky-yasss/actions/workflows/deploy.yml/badge.svg?branch=master)](https://github.com/leon-luna-ray/lucky-yasss/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Flucky-yasss.rayluna.app&label=website)](https://lucky-yasss.rayluna.app/)
[![Last commit](https://img.shields.io/github/last-commit/leon-luna-ray/lucky-yasss/master)](https://github.com/leon-luna-ray/lucky-yasss/commits/master)
[![Node version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fleon-luna-ray%2Flucky-yasss%2Fmaster%2Fpackage.json&query=%24.engines.node&label=node&color=339933)](./package.json)

Refresh if you're lucky! A quick game of chance: 18 emoji cards, one winner.

[🚀 https://lucky-yasss.rayluna.app/](https://lucky-yasss.rayluna.app/)

![Lucky Yasss board with a gold winning card](./docs/images/lucky-yasss.png)

## Features

- **One winner:** flip cards until you find it. The cards are shuffled and a new winner is picked every round.
- **Best score:** your fewest tries, saved in your browser's local storage.
- **Keyboard and screen readers:** Tab moves between cards, Enter flips one, and each result is announced.
- **Light and dark:** follows your device's setting.
- **Reduced motion:** no flips or confetti if your device is set to reduce motion.

## Setup

You need [pnpm](https://pnpm.io/installation) and the Node version in `.nvmrc`.

```sh
nvm install
pnpm install
pnpm dev
```

`pnpm test` runs the game logic tests, and `pnpm build` writes the site to `dist`.

## Technologies

- React
- Vite
- Vitest
- CSS
- Netlify
- GitHub Actions

## Links

- Live site: [https://lucky-yasss.rayluna.app/](https://lucky-yasss.rayluna.app/)
- Backup: [https://lucky-yasss.netlify.app/](https://lucky-yasss.netlify.app/)
- Repo: [https://github.com/leon-luna-ray/lucky-yasss/](https://github.com/leon-luna-ray/lucky-yasss/)

## Contact

Author: Ray Luna

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray/)
- Website: [https://www.rayluna.dev/](https://www.rayluna.dev/)
