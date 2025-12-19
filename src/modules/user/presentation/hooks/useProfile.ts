import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import {
	fetchCurrentUserAsync,
	updateUserAsync,
	clearError,
} from "../../store/userSlice";
import type { ProfileFormData } from "../../domain/entities/ProfileFormData";

/**
 * Hook useProfile - Pattern Presenter
 * 
 * Séparation claire entre la logique métier et l'UI :
 * - Gère toute la logique de profil utilisateur
 * - Charge les données utilisateur au montage
 * - Gère la mise à jour du profil
 * - Utilise le store Redux pour les actions
 * - Retourne uniquement ce dont l'UI a besoin
 * 
 * Avantages :
 * - Logique réutilisable
 * - Facile à tester
 * - Composants UI simplifiés
 */
export const useProfile = () => {
	const dispatch = useAppDispatch();

	// Sélectionner l'état depuis le store
	const { currentUser, isLoading, error } = useAppSelector(
		(state) => state.user
	);

	/**
	 * Charge les données de l'utilisateur actuel
	 * Appelé automatiquement au montage du composant
	 */
	useEffect(() => {
		// Réinitialiser l'erreur précédente
		dispatch(clearError());

		// Charger l'utilisateur actuel
		dispatch(fetchCurrentUserAsync()).catch((err) => {
			console.error("Erreur lors du chargement du profil:", err);
		});
	}, [dispatch]);

	/**
	 * Gère la mise à jour du profil utilisateur
	 * 
	 * @param formData - Données du formulaire de profil
	 */
	const handleUpdate = useCallback(
		async (formData: ProfileFormData) => {
			// Réinitialiser l'erreur précédente
			dispatch(clearError());

			try {
				// Dispatcher l'action asynchrone de mise à jour
				await dispatch(updateUserAsync(formData)).unwrap();
				// La mise à jour réussit, l'état est automatiquement mis à jour par Redux
			} catch (err) {
				// L'erreur est déjà gérée par le slice Redux
				// On peut ajouter ici une logique supplémentaire si nécessaire
				console.error("Erreur lors de la mise à jour du profil:", err);
			}
		},
		[dispatch]
	);

	return {
		user: currentUser,
		handleUpdate,
		isLoading,
		error,
	};
};

