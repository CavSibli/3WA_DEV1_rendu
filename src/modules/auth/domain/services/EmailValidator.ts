import type { IValidator } from "./IValidator";
import type { ValidationResult } from "./ValidationResult";
import {
	createValidResult,
	createInvalidResult,
} from "./ValidationResult";

/**
 * Validator pour les adresses email
 * 
 * Respect du principe Single Responsibility (SOLID) :
 * - Une seule responsabilité : valider les adresses email
 */
export class EmailValidator implements IValidator<string> {
	private readonly EMAIL_REGEX =
		/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	validate(email: string): ValidationResult {
		const errors: string[] = [];

		// Vérification que l'email n'est pas vide
		if (!email || email.trim().length === 0) {
			errors.push("L'email est requis");
			return createInvalidResult(errors);
		}

		// Vérification du format de l'email
		if (!this.EMAIL_REGEX.test(email)) {
			errors.push("Le format de l'email est invalide");
		}

		return errors.length === 0
			? createValidResult()
			: createInvalidResult(errors);
	}
}

