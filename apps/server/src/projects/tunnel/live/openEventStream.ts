import type { Request, Response } from "express";

/**
 * Ouvre un flux SSE sur la réponse. no-transform : Caddy ne compresse pas le flux (il le retiendrait pour le
 * compresser) ; X-Accel-Buffering : même consigne pour un éventuel nginx. onClose : l'écran s'est déconnecté
 */
export function openEventStream(
	request: Request,
	response: Response,
	onClose: () => void,
): void {
	response.status(200);
	response.setHeader("Content-Type", "text/event-stream; charset=utf-8");
	response.setHeader("Cache-Control", "no-cache, no-transform");
	response.setHeader("Connection", "keep-alive");
	response.setHeader("X-Accel-Buffering", "no");
	response.flushHeaders();
	// Un écran qui se reconnecte attend 2 s, pas les 3 s par défaut du navigateur
	response.write("retry: 2000\n\n");
	request.on("close", onClose);
}
