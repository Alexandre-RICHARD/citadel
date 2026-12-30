/**
 * Les messages éphémères du présentateur, relayés aux écrans sans être enregistrés. INTENT : un bouton touché, pendant
 * la seconde où l'on peut encore se raviser ; HOVER : un thème survolé pour l'équipe ; DIALOG : une fenêtre de
 * confirmation ouverte, puis le choix touché ; TEAM_PRESENTATION : l'équipe présentée avant le lancement ; STATS :
 * l'écran du défilé des stats, après le verrouillage ; CLEAR : plus rien à montrer
 */
export enum GameSignalEnum {
	INTENT = "intent",
	HOVER = "hover",
	DIALOG = "dialog",
	TEAM_PRESENTATION = "team_presentation",
	STATS = "stats",
	CLEAR = "clear",
}
