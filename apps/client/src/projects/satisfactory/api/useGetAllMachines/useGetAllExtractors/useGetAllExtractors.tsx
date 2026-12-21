import type { GetAllExtractors } from "@citadel/specs/src/projects/satisfactory/endpoint/getAllExtractorsEndpoint.interface";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../../common/api/fetch/fetchHandler";
import { loopRequestDelay } from "../../../dictionaries/loopRequestDelay";
import { extractorsDtoToFmMapper } from "./extractorsDtoToFmMapper";

export function useGetAllExtractors() {
	const {
		data: extractorsDto,
		error,
		isPending,
		isFetching,
		isRefetching,
		refetch,
	} = useQuery<GetAllExtractors["response"], GetAllExtractors["error"]>({
		queryKey: ["getExtractor"],
		queryFn: async () => {
			return fetchHandler<GetAllExtractors>(
				{
					url: "/getExtractor",
					method: HttpMethodEnum.GET,
					protected: false,
				},
				{ urlDomain: "http://localhost:8080" },
			);
		},
		refetchInterval: loopRequestDelay.getExtractor,
	});

	const extractorsFm = extractorsDtoToFmMapper(extractorsDto?.data ?? []);

	return {
		data: extractorsFm,
		error,
		isPending,
		isFetching,
		isRefetching,
		refetch,
	};
}
