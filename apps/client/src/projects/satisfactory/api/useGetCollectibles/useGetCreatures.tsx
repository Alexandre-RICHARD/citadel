import type { GetCreatures } from "@citadel/specs/src/projects/satisfactory/endpoint/getCreaturesEndpoint.interface";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";

export function useGetCreatures(refreshDelay: number, isEnabled: boolean) {
	return useQuery<GetCreatures["response"], GetCreatures["error"]>({
		queryKey: ["getCreatures"],
		queryFn: async () => {
			return fetchHandler<GetCreatures>(
				{
					url: "/getCreatures",
					method: HttpMethodEnum.GET,
					protected: false,
				},
				{ urlDomain: "http://localhost:8080" },
			);
		},
		enabled: isEnabled,
		refetchInterval: refreshDelay,
	});
}
