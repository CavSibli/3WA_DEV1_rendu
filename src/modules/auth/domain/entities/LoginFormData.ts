/**
 * Données du formulaire de connexion
 * 
 * Les deux champs sont requis pour se connecter
 */
export interface LoginFormData {
	/** Email de l'utilisateur */
	email: string;
	/** Mot de passe de l'utilisateur */
	password: string;
}

