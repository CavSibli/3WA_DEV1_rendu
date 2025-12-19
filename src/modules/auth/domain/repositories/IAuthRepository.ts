import type { User } from "../entities/User";
import type { RegisterFormData } from "../entities/RegisterFormData";

/**
 * Interface du repository d'authentification
 * Respect du principe Dependency Inversion (SOLID)
 * 
 * Les composants dépendent de cette abstraction, pas de l'implémentation concrète
 */
export interface IAuthRepository {
	/**
	 * Connecte un utilisateur avec son email et mot de passe
	 * @param email - Email de l'utilisateur
	 * @param password - Mot de passe de l'utilisateur
	 * @returns Promise<User> - L'utilisateur connecté
	 * @throws Error si les identifiants sont invalides
	 */
	login(email: string, password: string): Promise<User>;

	/**
	 * Inscrit un nouvel utilisateur
	 * @param userData - Données du formulaire d'inscription
	 * @returns Promise<User> - L'utilisateur créé
	 * @throws Error si l'inscription échoue (email déjà utilisé, etc.)
	 */
	register(userData: RegisterFormData): Promise<User>;
}

