import * as vscode from "vscode";

/**
 * "PHPantom: Copy Reference" copies what PhpStorm's Copy Reference copies:
 * the fully qualified reference of the symbol under the cursor
 * (`\App\User::save()`), asked of the language server, or the file's
 * relative path and line (`app/User.php:42`) when the cursor is on no
 * symbol or the server is too old to answer.
 */

const copyReferenceCommand = "phpantom.copyReference";
const symbolReferenceCommand = "phpantom.symbolReference";
const statusMessageTimeout = 3000;

export function registerCopyReferenceCommand(context: vscode.ExtensionContext): void {
    context.subscriptions.push(
        vscode.commands.registerTextEditorCommand(copyReferenceCommand, async (editor) => {
            const reference = (await symbolReference(editor)) ?? fileReference(editor);
            await vscode.env.clipboard.writeText(reference);
            vscode.window.setStatusBarMessage(`Copied ${reference}`, statusMessageTimeout);
        })
    );
}

async function symbolReference(editor: vscode.TextEditor): Promise<string | undefined> {
    const position = editor.selection.active;
    try {
        const reference = await vscode.commands.executeCommand<string | null>(
            symbolReferenceCommand,
            editor.document.uri.toString(),
            { line: position.line, character: position.character }
        );
        return reference ?? undefined;
    } catch {
        // No server advertises the command: one older than it, or none
        // running for this file yet.
        return undefined;
    }
}

function fileReference(editor: vscode.TextEditor): string {
    const path = vscode.workspace.asRelativePath(editor.document.uri, false);
    return `${path}:${editor.selection.active.line + 1}`;
}
