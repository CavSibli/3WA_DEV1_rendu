import type { IValidator } from "./IValidator";
import type { ValidationResult } from "./ValidationResult";
import {
	createValidResult,
	createInvalidResult,
} from "./ValidationResult";

/**
 * Validator composite qui compose plusieurs validators
 * 
 * Respect du principe Open/Closed (SOLID) :
 * - Ouvert à l'extension : peut ajouter de nouveaux validators sans modification
 * - Fermé à la modification : la structure de base reste stable
 * 
 * Utilise la composition pour combiner plusieurs validators
 */
export class FormValidator<T extends Record<string, unknown>>
	implements IValidator<T>
{
	private validators: Map<keyof T, IValidator> = new Map();

	/**
	 * Ajoute un validator pour un champ spécifique
	 * 
	 * Permet d'étendre la validation sans modifier le code existant
	 * (Open/Closed Principle)
	 */
	addValidator<Field extends keyof T>(
		field: Field,
		validator: IValidator<T[Field]>
	): this {
		this.validators.set(field, validator);
		return this;
	}

	/**
	 * Valide tous les champs du formulaire
	 * 
	 * Combine les résultats de tous les validators
	 */
	validate(formData: T): ValidationResult {
		const allErrors: string[] = [];
		let hasErrors = false;

		// Valider chaque champ avec son validator associé
		for (const [field, validator] of this.validators.entries()) {
			const value = formData[field];
			const result = validator.validate(value as string);

			if (!result.isValid) {
				hasErrors = true;
				// Préfixer les erreurs avec le nom du champ pour plus de clarté
				const fieldErrors = result.errors.map(
					(error) => `${String(field)}: ${error}`
				);
				allErrors.push(...fieldErrors);
			}
		}

		return hasErrors
			? createInvalidResult(allErrors)
			: createValidResult();
	}

	/**
	 * Valide un champ spécifique
	 * Utile pour la validation en temps réel dans l'UI
	 */
	validateField<Field extends keyof T>(
		field: Field,
		value: T[Field]
	): ValidationResult {
		const validator = this.validators.get(field);
		if (!validator) {
			return createValidResult();
		}
		return validator.validate(value as string);
	}
}

