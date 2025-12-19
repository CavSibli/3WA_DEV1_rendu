import type { IAuthRepository } from "../../domain/repositories/IAuthRepository";
import type { User } from "../../domain/entities/User";
import type { RegisterFormData } from "../../domain/entities/RegisterFormData";

/**
 * Implémentation mock du repository d'authentification
 * 
 * Cette implémentation utilise localStorage pour simuler la persistance.
 * Dans un environnement de production, cette classe serait remplacée par
 * une implémentation qui fait des appels API réels.
 * 
 * Respect du principe Liskov Substitution (SOLID) :
 * - Implémente correctement IAuthRepository
 * - Peut être substituée par une autre implémentation sans casser le code
 */
export class AuthRepository implements IAuthRepository {
	private readonly USERS_STORAGE_KEY = "users";
	private readonly CURRENT_USER_STORAGE_KEY = "currentUser";

	/**
	 * Connecte un utilisateur avec son email et mot de passe
	 * @param email - Email de l'utilisateur
	 * @param password - Mot de passe de l'utilisateur
	 * @returns Promise<User> - L'utilisateur connecté (sans le mot de passe)
	 * @throws Error si les identifiants sont invalides
	 */
	async login(email: string, password: string): Promise<User> {
		// Simuler un délai réseau
		await this.simulateNetworkDelay();

		const users = this.getStoredUsers();
		const user = users.find(
			(u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
		);

		if (!user) {
			throw new Error("Identifiants invalides");
		}

		// Stocker l'utilisateur connecté
		const userWithoutPassword = { ...user, password: undefined };
		this.setCurrentUser(userWithoutPassword);

		return userWithoutPassword;
	}

	/**
	 * Inscrit un nouvel utilisateur
	 * @param userData - Données du formulaire d'inscription
	 * @returns Promise<User> - L'utilisateur créé (sans le mot de passe)
	 * @throws Error si l'inscription échoue (email déjà utilisé, etc.)
	 */
	async register(userData: RegisterFormData): Promise<User> {
		// Simuler un délai réseau
		await this.simulateNetworkDelay();

		const users = this.getStoredUsers();

		// Vérifier si l'email existe déjà (insensible à la casse)
		if (users.some((u) => u.email.toLowerCase() === userData.email.toLowerCase())) {
			throw new Error("Cet email est déjà utilisé");
		}

		// Créer le nouvel utilisateur
		const newUser: User & { password: string } = {
			id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
			email: userData.email,
			firstName: userData.firstName,
			lastName: userData.lastName,
			password: userData.password,
		};

		// Sauvegarder
		users.push(newUser);
		this.saveUsers(users);

		// Connecter automatiquement après inscription
		const userWithoutPassword = { ...newUser, password: undefined };
		this.setCurrentUser(userWithoutPassword);

		return userWithoutPassword;
	}

	/**
	 * Récupère tous les utilisateurs stockés
	 */
	private getStoredUsers(): Array<User & { password: string }> {
		try {
			const stored = localStorage.getItem(this.USERS_STORAGE_KEY);
			return stored ? JSON.parse(stored) : [];
		} catch (error) {
			console.error("Erreur lors de la lecture des utilisateurs:", error);
			return [];
		}
	}

	/**
	 * Sauvegarde la liste des utilisateurs
	 */
	private saveUsers(users: Array<User & { password: string }>): void {
		try {
			localStorage.setItem(this.USERS_STORAGE_KEY, JSON.stringify(users));
		} catch (error) {
			console.error("Erreur lors de la sauvegarde des utilisateurs:", error);
			throw new Error("Impossible de sauvegarder les données");
		}
	}

	/**
	 * Définit l'utilisateur actuellement connecté
	 */
	private setCurrentUser(user: User): void {
		try {
			localStorage.setItem(this.CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
		} catch (error) {
			console.error("Erreur lors de la sauvegarde de l'utilisateur connecté:", error);
		}
	}

	/**
	 * Simule un délai réseau (pour un comportement plus réaliste)
	 */
	private async simulateNetworkDelay(): Promise<void> {
		return new Promise((resolve) => setTimeout(resolve, 300));
	}
}

