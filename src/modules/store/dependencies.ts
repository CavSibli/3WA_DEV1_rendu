import type { IAuthRepository } from "../auth/domain/repositories/IAuthRepository";
import type { IUserRepository } from "../user/domain/repositories/IUserRepository";

/**
 * Configuration des dépendances de l'application
 * 
 * Utilise l'injection de dépendances pour respecter le principe
 * Dependency Inversion (SOLID).
 * 
 * Les dépendances sont injectées dans le store Redux via le thunk middleware,
 * permettant aux thunks d'accéder aux repositories sans créer de couplage fort.
 */
export interface Dependencies {
	authRepository: IAuthRepository;
	userRepository: IUserRepository;
}