## Development

This project uses [Bun](https://bun.sh/) for TypeScript development, which simplifies the setup process compared to traditional Node.js + TypeScript configurations.

### Setup

1. Install Bun 1.3.13, the version package.json's packageManager pins and CI builds with
2. Clone this repository
3. Run `bun install` to install dependencies
4. Run `bun run verify` to check and build the plugin
5. Create a symlink to the Obsidian plugins directory

IMPORTANT: The symlink name must match the manifest ID (`open-or-create-file-command`), not the repository name.

If you have the plugin installed from the Community Plugins store, remove it first:

```bash
rm -rf /path/to/vault/.obsidian/plugins/open-or-create-file-command
```

Then create the symlink with the correct name:

```bash
ln -sfh /Users/ilya/Code/obsidian-open-or-create-file /path/to/vault/.obsidian/plugins/open-or-create-file-command
```

Flags:

- `-s` creates a symbolic link
- `-f` overwrites the destination if it already exists
- `-h` prevents following an existing symlink at the destination (avoids creating a nested symlink inside the linked directory)

Example:

```bash
ln -sfh /Users/ilya/Code/obsidian-open-or-create-file /Users/ilya/ObsidianVault23/Personal/.obsidian/plugins/open-or-create-file-command
```

Why this matters: The symlink name must match the `id` field in manifest.json. This ensures that:

- Plugin settings are saved/loaded from the correct location
- Obsidian Sync syncs settings to the correct directory
- The plugin functions correctly in development

## Checks

`bun run verify` runs every check CI runs, then bundles main.js:

- `bun run typecheck`: TypeScript, with no emit
- `bun run test:coverage`: the tests, then the coverage gate, which fails on any function no test runs and any file under 80 percent of lines
- `bun run lint`: ESLint, with no warnings allowed
- `bun run lint:fallow`: fallow's unused code, complexity, duplication and security checks, configured in .fallowrc.jsonc
- `bun run format`: Prettier, which rewrites files, so CI leaves it out
- `bun run build`: the bundle only

`bun run report` writes the code health report to reports/. CI runs it beside the build, and its findings never fail a run.

## Code Conventions

- [Maintainability rules](rules/maintainability_rules.md) - Function, file and directory size, structure and logging
- [Unit test rules](rules/unit_test_rules.md) - Test cases, naming, structure, mocking and builders
