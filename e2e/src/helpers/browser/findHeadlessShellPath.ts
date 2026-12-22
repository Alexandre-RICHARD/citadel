import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const SHELL_FOLDER = /^chromium_headless_shell-(\d+)$/;

/** Le dossier où Playwright range ses navigateurs : sa variable s'il y en a une, sinon son dossier par défaut sous Windows */
function findPlaywrightBrowsersFolder(): string | undefined {
	const fromEnvironment = process.env.PLAYWRIGHT_BROWSERS_PATH;
	if (fromEnvironment !== undefined && fromEnvironment !== "")
		return fromEnvironment;
	const localAppData = process.env.LOCALAPPDATA;
	return localAppData === undefined
		? undefined
		: join(localAppData, "ms-playwright");
}

/**
 * Le Chromium headless shell que `pnpm install-browser` télécharge, dans sa version la plus récente.
 * Lui seul tourne sans aucune fenêtre : un Edge ou un Chrome complet lancé « sans fenêtre » ouvre quand même
 * une fenêtre Windows cachée par onglet, que l'Alt+Tab montre comme des fenêtres fantômes
 */
export function findHeadlessShellPath(): string | undefined {
	const folder = findPlaywrightBrowsersFolder();
	if (folder === undefined || !existsSync(folder)) return undefined;
	const [latest] = readdirSync(folder)
		.map((name) => SHELL_FOLDER.exec(name))
		.filter((match) => match !== null)
		.sort((a, b) => Number(b[1]) - Number(a[1]));
	if (latest === undefined) return undefined;
	const executable = join(
		folder,
		latest[0],
		"chrome-headless-shell-win64",
		"chrome-headless-shell.exe",
	);
	return existsSync(executable) ? executable : undefined;
}
