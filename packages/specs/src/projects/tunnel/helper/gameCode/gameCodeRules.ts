// Le code qui ouvre l'écran joueurs : 8 caractères sans ambiguïté à l'œil (ni 0, O, 1, I, L), soit 31 symboles et
// environ 850 milliards de combinaisons
export const gameCodeRules = {
	alphabet: "23456789ABCDEFGHJKMNPQRSTUVWXYZ",
	length: 8,
} as const;
