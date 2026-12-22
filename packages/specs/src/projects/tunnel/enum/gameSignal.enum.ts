/**
 * Les messages éphémères du présentateur, relayés aux écrans sans être enregistrés. INTENT : un bouton touché, pendant
 * la seconde où l'on peut encore se raviser ; HOVER : un thème survolé pour l'équipe ; DIALOG : une fenêtre de
 * confirmation ouverte, puis le choix touché ; CLEAR : plus rien à montrer
 */
export enum GameSignalEnum {
	INTENT = "intent",
	HOVER = "hover",
	DIALOG = "dialog",
	CLEAR = "clear",
}
