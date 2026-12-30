import { z } from "zod";

import { bodyIdSchema } from "../../../specUtils/schemaValidator/id/bodyIdSchema.ts";
import { boundedIntegerSchema } from "../../../specUtils/schemaValidator/number/boundedIntegerSchema.ts";
import { requiredStringSchema } from "../../../specUtils/schemaValidator/string/requiredStringSchema.ts";
import { SqlColumnMaxLengthEnum } from "../../../specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";
import { GameActionEnum } from "../enum/gameAction.enum.ts";
import { SceneEnum } from "../enum/scene.enum.ts";
import { VerdictEnum } from "../enum/verdict.enum.ts";
import { gameLimits } from "../helper/game/gameLimits.ts";

// Les scènes que le présentateur affiche lui-même ; les autres suivent ses actions de jeu. TIER_REACHED : le menu
// d'un palier atteint, affiché quand la salle a vu ce qui vient d'être encaissé
const SHOWABLE_SCENES = [
	SceneEnum.LOBBY,
	SceneEnum.RULES,
	SceneEnum.BOARD,
	SceneEnum.RANKING,
	SceneEnum.TIER_REACHED,
] as const;

// scene null : revenir à la scène du jeu, que les règles, le plateau ou le classement recouvrent.
// Une action de jeu. L'équipe et la question visées se déduisent de l'état de la partie, jamais du corps : seul ce
// qui est un vrai choix du présentateur (thème, verdict, ajustement, scène) y figure
export const gameActionSchema = z.discriminatedUnion(
	"type",
	[
		z.object({
			type: z.literal(GameActionEnum.CHOOSE_THEME),
			gameThemeId: bodyIdSchema("Game theme ID"),
		}),
		z.object({ type: z.literal(GameActionEnum.SHOW_QUESTION) }),
		z.object({
			type: z.literal(GameActionEnum.JUDGE),
			verdict: z.enum(VerdictEnum, {
				message: `Verdict should be one of: ${Object.values(VerdictEnum).join(", ")}`,
			}),
		}),
		z.object({ type: z.literal(GameActionEnum.CONTINUE_STREAK) }),
		z.object({ type: z.literal(GameActionEnum.BANK_STREAK) }),
		z.object({ type: z.literal(GameActionEnum.CANCEL_QUESTION) }),
		z.object({ type: z.literal(GameActionEnum.PLAY_REPLACEMENT) }),
		z.object({ type: z.literal(GameActionEnum.WITHDRAW) }),
		z.object({ type: z.literal(GameActionEnum.PASS_TURN) }),
		z.object({
			type: z.literal(GameActionEnum.PAUSE_TEAM),
			teamId: bodyIdSchema("Team ID"),
		}),
		z.object({
			type: z.literal(GameActionEnum.RESUME_TEAM),
			teamId: bodyIdSchema("Team ID"),
		}),
		z.object({ type: z.literal(GameActionEnum.PAUSE_TIMER) }),
		z.object({ type: z.literal(GameActionEnum.RESUME_TIMER) }),
		z.object({
			type: z.literal(GameActionEnum.EXTEND_TIMER),
			seconds: boundedIntegerSchema(
				"Seconds",
				1,
				gameLimits.maxTimerExtensionSeconds,
			),
		}),
		z.object({ type: z.literal(GameActionEnum.CONTINUE_TIER) }),
		z.object({ type: z.literal(GameActionEnum.PAUSE_GAME) }),
		z.object({ type: z.literal(GameActionEnum.RESUME_GAME) }),
		z.object({ type: z.literal(GameActionEnum.UNDO) }),
		z.object({
			type: z.literal(GameActionEnum.ADJUST_SCORE),
			teamId: bodyIdSchema("Team ID"),
			points: boundedIntegerSchema(
				"Points",
				-gameLimits.maxAdjustment,
				gameLimits.maxAdjustment,
			).refine((points) => points !== 0, {
				message: "Points should not be 0",
			}),
			reason: requiredStringSchema(
				"Reason",
				SqlColumnMaxLengthEnum.VARCHAR_100,
			),
		}),
		z.object({
			type: z.literal(GameActionEnum.SHOW_SCENE),
			scene: z
				.enum(SHOWABLE_SCENES, {
					message: `Scene should be one of: ${SHOWABLE_SCENES.join(", ")}`,
				})
				.nullable(),
		}),
		z.object({ type: z.literal(GameActionEnum.FINISH_GAME) }),
		z.object({ type: z.literal(GameActionEnum.LOCK_RESULT) }),
		z.object({ type: z.literal(GameActionEnum.START_FREE_PLAY) }),
		z.object({ type: z.literal(GameActionEnum.CLOSE_GAME) }),
	],
	{
		message: `Type should be one of: ${Object.values(GameActionEnum).join(", ")}`,
	},
);
