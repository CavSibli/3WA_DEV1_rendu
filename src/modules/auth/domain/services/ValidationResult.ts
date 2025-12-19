/**
 * Résultat d'une validation
 * 
 * Utilisé par tous les validators pour retourner un résultat standardisé
 */
export interface ValidationResult {
	/** Indique si la validation a réussi */
	isValid: boolean;
	/** Liste des erreurs de validation (vide si isValid = true) */
	errors: string[];
}

/**
 * Crée un résultat de validation valide
 */
export const createValidResult = (): ValidationResult => ({
	isValid: true,
	errors: [],
});

/**
 * Crée un résultat de validation invalide avec des erreurs
 */
export const createInvalidResult = (errors: string[]): ValidationResult => ({
	isValid: false,
	errors,
});

