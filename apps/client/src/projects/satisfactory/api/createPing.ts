import type { Location } from "../type/location.type";

// Pose un ping dans le jeu ; location est en centimètres
export function createPing({ x, y, z }: Location): void {
	fetch("http://localhost:8080/createPing", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"X-FRM-Authorization": "KDVKiXnanuHupsxp08MTMVhYI0xl9dM3",
		},
		body: JSON.stringify({ x, y, z }),
	}).catch((error: unknown) => {
		console.error(error);
	});
}
