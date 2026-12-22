// Codes d'erreur métier du Tunnel, partagés entre les endpoints
export enum TunnelErrorCodeEnum {
	// Le thème n'existe pas, appartient à un autre compte, ou est public alors que l'action demande d'en être
	// propriétaire
	THEME_NOT_FOUND = "THEME_NOT_FOUND",
	THEME_NAME_TAKEN = "THEME_NAME_TAKEN",
	QUESTION_NOT_FOUND = "QUESTION_NOT_FOUND",
}
