import type { GetAllGenerators } from "@citadel/specs/src/projects/satisfactory/endpoint/getAllGeneratorsEndpoint.interface";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQuery } from "@tanstack/react-query";

import { fetchHandler } from "../../../../../common/api/fetch/fetchHandler";
import { loopRequestDelay } from "../../../dictionaries/loopRequestDelay";
import { generatorsDtoToFmMapper } from "./generatorsDtoToFmMapper";

export function useGetAllGenerators() {
	const {
		data: generatorsDto,
		error,
		isPending,
		isFetching,
		isRefetching,
		refetch,
	} = useQuery<GetAllGenerators["response"], GetAllGenerators["error"]>({
		queryKey: ["getGenerators"],
		queryFn: async () => {
			return fetchHandler<GetAllGenerators>(
				{
					url: "/getGenerators",
					method: HttpMethodEnum.GET,
					protected: false,
				},
				{ urlDomain: "http://localhost:8080" },
			);
		},
		refetchInterval: loopRequestDelay.getGenerator,
	});

	const generatorsFm = generatorsDtoToFmMapper(generatorsDto?.data ?? []);

	return {
		data: generatorsFm,
		error,
		isPending,
		isFetching,
		isRefetching,
		refetch,
	};
}
