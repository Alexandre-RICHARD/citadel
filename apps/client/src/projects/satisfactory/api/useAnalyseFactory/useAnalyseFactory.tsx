import { useQuery } from "@tanstack/react-query";

import { findFactoryIssues } from "../../helper/optimisation/findFactoryIssues";
import { fetchFactory } from "./fetchFactory";

// Une photo de l'usine, prise seulement à la demande
export function useAnalyseFactory() {
	const { data, isError, isFetching, dataUpdatedAt, refetch } = useQuery({
		queryKey: ["analyseFactory"],
		queryFn: async () => {
			const factory = await fetchFactory();
			return {
				machineCount: factory.machines.length,
				issues: findFactoryIssues(factory),
			};
		},
		enabled: false,
		retry: false,
	});

	return {
		analysis: data,
		analysedAt: dataUpdatedAt,
		isError,
		isAnalysing: isFetching,
		analyse: refetch,
	};
}
