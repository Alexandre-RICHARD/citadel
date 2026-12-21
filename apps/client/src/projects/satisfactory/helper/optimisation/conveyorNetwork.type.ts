import type { FlowLink } from "./flowLink.type";

// Un ensemble de convoyeurs qui communiquent, entre des machines qui y versent et d'autres qui y puisent
export type ConveyorNetwork = {
	links: FlowLink[];
	nodes: Set<string>;
	// Bouts de chaîne qui prennent tout ce qui arrive : conteneur, gare, puits, générateur…
	absorberNodes: string[];
	// Points d'où arrive un débit que l'on ne connaît pas : gare, conteneur rempli à la main…
	unknownSourceNodes: string[];
};
