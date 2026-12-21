// Une machine sépare deux réseaux : ce qu'elle prend et ce qu'elle rend ne se mélangent pas
export function getMachineNodes(machineId: string): {
	input: string;
	output: string;
} {
	return { input: `in:${machineId}`, output: `out:${machineId}` };
}
