import type { RecapFm } from "../../api/model/recapFm.type";
import { buildCursedQuestionSection } from "./image/buildCursedQuestionSection";
import { buildFiguresSection } from "./image/buildFiguresSection";
import { buildHeaderSection } from "./image/buildHeaderSection";
import { buildRaceSection } from "./image/buildRaceSection";
import { buildRankingSection } from "./image/buildRankingSection";
import { buildStealsSection } from "./image/buildStealsSection";
import { buildSuccessesSection } from "./image/buildSuccessesSection";
import { buildThemesSection } from "./image/buildThemesSection";
import { buildTrophiesSection } from "./image/buildTrophiesSection";
import type { ImageSection } from "./image/imageSection.type";
import { imageTheme } from "./image/imageTheme";
import { withTitle } from "./image/withTitle";

const BOTTOM_MARGIN = 24;

// Dans l'ordre du défilé des stats ; un bloc sans rien à montrer n'existe pas
function buildSections(
	context: CanvasRenderingContext2D,
	recap: RecapFm,
): ImageSection[] {
	const { steals, successes, trophies, cursedQuestion } = recap.stats;
	const sections = [
		buildHeaderSection(recap),
		withTitle("Classement officiel", buildRankingSection(recap)),
		withTitle("Qui a pris quoi ?", buildThemesSection(recap)),
		withTitle("La course aux points", buildRaceSection(recap)),
	];
	if (steals.length > 0)
		sections.push(
			withTitle("Les avis de recherche", buildStealsSection(recap)),
		);
	if (successes.some(({ answerCount }) => answerCount > 0))
		sections.push(
			withTitle("Réussite par niveau", buildSuccessesSection(recap)),
		);
	if (trophies.length > 0)
		sections.push(
			withTitle("Les trophées", buildTrophiesSection(context, recap)),
		);
	if (cursedQuestion !== null)
		sections.push(
			withTitle(
				"👻 La question maudite",
				buildCursedQuestionSection(context, cursedQuestion, recap.teams),
			),
		);
	sections.push(withTitle("La partie en chiffres", buildFiguresSection(recap)));
	return sections;
}

/**
 * Tout le bilan de la partie en une image (PNG), à partager après la soirée : classement, graphiques, trophées et
 * chiffres. Dessiné à la main sur un canvas, sans dépendance
 */
export async function drawRecapImage(recap: RecapFm): Promise<Blob> {
	await document.fonts.ready;
	const canvas = document.createElement("canvas");
	const context = canvas.getContext("2d");
	if (context === null) throw new Error("Canvas 2D is not available");

	const sections = buildSections(context, recap);
	canvas.width = imageTheme.width;
	canvas.height =
		sections.reduce((sum, { height }) => sum + height, 0) + BOTTOM_MARGIN;
	context.fillStyle = imageTheme.night;
	context.fillRect(0, 0, canvas.width, canvas.height);
	let top = 0;
	for (const section of sections) {
		section.draw(context, top);
		top += section.height;
	}

	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => {
			if (blob === null)
				reject(new Error("The recap image could not be built"));
			else resolve(blob);
		}, "image/png");
	});
}
