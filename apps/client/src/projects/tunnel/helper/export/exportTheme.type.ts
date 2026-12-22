import type { QuestionFm } from "../../api/model/questionFm.type";

// Un thème à exporter, avec mes questions qui y sont rangées
export type ExportTheme = {
	id: number;
	name: string;
	questions: readonly QuestionFm[];
};
