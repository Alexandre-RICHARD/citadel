import type { GetUnlockItems } from "@citadel/specs/src/projects/satisfactory/endpoint/getUnlockItemsEndpoint.interface";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";

export function useGetUnlockItems(refreshDelay: number, isEnabled: boolean) {
	return useQuery<GetUnlockItems["response"], GetUnlockItems["error"]>({
		queryKey: ["getUnlockItems"],
		queryFn: async () => {
			return fetchHandler<GetUnlockItems>(
				{
					url: "/getUnlockItems",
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
