import type { User } from "../../auth/domain/entities/User";
import type { ProfileFormData } from "../entities/ProfileFormData";

/**
 * Interface du repository utilisateur
 * Respect du principe Dependency Inversion (SOLID)
 * 
 * Les composants dépendent de cette abstraction, pas de l'implémentation concrète
 */
export interface IUserRepository {
	/**
	 * Récupère l'utilisateur actuellement connecté
	 * @returns Promise<User> - L'utilisateur actuel
	 * @throws Error si aucun utilisateur n'est connecté
	 */
	getCurrentUser(): Promise<User>;

	/**
	 * Met à jour les informations de l'utilisateur
	 * @param userData - Données du formulaire de profil
	 * @returns Promise<User> - L'utilisateur mis à jour
	 * @throws Error si la mise à jour échoue
	 */
	updateUser(userData: ProfileFormData): Promise<User>;
}

