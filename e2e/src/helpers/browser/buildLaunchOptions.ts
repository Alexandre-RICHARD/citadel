import { findBrowserPath } from "./findBrowserPath.ts";
import { findHeadlessShellPath } from "./findHeadlessShellPath.ts";

/**
 * Les options de lancement du navigateur : son chemin s'il est trouvé, et un délai entre chaque action (slowMo, en ms).
 * Sans fenêtre, le headless shell passe avant EdgeCore, qui laisserait des fenêtres fantômes ; la variable
 * E2E_BROWSER_PATH, elle, passe toujours en premier
 */
export function buildLaunchOptions({
	headless,
	slowMo,
}: {
	headless: boolean;
	slowMo?: number;
}) {
	const fromEnvironment = process.env.E2E_BROWSER_PATH;
	const isForced = fromEnvironment !== undefined && fromEnvironment !== "";
	const executablePath =
		headless && !isForced
			? (findHeadlessShellPath() ?? findBrowserPath())
			: findBrowserPath();
	return {
		...(executablePath !== undefined && { executablePath }),
		...(slowMo !== undefined && { slowMo }),
	};
}
