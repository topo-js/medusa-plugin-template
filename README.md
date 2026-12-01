# @topo-js/medusa-plugin-template

TODO: what this plugin adds to [Medusa](https://medusajs.com) 2.23+, in one or two lines.

<!-- template:start — delete this section once the plugin is set up -->

## Start a new plugin from this template

1. On GitHub, **Use this template → Create a new repository** in `topo-js`, named `medusa-plugin-<name>`, public.
2. Clone it and replace the placeholder name everywhere:

   ```bash
   NAME=<name>   # e.g. wishlist
   grep -rl 'medusa-plugin-template' --exclude-dir=node_modules --exclude-dir=.git . \
     | xargs sed -i.bak "s/medusa-plugin-template/medusa-plugin-$NAME/g" && find . -name '*.bak' -delete
   ```

3. Fill in the TODOs: `description` and `keywords` in `package.json`, the first line of `AGENTS.md`, this README.
4. `npm install`, then `npm run lint && npm run typecheck && npm run build && npm run test:integration:http` to check the setup.
5. Build the first feature following `AGENTS.md`. Delete the `README.md` of each `src/` folder you fill, and the ones you won't use (keep `src/admin`).
6. Before 1.0.0: publish the first version by hand (`npm publish --access public`), then add the Trusted Publisher on npmjs.com (repository `topo-js/medusa-plugin-<name>`, workflow `release.yml`). From then on, releases go through tags.
7. Delete this section.

<!-- template:end -->

## Install

```bash
npm install @topo-js/medusa-plugin-template
```

```ts
// medusa-config.ts
module.exports = defineConfig({
  // ...
  plugins: [{ resolve: "@topo-js/medusa-plugin-template", options: {} }],
});
```

```bash
npx medusa db:migrate
```

## Options

TODO: plugin options, or remove this section.

## API

TODO: admin and store routes.

## Admin

TODO: admin routes and widgets.

## Workflows

TODO: exported workflows and their hooks.

## Extend

TODO: an example of a project using a hook with `additional_data` (see the brand plugin's "Extend brands").

## Development

```bash
npm install
npm run build                       # medusa plugin:build, into .medusa/server
npm run lint
npm run typecheck
npm run test:unit
npm run test:integration:modules    # needs Postgres, see below
npm run test:integration:http       # needs Postgres and a build
npx medusa plugin:db:generate       # after changing a model
```

The HTTP integration tests boot a bare Medusa app (`integration-tests/app/medusa-config.ts`) that loads the plugin from its build, so run `npm run build` first. Integration tests create their own database with `DB_HOST`, `DB_PORT`, `DB_USERNAME` and `DB_PASSWORD` (default `postgres` on `localhost:5432`).

To try it in a Medusa app while developing, run `npx medusa plugin:publish` here and `npx medusa plugin:add @topo-js/medusa-plugin-template` in the app, then `npm run dev` here to rebuild on change.

## Release

```bash
npm version minor        # or patch / major
git push --follow-tags   # the Release workflow publishes the tag to npm
```

The workflow publishes with npm [Trusted Publishing](https://docs.npmjs.com/trusted-publishers), no token: the package's settings on npmjs.com trust this repository and `release.yml`.

## License

MIT
