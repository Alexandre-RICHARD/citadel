import { z } from "zod";

import { TunnelColorEnum } from "../enum/tunnelColor.enum.ts";

export function tunnelColorSchema(label: string) {
	return z.enum(TunnelColorEnum, {
		message: `${label} should be one of: ${Object.values(TunnelColorEnum).join(", ")}`,
	});
}
