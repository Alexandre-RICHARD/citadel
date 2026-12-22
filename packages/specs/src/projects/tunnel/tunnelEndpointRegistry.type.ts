import type { CreateGame } from "./endpoint/games/createGame/createGameEndpoint.interface.ts";
import type { CreateTeam } from "./endpoint/games/createTeam/createTeamEndpoint.interface.ts";
import type { DeleteGame } from "./endpoint/games/deleteGame/deleteGameEndpoint.interface.ts";
import type { DrawGame } from "./endpoint/games/drawGame/drawGameEndpoint.interface.ts";
import type { DuplicateGame } from "./endpoint/games/duplicateGame/duplicateGameEndpoint.interface.ts";
import type { GetHostGame } from "./endpoint/games/getHostGame/getHostGameEndpoint.interface.ts";
import type { GetMyGames } from "./endpoint/games/getMyGames/getMyGamesEndpoint.interface.ts";
import type { PlayAction } from "./endpoint/games/playAction/playActionEndpoint.interface.ts";
import type { RandomizeTeams } from "./endpoint/games/randomizeTeams/randomizeTeamsEndpoint.interface.ts";
import type { SendGameSignal } from "./endpoint/games/sendGameSignal/sendGameSignalEndpoint.interface.ts";
import type { SetGameThemes } from "./endpoint/games/setGameThemes/setGameThemesEndpoint.interface.ts";
import type { SetTeamOrder } from "./endpoint/games/setTeamOrder/setTeamOrderEndpoint.interface.ts";
import type { StartGame } from "./endpoint/games/startGame/startGameEndpoint.interface.ts";
import type { UpdateGameSettings } from "./endpoint/games/updateGameSettings/updateGameSettingsEndpoint.interface.ts";
import type { ImportQuestions } from "./endpoint/imports/importQuestions/importQuestionsEndpoint.interface.ts";
import type { GetPublicGame } from "./endpoint/play/getPublicGame/getPublicGameEndpoint.interface.ts";
import type { ReportCheatAttempt } from "./endpoint/play/reportCheatAttempt/reportCheatAttemptEndpoint.interface.ts";
import type { CreateQuestion } from "./endpoint/questions/createQuestion/createQuestionEndpoint.interface.ts";
import type { DeleteQuestion } from "./endpoint/questions/deleteQuestion/deleteQuestionEndpoint.interface.ts";
import type { GetThemeQuestions } from "./endpoint/questions/getThemeQuestions/getThemeQuestionsEndpoint.interface.ts";
import type { UpdateQuestion } from "./endpoint/questions/updateQuestion/updateQuestionEndpoint.interface.ts";
import type { GetRecap } from "./endpoint/recap/getRecap/getRecapEndpoint.interface.ts";
import type { DeleteTeam } from "./endpoint/teams/deleteTeam/deleteTeamEndpoint.interface.ts";
import type { UpdateTeam } from "./endpoint/teams/updateTeam/updateTeamEndpoint.interface.ts";
import type { CreateTheme } from "./endpoint/themes/createTheme/createThemeEndpoint.interface.ts";
import type { DeleteTheme } from "./endpoint/themes/deleteTheme/deleteThemeEndpoint.interface.ts";
import type { GetAllThemes } from "./endpoint/themes/getAllThemes/getAllThemesEndpoint.interface.ts";
import type { UpdateTheme } from "./endpoint/themes/updateTheme/updateThemeEndpoint.interface.ts";

export type TunnelEndpointRegistry =
	| CreateGame
	| CreateQuestion
	| CreateTeam
	| CreateTheme
	| DeleteGame
	| DeleteQuestion
	| DeleteTeam
	| DeleteTheme
	| DrawGame
	| DuplicateGame
	| GetAllThemes
	| GetHostGame
	| GetMyGames
	| GetPublicGame
	| GetRecap
	| GetThemeQuestions
	| ImportQuestions
	| PlayAction
	| RandomizeTeams
	| ReportCheatAttempt
	| SendGameSignal
	| SetGameThemes
	| SetTeamOrder
	| StartGame
	| UpdateGameSettings
	| UpdateQuestion
	| UpdateTeam
	| UpdateTheme;
