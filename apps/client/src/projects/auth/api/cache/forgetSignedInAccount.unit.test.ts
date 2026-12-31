import { QueryClient, QueryObserver } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";

import { authQueryKeys } from "../authQueryKeys";
import { forgetSignedInAccount } from "./forgetSignedInAccount";

describe("forgetSignedInAccount.ts", () => {
	describe("cache", () => {
		it("SHOULD drop every query and mutation of the account WHEN it signs out", () => {
			// Arrange
			const queryClient = new QueryClient();
			queryClient.setQueryData(["gameDeathCounter", "games"], [{ id: 1 }]);
			queryClient.setQueryData(authQueryKeys.sessions(), [{ id: 2 }]);
			queryClient.getMutationCache().build(queryClient, {});

			// Act
			forgetSignedInAccount(queryClient);

			// Assert
			expect(
				queryClient.getQueryData(["gameDeathCounter", "games"]),
			).toBeUndefined();
			expect(
				queryClient.getQueryData(authQueryKeys.sessions()),
			).toBeUndefined();
			expect(queryClient.getMutationCache().getAll()).toHaveLength(0);
		});

		it("SHOULD know nobody is signed in WHEN the account is forgotten", () => {
			// Arrange
			const queryClient = new QueryClient();
			queryClient.setQueryData(authQueryKeys.me(), { username: "alex" });

			// Act
			forgetSignedInAccount(queryClient);

			// Assert
			expect(queryClient.getQueryData(authQueryKeys.me())).toBeNull();
		});

		it("SHOULD tell the open screens WHEN the account is forgotten", () => {
			// Arrange
			const queryClient = new QueryClient();
			queryClient.setQueryData(authQueryKeys.me(), { username: "alex" });
			const observer = new QueryObserver(queryClient, {
				queryKey: authQueryKeys.me(),
				enabled: false,
			});
			const unsubscribe = observer.subscribe(() => undefined);

			// Act
			forgetSignedInAccount(queryClient);

			// Assert
			expect(observer.getCurrentResult().data).toBeNull();
			unsubscribe();
		});

		it("SHOULD ignore the account WHEN its reading was still pending", async () => {
			// Arrange
			const queryClient = new QueryClient();
			const { promise, resolve } = Promise.withResolvers<{
				username: string;
			}>();
			const reading = queryClient
				.fetchQuery({ queryKey: authQueryKeys.me(), queryFn: () => promise })
				.catch(() => undefined);

			// Act
			forgetSignedInAccount(queryClient);
			resolve({ username: "alex" });
			await reading;

			// Assert
			expect(queryClient.getQueryState(authQueryKeys.me())).toMatchObject({
				data: null,
				fetchStatus: "idle",
			});
		});
	});
});
