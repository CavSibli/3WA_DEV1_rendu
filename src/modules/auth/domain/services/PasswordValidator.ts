import type { IValidator } from "./IValidator";
import type { ValidationResult } from "./ValidationResult";
import {
	createValidResult,
	createInvalidResult,
} from "./ValidationResult";

/**
 * Validator pour les mots de passe
 * 
 * Respect du principe Single Responsibility (SOLID) :
 * - Une seule responsabilité : valider les mots de passe selon des critères spécifiques
 * 
 * Critères de validation :
 * - Longueur minimale : 12 caractères
 * - Au moins une majuscule
 * - Au moins une minuscule
 * - Au moins un chiffre
 * - Au moins un caractère spécial
 */
export class PasswordValidator implements IValidator<string> {
	private readonly MIN_LENGTH = 12;

	validate(password: string): ValidationResult {
		const errors: string[] = [];

		// Vérification de la longueur
		if (password.length < this.MIN_LENGTH) {
			errors.push(
				`Le mot de passe doit contenir au moins ${this.MIN_LENGTH} caractères`
			);
		}

		// Vérification d'au moins une majuscule
		if (!/[A-Z]/.test(password)) {
			errors.push(
				"Le mot de passe doit contenir au moins une majuscule"
			);
		}

		// Vérification d'au moins une minuscule
		if (!/[a-z]/.test(password)) {
			errors.push(
				"Le mot de passe doit contenir au moins une minuscule"
			);
		}

		// Vérification d'au moins un chiffre
		if (!/[0-9]/.test(password)) {
			errors.push("Le mot de passe doit contenir au moins un chiffre");
		}

		// Vérification d'au moins un caractère spécial
		if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
			errors.push(
				"Le mot de passe doit contenir au moins un caractère spécial"
			);
		}

		return errors.length === 0
			? createValidResult()
			: createInvalidResult(errors);
	}

	/**
	 * Vérifie un critère spécifique du mot de passe
	 * Utile pour l'affichage en temps réel dans l'UI
	 */
	checkCriterion(
		password: string,
		criterion: "length" | "uppercase" | "lowercase" | "digit" | "special"
	): boolean {
		switch (criterion) {
			case "length":
				return password.length >= this.MIN_LENGTH;
			case "uppercase":
				return /[A-Z]/.test(password);
			case "lowercase":
				return /[a-z]/.test(password);
			case "digit":
				return /[0-9]/.test(password);
			case "special":
				return /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
			default:
				return false;
		}
	}
}

