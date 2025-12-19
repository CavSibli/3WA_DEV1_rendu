import type { ValidationResult } from "./ValidationResult";

/**
 * Interface pour tous les validators
 * 
 * Respect du principe Open/Closed (SOLID) :
 * - Le système est ouvert à l'extension (nouveaux validators)
 * - Fermé à la modification (interface stable)
 * 
 * Permet de créer de nouveaux validators sans modifier le code existant
 */
export interface IValidator<T = string> {
	/**
	 * Valide une valeur
	 * @param value - La valeur à valider
	 * @returns ValidationResult - Le résultat de la validation
	 */
	validate(value: T): ValidationResult;
}

