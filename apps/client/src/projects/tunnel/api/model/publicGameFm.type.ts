import type { PublicGameDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicGameDto.type";
import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";

import type { LocalTimerFm } from "./localTimerFm.type";

type PublicScene = PublicGameDto["scene"];

type QuestionScene = Extract<PublicScene, { type: SceneEnum.QUESTION }>;

// Le chrono, ramené à l'horloge de l'écran
type LocalQuestionScene = Omit<QuestionScene, "timer"> & {
	timer: LocalTimerFm | null;
};

// La partie vue par un écran joueurs
export type PublicGameFm = Omit<PublicGameDto, "scene" | "serverNow"> & {
	scene: Exclude<PublicScene, QuestionScene> | LocalQuestionScene;
};
