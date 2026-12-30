import type { TrophyEnum } from "../../enum/trophy.enum.ts";
import type { StatsTrophyWinnerDto } from "./statsTrophyWinnerDto.type.ts";

// Un trophée et ses gagnantes : plusieurs en cas d'égalité, chacune avec son premier exemple
export type StatsTrophyDto = {
	type: TrophyEnum;
	winners: StatsTrophyWinnerDto[];
};
