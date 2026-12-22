import type { ImportQuestions } from "./endpoint/imports/importQuestions/importQuestionsEndpoint.interface.ts";
import type { CreateQuestion } from "./endpoint/questions/createQuestion/createQuestionEndpoint.interface.ts";
import type { DeleteQuestion } from "./endpoint/questions/deleteQuestion/deleteQuestionEndpoint.interface.ts";
import type { GetThemeQuestions } from "./endpoint/questions/getThemeQuestions/getThemeQuestionsEndpoint.interface.ts";
import type { UpdateQuestion } from "./endpoint/questions/updateQuestion/updateQuestionEndpoint.interface.ts";
import type { CreateTheme } from "./endpoint/themes/createTheme/createThemeEndpoint.interface.ts";
import type { DeleteTheme } from "./endpoint/themes/deleteTheme/deleteThemeEndpoint.interface.ts";
import type { GetAllThemes } from "./endpoint/themes/getAllThemes/getAllThemesEndpoint.interface.ts";
import type { UpdateTheme } from "./endpoint/themes/updateTheme/updateThemeEndpoint.interface.ts";

export type TunnelEndpointRegistry =
	| CreateQuestion
	| CreateTheme
	| DeleteQuestion
	| DeleteTheme
	| GetAllThemes
	| GetThemeQuestions
	| ImportQuestions
	| UpdateQuestion
	| UpdateTheme;
