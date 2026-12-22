import type { PublicGameDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicGameDto.type";
import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";

type PublicScene = PublicGameDto["scene"];

type QuestionScene = Extract<PublicScene, { type: SceneEnum.QUESTION }>;

// La fin du chrono, ramenée à l'horloge de l'écran (en millisecondes)
type LocalQuestionScene = Omit<QuestionScene, "timer"> & {
	timer: { endsAtMs: number; durationSeconds: number } | null;
};

// La partie vue par un écran joueurs
export type PublicGameFm = Omit<PublicGameDto, "scene" | "serverNow"> & {
	scene: Exclude<PublicScene, QuestionScene> | LocalQuestionScene;
};
