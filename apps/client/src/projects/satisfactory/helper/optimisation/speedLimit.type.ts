// Ce qui empêche une machine d'aller plus vite : l'aval n'en prend pas plus (demand), ou l'amont n'en donne pas assez (supply)
export type SpeedLimit = {
	side: "demand" | "supply";
	itemClassName: string;
};
