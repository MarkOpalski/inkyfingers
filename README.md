# Field Notes

Short case studies on how systems, interfaces, and organizations hold up when people actually use them. By Mark Opalski.

Live at <https://opalski-field-notes.netlify.app>.

## Where things are

| Path                                 | What                                                      |
| ------------------------------------ | --------------------------------------------------------- |
| `src/data/blog/`                     | Posts, one Markdown file each, named after its slug       |
| `src/pages/about.md`                 | About page                                                |
| `src/config.ts`                      | Site title, description, author, URL, share-image setting |
| `src/styles/global.css`              | Design tokens and type                                    |
| `netlify/edge-functions/guardian.ts` | Bot blocking and security headers (CSP)                   |

## Run locally

Needs Node 22 and pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # type-check, build to dist/, index search with Pagefind
pnpm lint
pnpm format:check
```

## Deploy

Netlify builds and deploys `main` on every push. `main` is protected: changes go through a pull request with one approving review.

## License

Built on [AstroPaper](https://github.com/satnaing/astro-paper) by Sat Naing, MIT licensed. See [LICENSE](LICENSE).
