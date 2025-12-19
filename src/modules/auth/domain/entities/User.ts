/**
 * Entité User représentant un utilisateur dans le système
 * 
 * Cette entité suit le principe Domain-Driven Design (DDD)
 * et représente l'agrégat racine du domaine utilisateur.
 */
export interface User {
	/** Identifiant unique de l'utilisateur */
	id: string;
	/** Email de l'utilisateur (utilisé pour la connexion) */
	email: string;
	/** Prénom de l'utilisateur */
	firstName: string;
	/** Nom de famille de l'utilisateur */
	lastName: string;
	/** Mot de passe (optionnel, ne sera pas inclus dans les réponses API pour des raisons de sécurité) */
	password?: string;
}

