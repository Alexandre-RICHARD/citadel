import { createGameBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/createGame/createGameBodySchema.ts";
import { createTeamBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/createTeam/createTeamBodySchema.ts";
import { createTeamPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/createTeam/createTeamPathParamSchema.ts";
import { deleteGamePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/deleteGame/deleteGamePathParamSchema.ts";
import { drawGamePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/drawGame/drawGamePathParamSchema.ts";
import { duplicateGamePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/duplicateGame/duplicateGamePathParamSchema.ts";
import { getHostGamePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/getHostGame/getHostGamePathParamSchema.ts";
import { playActionBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/playAction/playActionBodySchema.ts";
import { playActionPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/playAction/playActionPathParamSchema.ts";
import { randomizeTeamsBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/randomizeTeams/randomizeTeamsBodySchema.ts";
import { randomizeTeamsPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/randomizeTeams/randomizeTeamsPathParamSchema.ts";
import { sendGameSignalBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/sendGameSignal/sendGameSignalBodySchema.ts";
import { sendGameSignalPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/sendGameSignal/sendGameSignalPathParamSchema.ts";
import { setGameThemesBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/setGameThemes/setGameThemesBodySchema.ts";
import { setGameThemesPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/setGameThemes/setGameThemesPathParamSchema.ts";
import { setTeamOrderBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/setTeamOrder/setTeamOrderBodySchema.ts";
import { setTeamOrderPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/setTeamOrder/setTeamOrderPathParamSchema.ts";
import { startGamePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/startGame/startGamePathParamSchema.ts";
import { updateGameSettingsBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/updateGameSettings/updateGameSettingsBodySchema.ts";
import { updateGameSettingsPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/games/updateGameSettings/updateGameSettingsPathParamSchema.ts";
import { importQuestionsBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/imports/importQuestions/importQuestionsBodySchema.ts";
import { getPublicGamePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/play/getPublicGame/getPublicGamePathParamSchema.ts";
import { reportCheatAttemptPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/play/reportCheatAttempt/reportCheatAttemptPathParamSchema.ts";
import { createQuestionBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionBodySchema.ts";
import { createQuestionPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionPathParamSchema.ts";
import { deleteQuestionPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/deleteQuestion/deleteQuestionPathParamSchema.ts";
import { getThemeQuestionsPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/getThemeQuestions/getThemeQuestionsPathParamSchema.ts";
import { updateQuestionBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionBodySchema.ts";
import { updateQuestionPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionPathParamSchema.ts";
import { getRecapPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/recap/getRecap/getRecapPathParamSchema.ts";
import { deleteTeamPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/teams/deleteTeam/deleteTeamPathParamSchema.ts";
import { updateTeamBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/teams/updateTeam/updateTeamBodySchema.ts";
import { updateTeamPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/teams/updateTeam/updateTeamPathParamSchema.ts";
import { createThemeBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/createTheme/createThemeBodySchema.ts";
import { deleteThemePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/deleteTheme/deleteThemePathParamSchema.ts";
import { updateThemeBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemeBodySchema.ts";
import { updateThemePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemePathParamSchema.ts";
import type { TunnelEndpointRegistry } from "@citadel/specs/src/projects/tunnel/tunnelEndpointRegistry.type.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { Router as ExpressRouter } from "express";

import { createTypedExpressRouter } from "../../common/routing/createTypedExpressRouter.ts";
import { requestValidator } from "../../middleware/requestValidator.ts";
import { requireSession } from "../../middleware/requireSession.ts";
import { gameController } from "./controller/gameController.ts";
import { importController } from "./controller/importController.ts";
import { playController } from "./controller/playController.ts";
import { questionController } from "./controller/questionController.ts";
import { recapController } from "./controller/recapController.ts";
import { streamController } from "./controller/streamController.ts";
import { teamController } from "./controller/teamController.ts";
import { themeController } from "./controller/themeController.ts";

const expressRouter = ExpressRouter();

const typedRouter =
	createTypedExpressRouter<TunnelEndpointRegistry>(expressRouter);

// ==== THEMES ====
typedRouter.GET(`${ApiPrefixEnum.TUNNEL}/themes`, themeController.getAll);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/themes`,
	themeController.create,
	requestValidator({ body: createThemeBodySchema }),
);

typedRouter.PUT(
	`${ApiPrefixEnum.TUNNEL}/themes/:id`,
	themeController.update,
	requestValidator({
		params: updateThemePathParamSchema,
		body: updateThemeBodySchema,
	}),
);

typedRouter.DELETE(
	`${ApiPrefixEnum.TUNNEL}/themes/:id`,
	themeController.delete,
	requestValidator({ params: deleteThemePathParamSchema }),
);

// ==== QUESTIONS ====
typedRouter.GET(
	`${ApiPrefixEnum.TUNNEL}/themes/:themeId/questions`,
	questionController.getThemeQuestions,
	requestValidator({ params: getThemeQuestionsPathParamSchema }),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/themes/:themeId/questions`,
	questionController.create,
	requestValidator({
		params: createQuestionPathParamSchema,
		body: createQuestionBodySchema,
	}),
);

typedRouter.PUT(
	`${ApiPrefixEnum.TUNNEL}/questions/:id`,
	questionController.update,
	requestValidator({
		params: updateQuestionPathParamSchema,
		body: updateQuestionBodySchema,
	}),
);

typedRouter.DELETE(
	`${ApiPrefixEnum.TUNNEL}/questions/:id`,
	questionController.delete,
	requestValidator({ params: deleteQuestionPathParamSchema }),
);

// ==== IMPORTS ====
typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/imports`,
	importController.importQuestions,
	requestValidator({ body: importQuestionsBodySchema }),
);

// ==== GAMES (API du présentateur) ====
typedRouter.GET(`${ApiPrefixEnum.TUNNEL}/games`, gameController.getMine);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/games`,
	gameController.create,
	requestValidator({ body: createGameBodySchema }),
);

typedRouter.GET(
	`${ApiPrefixEnum.TUNNEL}/games/:id`,
	gameController.getOne,
	requestValidator({ params: getHostGamePathParamSchema }),
);

typedRouter.PUT(
	`${ApiPrefixEnum.TUNNEL}/games/:id`,
	gameController.updateSettings,
	requestValidator({
		params: updateGameSettingsPathParamSchema,
		body: updateGameSettingsBodySchema,
	}),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/games/:id/duplicate`,
	gameController.duplicate,
	requestValidator({ params: duplicateGamePathParamSchema }),
);

typedRouter.DELETE(
	`${ApiPrefixEnum.TUNNEL}/games/:id`,
	gameController.delete,
	requestValidator({ params: deleteGamePathParamSchema }),
);

typedRouter.PUT(
	`${ApiPrefixEnum.TUNNEL}/games/:id/themes`,
	gameController.setThemes,
	requestValidator({
		params: setGameThemesPathParamSchema,
		body: setGameThemesBodySchema,
	}),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/games/:id/draw`,
	gameController.draw,
	requestValidator({ params: drawGamePathParamSchema }),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/games/:id/teams`,
	teamController.create,
	requestValidator({
		params: createTeamPathParamSchema,
		body: createTeamBodySchema,
	}),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/games/:id/teams/random`,
	teamController.randomize,
	requestValidator({
		params: randomizeTeamsPathParamSchema,
		body: randomizeTeamsBodySchema,
	}),
);

typedRouter.PUT(
	`${ApiPrefixEnum.TUNNEL}/games/:id/team-order`,
	teamController.setOrder,
	requestValidator({
		params: setTeamOrderPathParamSchema,
		body: setTeamOrderBodySchema,
	}),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/games/:id/start`,
	gameController.start,
	requestValidator({ params: startGamePathParamSchema }),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/games/:id/actions`,
	playController.playAction,
	requestValidator({
		params: playActionPathParamSchema,
		body: playActionBodySchema,
	}),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/games/:id/signal`,
	playController.sendSignal,
	requestValidator({
		params: sendGameSignalPathParamSchema,
		body: sendGameSignalBodySchema,
	}),
);

// Le flux SSE de la tablette : tout l'état de la partie, à chaque changement
expressRouter.get(
	`${ApiPrefixEnum.TUNNEL}/games/:id/stream`,
	requireSession,
	requestValidator({ params: getHostGamePathParamSchema }),
	streamController.host,
);

// ==== TEAMS ====
typedRouter.PUT(
	`${ApiPrefixEnum.TUNNEL}/teams/:id`,
	teamController.update,
	requestValidator({
		params: updateTeamPathParamSchema,
		body: updateTeamBodySchema,
	}),
);

typedRouter.DELETE(
	`${ApiPrefixEnum.TUNNEL}/teams/:id`,
	teamController.delete,
	requestValidator({ params: deleteTeamPathParamSchema }),
);

// ==== PLAY (API des joueurs : le code suffit, la projection publique seulement) ====
typedRouter.GET(
	`${ApiPrefixEnum.TUNNEL}/play/:code`,
	playController.getPublicGame,
	requestValidator({ params: getPublicGamePathParamSchema }),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/play/:code/cheat-attempts`,
	playController.reportCheatAttempt,
	requestValidator({ params: reportCheatAttemptPathParamSchema }),
);

// ==== RÉCAPITULATIF (sans compte : le jeton du lien permanent suffit) ====
typedRouter.GET(
	`${ApiPrefixEnum.TUNNEL}/recap/:token`,
	recapController.get,
	requestValidator({ params: getRecapPathParamSchema }),
);

expressRouter.get(
	`${ApiPrefixEnum.TUNNEL}/play/:code/stream`,
	requestValidator({ params: getPublicGamePathParamSchema }),
	streamController.player,
);

export const tunnelRouter = expressRouter;
