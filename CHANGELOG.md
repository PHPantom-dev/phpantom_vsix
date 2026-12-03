# Changelog

All notable changes to the PHPantom VS Code extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added

- **Copy Reference.** "PHPantom: Copy Reference" copies the fully qualified reference of the symbol under the cursor, the way PhpStorm does: `\App\User`, `\App\User::save()`, `\App\User::$name`, `\App\User::MAX`, `\App\helper()`. On a usage it copies what the usage resolves to. Elsewhere it copies the file's relative path and line, such as `app/User.php:42`. It is in the editor's context menu and on `Ctrl+Alt+Shift+C` (`Cmd+Alt+Shift+C` on macOS) in PHP and Blade files. Requires a language server newer than 1.0.0; an older one copies the path and line. Contributed by @tim-bezhashvyly.
- **Twig, YAML, and XML files.** Template names, routes, translation keys, services, and PHP classes now complete, navigate, list their references, and rename from inside Twig templates and YAML and XML configuration, not only from PHP. These files keep their own extensions' formatting, highlighting, and outline. Twig needs an extension that provides the `twig` language, and the language server only starts for these files in a project with a `composer.json`. Requires a language server newer than 0.11.1.
- **PHPantom's inlay hints can be turned off.** `phpantom.inlayHints.parameterNames` controls hints like `needle:` before call arguments (and the `&` marker on by-reference arguments), and `phpantom.inlayHints.closureTypes` controls inferred types like `: Response` on closures. "PHPantom: Toggle Inlay Hints" flips both at once. Changes show in open editors right away. Unlike `editor.inlayHints.enabled`, these settings leave other extensions' hints alone. A hint kind switched off in the project's `.phpantom.toml` stays off whatever these settings say. Requires a language server newer than 0.11.1.

## [0.6.3] - 2026-10-26

### Fixed

- **References and implementations lenses open again.** Clicking an "N references" or "N implementations" lens above a class or method now opens the references peek view instead of failing with "argument does not match one of these constraints".

## [0.6.2] - 2026-10-18

### Added

- **Your `files.exclude` and `files.associations` settings now shape the index.** Folders you hide in the explorer are no longer indexed, and a pattern you have mapped to `php` (Drupal's `*.module`, say) is picked up as PHP source, without restating either list in `.phpantom.toml`. Each workspace folder's own settings are read, so a multi-root workspace can hide different things in different projects. Changing either setting is sent to the running server, though reconciling an index already built under the old settings needs a server restart ("PHPantom: Restart Language Server"). Two kinds of entry are skipped because the language server has no equivalent for them: a `files.exclude` entry with a `"when"` clause (it depends on which sibling files exist, and hiding real source on a guess is worse than indexing it), and a `files.associations` pattern that is not a plain extension, such as `Jenkinsfile` or `*.blade.php`. Put those in `.phpantom.toml` instead. Requires language server 0.11.0 or newer; older servers ignore the settings as before.
- **PHP projects in a subdirectory.** When your PHP project does not sit at the top of the repository (say `composer.json` lives in `api/`), set `phpantom.rootDir` to that subdirectory and the language server treats it as the project root, as if you had opened it on its own. PHP files outside it get no language features. In a multi-root workspace each folder reads its own setting, and changing it restarts the language server. Contributed by [@adjsky](https://github.com/adjsky).

## [0.6.1] - 2026-08-25

### Fixed

- **Second and later language servers start again.** Opening a PHP file in another workspace folder, or an untitled PHP buffer, no longer fails with "command 'phpantom.navigateToPrototype' already exists". Server-provided commands are now shared between servers and run against the project holding the active editor. A server that fails to start is also shut down properly instead of leaving a stray process behind.

## [0.6.0] - 2026-07-20

### Added

- Log viewer panel that tails `storage/logs/*.log` with log-level highlighting and click-through navigation from stack-trace frames to the referenced file and line. A status bar item opens it and shows a subtle dot when a log changes since it was last viewed.
- Run Artisan Command palette entry. It lists the application's artisan commands with their descriptions, prompts for the arguments and options each command declares, and runs the result in the integrated terminal. The command list is cached per workspace with a refresh entry, and a `phpantom.phpPath` setting selects the PHP executable used to run it.
- New Laravel Class generation. Pick a class kind (model, controller, request, migration, job, and more), type a name, and toggle the common `make:*` flags in the picker, and PHPantom generates the file via the matching `artisan make:*` command and opens it in the editor. It is available from the command palette and by right-clicking a folder in the explorer, where the namespace is pre-filled from the folder's PSR-4 mapping. When artisan cannot boot (no PHP, a broken checkout), the common kinds fall back to a bundled template written straight to disk.
- Route list panel. It lists the application's routes (method, URI, name, action) sourced from `artisan route:list`, with a filter box that matches across all four columns and click-through from a route's action to the controller method that handles it. The panel re-sources routes when your route files change, and a refresh entry re-runs the command on demand.
- Generate Model Annotations palette entry. It boots the Laravel application once to read each Eloquent model's column types from the live database connection, then writes them as `@property` docblocks on the model class so column access is fully typed. Model `$casts` are respected (a `datetime` cast becomes a Carbon type, a `bool` cast becomes `bool`), it prompts before overwriting hand-written annotations, and a Regenerate variant refreshes them after migrations run. The boot happens only when you ask for it; the language server stays purely static.
- Richer PHPDoc hover rendering. Multi-paragraph descriptions keep their paragraph breaks, inline `{@code ...}` tags render as inline code, and `@see` references become clickable links that jump to the referenced class, method, or function (or open a URL).

### Security

- Updated the bundled ZIP extraction library to a release that fixes a memory-exhaustion vulnerability triggered by crafted archives during server download.

## [0.5.0] - 2026-06-03

### Added

- Blade templates (`.blade.php`) are recognised as their own language with syntax highlighting, `{{-- --}}` comment toggling, and PHPantom completion, diagnostics, and navigation. The markup is treated as an embedded document, so VS Code's built-in HTML tag/attribute completion, Emmet, and `<style>`/`<script>` handling stay active alongside PHPantom inside Blade files.
- Docblock comment continuation on Enter and outdent after single-line control-flow statements.
- Support for Windows on ARM64

### Fixed

- Multi-root workspaces now run a separate language server per workspace folder, so files in the second and later folders get correct completion, diagnostics, and navigation instead of being resolved against the first folder's project.

### Changed

- Extension is now published under the official PHPantom publisher.
- Repository links point to the PHPantom-dev GitHub organization.
- README rewritten for marketplace presentation.

## [0.3.1] - 2026-05-15

### Added

- PHP outline augmentation so named functions and methods can appear in Sticky Scroll.

## [0.3.0]

### Added

- PHPantom status bar item for server state and output-channel access.
- `PHPantom: Show Server Version` command.
- Startup summary in the PHPantom output channel.
- Prompt before restarting after a downloaded server update.
- Information message when binary resolution settings restart the language server.

### Changed

- Renamed the manual server update command to `PHPantom: Check for Server Update`.

## [0.2.1]

### Fixed

- Serialized language server lifecycle operations to prevent duplicate `phpantom_lsp` processes during overlapping startup, restart, and update checks.
- Added a restart fallback that terminates `phpantom_lsp` if it does not exit after a graceful stop timeout.
- Restart the server automatically when binary resolution settings such as `phpantom.serverPath` change.

## [0.2.0]

### Added

- Background checks for newer PHPantom language server releases when using `phpantom.releaseTag = "latest"`.
- Automatic restart after a newer downloaded server is cached.
- `phpantom.autoUpdate` and `phpantom.updateCheckIntervalHours` settings.

## [0.1.0]

### Added

- Dedicated VS Code/Cursor extension for PHPantom.
- Automatic `phpantom_lsp` discovery via `phpantom.serverPath`, PATH, local cache, and GitHub Releases download.
- Commands for restart, output, forced download, and clearing cached binaries.
