import type { Server } from "node:http";

import { sequelize } from "../configuration/sequelize.ts";
import { gameBroadcaster } from "../projects/tunnel/live/gameBroadcaster.ts";

// Docker laisse 10 s après SIGTERM avant de tuer le processus : on abandonne juste avant
const SHUTDOWN_TIMEOUT_MS = 9000;

// Arrêt propre, sur SIGTERM (docker stop, redéploiement) ou SIGINT (Ctrl+C) : plus de nouvelle connexion, les requêtes
// en cours et les tâches de fond (purges) se terminent, puis la base est fermée
export function shutdownGracefully(
	server: Server,
	signal: NodeJS.Signals,
	backgroundTasksStopped: Promise<void>,
): void {
	/* eslint-disable-next-line no-console */
	console.log(`${signal} reçu : arrêt du serveur après les requêtes en cours`);

	setTimeout(() => {
		console.error("Requêtes toujours en cours : arrêt forcé");
		process.exit(1);
	}, SHUTDOWN_TIMEOUT_MS).unref();

	// Les flux SSE du Tunnel ne se terminent jamais d'eux-mêmes : ils sont fermés, et les écrans se reconnecteront
	gameBroadcaster.closeAll();
	server.close(() => {
		backgroundTasksStopped
			.then(async () => sequelize.close())
			.then(() => process.exit(0))
			.catch((error: unknown) => {
				console.error("Échec de la fermeture de la base :", error);
				process.exit(1);
			});
	});
}
