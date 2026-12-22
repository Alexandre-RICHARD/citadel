// Des points ajoutés ou retirés à la main par le présentateur, avec un motif court (« jeu bonus »)
export type ScoreAdjustmentDto = {
	points: number;
	reason: string;
};
