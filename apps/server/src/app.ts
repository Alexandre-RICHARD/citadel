import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import express from "express";

import { globalRouter } from "./globalRouter.ts";
import { healthRouter } from "./health/router.ts";
import { globalErrorHandler } from "./middleware/globalErrorHandler.ts";
import { notFound } from "./middleware/notFound.ts";
import { realClientIp } from "./middleware/realClientIp.ts";
import { requireSameOrigin } from "./middleware/requireSameOrigin.ts";
import { unhandledMethod } from "./middleware/unhandledMethod.ts";

const TUNNEL_IMPORT_BODY_LIMIT = "2mb";

export const app = express();
app.disable("etag");

app.use(realClientIp);
app.use(unhandledMethod);
app.use(requireSameOrigin);
// TODO
// Un import du Tunnel (des centaines de questions et leurs explications) dépasse les 100 ko par défaut. Ce parseur
// passe le premier sur sa seule route ; le suivant voit le corps déjà lu et ne le relit pas
app.use(
	`${ApiPrefixEnum.TUNNEL}/imports`,
	express.json({ limit: TUNNEL_IMPORT_BODY_LIMIT }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(healthRouter);
app.use(globalRouter);
app.use(notFound);
app.use(globalErrorHandler);
