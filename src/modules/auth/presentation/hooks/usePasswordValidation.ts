import { useMemo } from "react";
import { PasswordValidator } from "../../domain/services/PasswordValidator";

/**
 * Type pour les critères de validation du mot de passe
 */
export interface PasswordCriteria {
	length: boolean;
	uppercase: boolean;
	lowercase: boolean;
	digit: boolean;
	special: boolean;
}

/**
 * Hook usePasswordValidation
 * 
 * Fournit une validation en temps réel du mot de passe avec
 * les critères individuels pour l'affichage dans l'UI.
 * 
 * Utilise le service PasswordValidator pour respecter
 * le principe Single Responsibility (SOLID).
 */
export const usePasswordValidation = (password: string) => {
	// Créer le validator une seule fois (memoization)
	const validator = useMemo(() => new PasswordValidator(), []);

	/**
	 * Calcule les critères de validation en temps réel
	 */
	const criteria: PasswordCriteria = useMemo(() => {
		return {
			length: validator.checkCriterion(password, "length"),
			uppercase: validator.checkCriterion(password, "uppercase"),
			lowercase: validator.checkCriterion(password, "lowercase"),
			digit: validator.checkCriterion(password, "digit"),
			special: validator.checkCriterion(password, "special"),
		};
	}, [password, validator]);

	/**
	 * Vérifie si tous les critères sont respectés
	 */
	const isValid = useMemo(() => {
		return (
			criteria.length &&
			criteria.uppercase &&
			criteria.lowercase &&
			criteria.digit &&
			criteria.special
		);
	}, [criteria]);

	/**
	 * Retourne le résultat complet de la validation
	 */
	const validationResult = useMemo(() => {
		return validator.validate(password);
	}, [password, validator]);

	return {
		criteria,
		isValid,
		errors: validationResult.errors,
		validationResult,
	};
};

