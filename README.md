# PHPantom

Fast PHP language support powered by [PHPantom](https://github.com/PHPantom-dev/phpantom_lsp), a language server written in Rust with deep type intelligence and built-in knowledge of Laravel, Symfony, WordPress, Drupal, and more. It is ready in seconds, even on large codebases, and indexes in the background so you are never left waiting.

Works in VS Code, Cursor, and other VS Code-based editors. Available on the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=phpantom.phpantom) and [Open VSX](https://open-vsx.org/extension/phpantom/phpantom).

![PHPantom showing hover and completion on a Laravel query](https://raw.githubusercontent.com/PHPantom-dev/phpantom_vsix/master/assets/hover-compleation.png)

## Getting Started

1. Disable the editor's built-in PHP language features: open Extensions, search for `@builtin php`, and disable **PHP Language Features**. Leave **PHP Language Basics** enabled for syntax highlighting.
2. Disable other PHP language servers (Intelephense, Phpactor, PHP Tools) to avoid duplicate results.
3. Open a PHP project. PHPantom downloads and starts the language server automatically.

There is nothing else to set up. Frameworks are recognised from the project itself, and classes are resolved through Composer's autoloader.

## Features

### Code intelligence

- **Completion** that understands types, with automatic imports, smart PHPDoc tags, and array shape keys.
- **Navigation.** Go to definition, declaration, implementation, and type definition, find references, call and type hierarchy, and reference/implementation counts above classes and methods.
- **Hover and signature help**, with PHPDoc rendered as readable Markdown and `@see` references you can click.
- **Inlay hints** for parameter names and inferred closure types, plus semantic highlighting, folding, and smart selection.
- **Deep type inference.** Generics (`@template`), array and object shapes, conditional return types, type aliases, closure parameter inference, and the full PHPStan/Psalm annotation vocabulary. PHP 8.4 and 8.5 features are supported.

### Diagnostics

- **Built-in checks** for undefined and unused variables, unknown classes and members, type errors, wrong argument counts, deprecated usage, and unused imports. The whole project is checked in the background, not just open files.
- **Your existing tools.** PHPStan, PHP_CodeSniffer, PHPMD, and Mago run inside the server when your project uses them, and their findings come with quick fixes.

### Refactoring and formatting

- **Rename** classes, methods, properties, and variables across the project, including references in templates and config files.
- **Code actions.** Extract and inline variables, extract methods, generate constructors, getters, and setters, implement interface methods, generate PHPDoc, fix PSR-4 namespace mismatches, and rewrite code to modern syntax (`match`, arrow functions, simpler null checks).
- **Formatting** with a built-in formatter, or with Laravel Pint, php-cs-fixer, phpcbf, or blade-formatter when the project uses one.

### Frameworks

- **Laravel.** Eloquent relationships, scopes, accessors, casts, and query builder chains are fully typed without ide-helper or a database connection. Container strings, macros, gates and policies, Livewire, and Folio are understood too.
- **Blade.** Syntax highlighting plus completion, hover, navigation, and diagnostics inside `.blade.php` templates, with the editor's HTML completion and Emmet still working in the markup.
- **Symfony.** Services, routes, translation keys, and form fields complete, navigate, and rename across PHP, YAML, and XML. Doctrine entities link to their repositories and mapping files.
- **Twig.** Template names, blocks, filters, functions, and variables complete and navigate, in Symfony projects and any other project that uses Twig. Requires an extension that provides the `twig` language.
- **WordPress, Drupal, Yii 3, and Tempest.** Each gets its own support, such as WordPress hook names, Drupal's `.module` and `.install` files, Yii route and view names, and Tempest view templates.
- **PHPUnit and Pest.** Assertions narrow types, data providers navigate, mocks keep their mocked class, and a class links to its tests.

Support for Twig, YAML, and XML files starts in projects that have a `composer.json`. These files keep their own extensions' highlighting, formatting, and outline.

### Laravel tooling

- **Artisan command runner.** Pick a command, fill in its arguments, and run it in the terminal.
- **Class generation.** Create models, controllers, migrations, and more via `artisan make:*`, from the command palette or by right-clicking a folder.
- **Route list.** A filterable panel of your routes with click-through to the controller method.
- **Model annotations.** Generate `@property` docblocks on Eloquent models from your database schema.
- **Log viewer.** Tails `storage/logs/*.log` with highlighting and clickable stack traces. A status bar item shows when a log has changed.

These tools run your application only when you invoke them. The language server itself never runs your code, and its analysis is purely static.

### Editor conveniences

- **Docblocks continue on Enter**, and lines outdent after single-line `if`/`else`/loop bodies.
- **Sticky Scroll** shows the enclosing function or method.
- **Multi-root workspaces.** Each workspace folder gets its own language server, so every project is analysed against its own dependencies.
- **Projects in a subdirectory.** Set `phpantom.rootDir` when `composer.json` lives in a subfolder such as `api/`.

## Workspace Trust

PHPantom runs in trusted workspaces. The language server only reads your code, but PHPStan, PHP_CodeSniffer, PHPMD, Mago, and external formatters execute code from the project, so they run only because VS Code already trusts the folder. You are not asked a second time.

## Settings

The most common settings are below. Search for `phpantom` in the Settings UI for full descriptions.

| Setting | Default | Description |
| --- | --- | --- |
| `phpantom.rootDir` | `""` | Subdirectory that holds the PHP project (such as `api`), when it is not the workspace folder itself. |
| `phpantom.phpPath` | `""` | PHP executable for artisan commands. Empty uses `php` on `PATH`. |
| `phpantom.inlayHints.parameterNames` | `true` | Parameter name hints at call sites. |
| `phpantom.inlayHints.closureTypes` | `true` | Inferred type hints on closures and arrow functions. |
| `phpantom.serverPath` | `""` | Path to a custom `phpantom_lsp` binary. |
| `phpantom.autoDownload` | `true` | Download the server automatically if it is not found. |
| `phpantom.autoUpdate` | `true` | Check for newer server releases periodically. |
| `phpantom.updateCheckIntervalHours` | `24` | How often to check for updates (1-168 hours). |
| `phpantom.releaseTag` | `"latest"` | Server release to download. |
| `phpantom.trace.server` | `"off"` | Trace communication with the language server. |

Your `files.exclude` and `files.associations` settings are passed to the language server too. Excluded folders stay out of the index, and patterns mapped to `php` are analysed as PHP.

Per-project options (PHP version, diagnostics, external tools, formatting, and more) live in a `.phpantom.toml` file. See the [configuration reference](https://phpantom-dev.github.io/phpantom_lsp/configuration/).

## Commands

All commands are in the command palette under **PHPantom:**.

| Command | Description |
| --- | --- |
| Restart Language Server | Restart the server, applying any downloaded update. |
| Show Output | Open the PHPantom output channel. |
| Show Server Version | Show the running server version. |
| Check for Server Update | Check for a newer server release. |
| Clear Downloaded Language Server | Remove cached server binaries. |
| Toggle Inlay Hints | Show or hide all PHPantom inlay hints at once. |
| Show Logs | Open the log viewer. |
| Run Artisan Command | Pick and run an artisan command. |
| New Laravel Class... | Generate a class via `artisan make:*`. |
| Show Route List | Open the route list panel. |
| Generate Model Annotations | Write `@property` docblocks from the database schema. |
| Regenerate Model Annotations | Refresh existing annotations without prompting. |

## Language Server Binary

The extension looks for a server binary in this order: the `phpantom.serverPath` setting, `phpantom_lsp` on `PATH`, a previously downloaded binary, and finally a fresh download from [GitHub Releases](https://github.com/PHPantom-dev/phpantom_lsp/releases). Updates are downloaded in the background and take effect the next time the server restarts.

If the download fails or your platform has no prebuilt binary, check the **PHPantom: Show Output** channel for details. Then download or build one yourself (`cargo install phpantom_lsp`) and set `phpantom.serverPath`.

## Learn More

- [PHPantom documentation](https://phpantom-dev.github.io/phpantom_lsp/): features, configuration, and a comparison with other PHP tools
- [Server changelog](https://github.com/PHPantom-dev/phpantom_lsp/blob/main/docs/CHANGELOG.md): what is new in type intelligence, diagnostics, and frameworks
- [Report an extension issue](https://github.com/PHPantom-dev/phpantom_vsix/issues)

## License

[MIT](LICENSE)
