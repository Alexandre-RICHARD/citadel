import type { CreateQuestionBean } from "./createQuestionBean.type.ts";

// Les questions d'un fichier d'import, déjà rattachées à leur thème. Un import ne porte jamais de note privée
export type ImportQuestionsBean = {
	themeIds: number[];
	questions: CreateQuestionBean[];
};
