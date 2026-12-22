export type QuestionRow = {
	id: number;
	userId: number;
	themeId: number;
	difficulty: number;
	statement: string;
	answer: string;
	explanation: string | null;
	hostNote: string | null;
	createdAt: Date;
	updatedAt: Date;
};
