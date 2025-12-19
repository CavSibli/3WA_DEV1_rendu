/**
 * Données du formulaire de profil (mise à jour)
 * 
 * Permet de mettre à jour les informations de l'utilisateur
 * Le mot de passe n'est pas inclus ici (géré séparément si nécessaire)
 */
export interface ProfileFormData {
	/** Prénom de l'utilisateur */
	firstName: string;
	/** Nom de famille de l'utilisateur */
	lastName: string;
	/** Email de l'utilisateur */
	email: string;
}

