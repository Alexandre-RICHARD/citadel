import type { GetItemPickups } from "@citadel/specs/src/projects/satisfactory/endpoint/getItemPickupsEndpoint.interface";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";

export function useGetItemPickups(refreshDelay: number, isEnabled: boolean) {
	return useQuery<GetItemPickups["response"], GetItemPickups["error"]>({
		queryKey: ["getItemPickups"],
		queryFn: async () => {
			return fetchHandler<GetItemPickups>(
				{
					url: "/getItemPickups",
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
