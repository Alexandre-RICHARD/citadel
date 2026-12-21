import type { GetPlayers } from "@citadel/specs/src/projects/satisfactory/endpoint/getPlayersEndpoint.interface";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { playersDtoToPoseMapper } from "./playersDtoToPoseMapper";

const DELAY_AFTER_ERROR_MS = 2000;

export function useGetPlayerPose(refreshDelay: number) {
	const { data, isError, isPending } = useQuery<
		GetPlayers["response"],
		GetPlayers["error"]
	>({
		queryKey: ["getPlayer"],
		queryFn: async () => {
			return fetchHandler<GetPlayers>(
				{
					url: "/getPlayer",
					method: HttpMethodEnum.GET,
					protected: false,
				},
				{ urlDomain: "http://localhost:8080" },
			);
		},
		// La lecture suivante sert déjà de nouvelle tentative
		retry: false,
		refetchInterval: ({ state }) =>
			state.status === "error" ? DELAY_AFTER_ERROR_MS : refreshDelay,
	});

	const pose = useMemo(() => playersDtoToPoseMapper(data?.data ?? []), [data]);

	return { pose, isError, isPending };
}
