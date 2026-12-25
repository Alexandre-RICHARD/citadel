import type { GetDropPods } from "@citadel/specs/src/projects/satisfactory/endpoint/getDropPodsEndpoint.interface";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";

export function useGetDropPods(refreshDelay: number, isEnabled: boolean) {
	return useQuery<GetDropPods["response"], GetDropPods["error"]>({
		queryKey: ["getDropPod"],
		queryFn: async () => {
			return fetchHandler<GetDropPods>(
				{
					url: "/getDropPod",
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
