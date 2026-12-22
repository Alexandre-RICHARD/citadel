import type { PublicGameDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicGameDto.type";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";

import type { PublicGameFm } from "./publicGameFm.type";
import { toLocalTime } from "./toLocalTime";

export function fromPublicGameDtoToPublicGameFm(
	game: PublicGameDto,
	receivedAtMs = Date.now(),
): PublicGameFm {
	const { serverNow, scene, ...rest } = game;
	if (scene.type !== SceneEnum.QUESTION) return { ...rest, scene };

	const { timer, ...question } = scene;
	return {
		...rest,
		scene: {
			...question,
			timer:
				timer === null
					? null
					: {
							durationSeconds: timer.durationSeconds,
							endsAtMs:
								toLocalTime(timer.shownAt, serverNow, receivedAtMs) +
								timer.durationSeconds * 1000,
						},
		},
	};
}
