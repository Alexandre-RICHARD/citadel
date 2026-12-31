import { hashKey, type QueryClient } from "@tanstack/react-query";

import { authQueryKeys } from "../authQueryKeys";

/**
 * Plus personne n'est connecté : rien du compte ne reste dans le cache, et le site le sait sans relire GET /auth/me. La
 * requête « qui est connecté » change de valeur au lieu d'être retirée : retirée, les écrans ouverts qui l'écoutent ne
 * seraient pas prévenus
 */
export function forgetSignedInAccount(queryClient: QueryClient): void {
	const queryKey = authQueryKeys.me();
	const meHash = hashKey(queryKey);
	queryClient.setQueryData(queryKey, null);
	// Une lecture partie avant la déconnexion ne doit pas ramener le compte ; l'annuler rend la valeur posée juste avant
	void queryClient.cancelQueries({ queryKey });
	queryClient.removeQueries({
		predicate: ({ queryHash }) => queryHash !== meHash,
	});
	queryClient.getMutationCache().clear();
}
