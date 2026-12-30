import { z } from "zod";

import { bodyIdSchema } from "../../../specUtils/schemaValidator/id/bodyIdSchema.ts";
import { DialogChoiceEnum } from "../enum/dialogChoice.enum.ts";
import { GameSignalEnum } from "../enum/gameSignal.enum.ts";
import { HostDialogEnum } from "../enum/hostDialog.enum.ts";
import { HostIntentEnum } from "../enum/hostIntent.enum.ts";

/**
 * Un message éphémère du présentateur. Que des valeurs d'une liste fermée : la TV n'affiche jamais un texte libre
 * venu de la tablette. DIALOG : teamId, l'équipe visée (pause, ajustement) ; choice vide tant que rien n'est touché.
 * TEAM_PRESENTATION : teamId, l'équipe présentée ; vide pour toutes les équipes réunies.
 * STATS : slideIndex, la place de l'écran dans le défilé, que la TV et la console construisent à l'identique
 */
export const gameSignalSchema = z.discriminatedUnion(
	"type",
	[
		z.object({
			type: z.literal(GameSignalEnum.INTENT),
			intent: z.enum(HostIntentEnum, {
				message: `Intent should be one of: ${Object.values(HostIntentEnum).join(", ")}`,
			}),
		}),
		z.object({
			type: z.literal(GameSignalEnum.HOVER),
			gameThemeId: bodyIdSchema("Game theme ID"),
		}),
		z.object({
			type: z.literal(GameSignalEnum.DIALOG),
			dialog: z.enum(HostDialogEnum, {
				message: `Dialog should be one of: ${Object.values(HostDialogEnum).join(", ")}`,
			}),
			teamId: bodyIdSchema("Team ID").nullable(),
			choice: z
				.enum(DialogChoiceEnum, {
					message: `Choice should be one of: ${Object.values(DialogChoiceEnum).join(", ")}`,
				})
				.nullable(),
		}),
		z.object({
			type: z.literal(GameSignalEnum.TEAM_PRESENTATION),
			teamId: bodyIdSchema("Team ID").nullable(),
		}),
		z.object({
			type: z.literal(GameSignalEnum.STATS),
			slideIndex: z
				.number({ message: "Slide index should be a number" })
				.int({ message: "Slide index should be an integer" })
				.min(0, { message: "Slide index should be positive" })
				.max(100, { message: "Slide index should be at most 100" }),
		}),
		z.object({ type: z.literal(GameSignalEnum.CLEAR) }),
	],
	{ message: "Signal type is not supported" },
);
