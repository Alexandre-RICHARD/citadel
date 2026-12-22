import type { RecapFm } from "../../api/model/recapFm.type";
import { tunnelPalette } from "../palette/tunnelPalette";

const WIDTH = 1200;
const ROW_HEIGHT = 96;
const HEADER_HEIGHT = 220;
const FOOTER_HEIGHT = 90;
const PADDING = 64;
// Les couleurs du mode sombre de l'application : l'image se partage telle quelle, sur n'importe quel fond
const NIGHT = "#14172b";
const CARD = "#22264a";
const TEXT = "#f4f5ff";
const MUTED = "#a9add8";
const GOLD = "#f2ce3e";

function cutToWidth(
	context: CanvasRenderingContext2D,
	text: string,
	maxWidth: number,
): string {
	if (context.measureText(text).width <= maxWidth) return text;
	let cut = text;
	while (cut.length > 1 && context.measureText(`${cut}…`).width > maxWidth)
		cut = cut.slice(0, -1);
	return `${cut}…`;
}

/**
 * Le classement officiel en image (PNG), à partager après la soirée : nom de la partie, date, puis une ligne par
 * équipe avec son rang, sa couleur, son nom et son score. Dessiné à la main sur un canvas, sans dépendance
 */
export async function drawRankingImage(recap: RecapFm): Promise<Blob> {
	await document.fonts.ready;
	const height =
		HEADER_HEIGHT + recap.teams.length * ROW_HEIGHT + FOOTER_HEIGHT;
	const canvas = document.createElement("canvas");
	canvas.width = WIDTH;
	canvas.height = height;
	const context = canvas.getContext("2d");
	if (context === null) throw new Error("Canvas 2D is not available");

	context.fillStyle = NIGHT;
	context.fillRect(0, 0, WIDTH, height);

	context.fillStyle = TEXT;
	context.font = "700 56px Unbounded, sans-serif";
	context.textBaseline = "alphabetic";
	context.fillText(
		cutToWidth(context, recap.name, WIDTH - 2 * PADDING),
		PADDING,
		110,
	);
	context.fillStyle = MUTED;
	context.font = "600 28px Figtree, sans-serif";
	context.fillText(
		`Classement officiel · ${new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(new Date(recap.lockedAt))}`,
		PADDING,
		160,
	);

	for (const [index, team] of recap.teams.entries()) {
		const top = HEADER_HEIGHT + index * ROW_HEIGHT;
		const isWinner = recap.winnerTeamIds.includes(team.id);
		context.fillStyle = CARD;
		context.beginPath();
		context.roundRect(PADDING, top, WIDTH - 2 * PADDING, ROW_HEIGHT - 16, 16);
		context.fill();

		const middle = top + (ROW_HEIGHT - 16) / 2;
		context.textBaseline = "middle";
		context.fillStyle = isWinner ? GOLD : MUTED;
		context.font = "800 36px Unbounded, sans-serif";
		context.fillText(String(team.rank), PADDING + 32, middle);

		context.fillStyle = tunnelPalette[team.color].dark;
		context.beginPath();
		context.arc(PADDING + 130, middle, 14, 0, Math.PI * 2);
		context.fill();

		context.fillStyle = TEXT;
		context.font = "700 34px Figtree, sans-serif";
		context.fillText(
			cutToWidth(context, team.name, WIDTH - 2 * PADDING - 360),
			PADDING + 170,
			middle,
		);

		context.textAlign = "right";
		context.font = "800 40px Unbounded, sans-serif";
		context.fillText(String(team.score), WIDTH - PADDING - 32, middle);
		context.textAlign = "left";
	}

	context.textBaseline = "alphabetic";
	context.fillStyle = MUTED;
	context.font = "600 24px Figtree, sans-serif";
	context.fillText("Le Tunnel", PADDING, height - 36);

	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => {
			if (blob === null)
				reject(new Error("The ranking image could not be built"));
			else resolve(blob);
		}, "image/png");
	});
}
