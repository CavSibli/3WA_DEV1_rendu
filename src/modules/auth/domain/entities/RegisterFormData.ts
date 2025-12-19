/**
 * Données du formulaire d'inscription
 * 
 * Tous les champs sont requis pour valider le formulaire
 */
export interface RegisterFormData {
	/** Email de l'utilisateur (doit être unique) */
	email: string;
	/** Prénom de l'utilisateur */
	firstName: string;
	/** Nom de famille de l'utilisateur */
	lastName: string;
	/** Mot de passe (doit respecter les critères de validation) */
	password: string;
}

