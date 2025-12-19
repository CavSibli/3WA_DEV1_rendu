import type { IUserRepository } from "../../domain/repositories/IUserRepository";
import type { User } from "../../../auth/domain/entities/User";
import type { ProfileFormData } from "../../domain/entities/ProfileFormData";

/**
 * Implémentation mock du repository utilisateur
 * 
 * Cette implémentation utilise localStorage pour simuler la persistance.
 * Dans un environnement de production, cette classe serait remplacée par
 * une implémentation qui fait des appels API réels.
 * 
 * Respect du principe Liskov Substitution (SOLID) :
 * - Implémente correctement IUserRepository
 * - Peut être substituée par une autre implémentation sans casser le code
 */
export class UserRepository implements IUserRepository {
	private readonly USERS_STORAGE_KEY = "users";
	private readonly CURRENT_USER_STORAGE_KEY = "currentUser";

	/**
	 * Récupère l'utilisateur actuellement connecté
	 * @returns Promise<User> - L'utilisateur actuel (sans le mot de passe)
	 * @throws Error si aucun utilisateur n'est connecté
	 */
	async getCurrentUser(): Promise<User> {
		// Simuler un délai réseau
		await this.simulateNetworkDelay();

		try {
			const stored = localStorage.getItem(this.CURRENT_USER_STORAGE_KEY);
			if (!stored) {
				throw new Error("Aucun utilisateur connecté");
			}

			const user = JSON.parse(stored);
			return { ...user, password: undefined };
		} catch (error) {
			if (error instanceof Error && error.message === "Aucun utilisateur connecté") {
				throw error;
			}
			console.error("Erreur lors de la récupération de l'utilisateur:", error);
			throw new Error("Erreur lors de la récupération de l'utilisateur");
		}
	}

	/**
	 * Met à jour les informations de l'utilisateur
	 * @param userData - Données du formulaire de profil
	 * @returns Promise<User> - L'utilisateur mis à jour (sans le mot de passe)
	 * @throws Error si la mise à jour échoue
	 */
	async updateUser(userData: ProfileFormData): Promise<User> {
		// Simuler un délai réseau
		await this.simulateNetworkDelay();

		const currentUser = await this.getCurrentUser();
		const users = this.getStoredUsers();

		// Trouver et mettre à jour l'utilisateur
		const userIndex = users.findIndex((u) => u.id === currentUser.id);
		if (userIndex === -1) {
			throw new Error("Utilisateur introuvable");
		}

		// Vérifier si l'email est déjà utilisé par un autre utilisateur
		const emailExists = users.some(
			(u, index) =>
				index !== userIndex &&
				u.email.toLowerCase() === userData.email.toLowerCase()
		);
		if (emailExists) {
			throw new Error("Cet email est déjà utilisé par un autre utilisateur");
		}

		// Mettre à jour les données
		const updatedUser: User = {
			...users[userIndex],
			email: userData.email,
			firstName: userData.firstName,
			lastName: userData.lastName,
		};

		// Sauvegarder les modifications
		users[userIndex] = updatedUser as User & { password: string };
		this.saveUsers(users);
		this.setCurrentUser(updatedUser);

		return { ...updatedUser, password: undefined };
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

