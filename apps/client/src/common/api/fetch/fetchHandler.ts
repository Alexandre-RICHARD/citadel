import { getIsRecord } from "@citadel/common/src/universal/value/getIsRecord";
import type { EndpointModel } from "@citadel/specs/src/specUtils/endpointModel.type";
import type { ValidationIssueDto } from "@citadel/specs/src/specUtils/error/validationIssueDto.type";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum";

import { ApiError } from "../error/ApiError";
import { buildQueryString } from "./buildQueryString";
import { insertParamsInRequestUrl } from "./insertParamsInRequestUrl";
import { parseRetryAfter } from "./parseRetryAfter";

// Adresse relative, la même partout : Vite en dev, Caddy en prod la transmettent au serveur
const API_BASE_URL = "/api";

type Options = {
	// Domaine de l'API, API_BASE_URL par défaut
	urlDomain?: string;
	// Fourni par TanStack Query pour interrompre une requête devenue inutile
	signal?: AbortSignal;
	// En-têtes propres à un projet (l'appareil d'un écran joueurs du Tunnel…)
	headers?: Record<string, string>;
};

type ErrorBody = Pick<ApiError, "code" | "issues">;

// Corps au format ErrorResponseDto ; sinon (page HTML d'un proxy…), ni code ni issues
async function readErrorBody(response: Response): Promise<ErrorBody> {
	try {
		const body: unknown = await response.json();
		if (getIsRecord(body) && typeof body.code === "string")
			return {
				code: body.code,
				issues: Array.isArray(body.issues)
					? (body.issues as ValidationIssueDto[])
					: [],
			};
	} catch {
		// Corps vide ou non JSON : traité comme une réponse sans code
	}
	return { code: null, issues: [] };
}

export async function fetchHandler<Spec extends EndpointModel>(
	request: Spec["request"],
	{
		urlDomain = API_BASE_URL,
		signal,
		headers: extraHeaders = {},
	}: Options = {},
): Promise<Spec["response"]> {
	const urlWithPathParams = insertParamsInRequestUrl({
		baseUrl: request.url,
		params: request.pathParams,
	});
	const url = `${urlDomain}${urlWithPathParams}${buildQueryString(request.queryParams)}`;

	// Un DELETE peut en porter un : le mot de passe redemandé avant une suppression sensible
	const hasBody =
		request.method !== HttpMethodEnum.GET &&
		request.body !== undefined &&
		request.body !== null;

	// Sans corps, pas de Content-Type : un GET reste une requête simple, sans preflight CORS
	const headers = new Headers(extraHeaders);
	if (hasBody) headers.set("Content-Type", "application/json");

	let response: Response;
	try {
		response = await fetch(url, {
			headers,
			method: request.method,
			body: hasBody ? JSON.stringify(request.body) : null,
			signal: signal ?? null,
		});
	} catch (error) {
		// Une annulation n'est pas un échec : TanStack Query l'attend telle quelle
		if (signal?.aborted) throw error;
		throw new ApiError({ status: null, code: null, cause: error });
	}

	if (!response.ok)
		throw new ApiError({
			status: response.status,
			...(await readErrorBody(response)),
			retryAfterSeconds: parseRetryAfter(
				response.headers.get("Retry-After"),
				Date.now(),
			),
		});

	// Un 204 n'a pas de corps : data vaut null, comme le déclare l'interface de l'endpoint
	const data: unknown =
		response.status === Number(HttpStatutCodeSuccessEnum.NO_CONTENT)
			? null
			: await response.json();

	return { status: response.status, data } as Spec["response"];
}
