import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { loginAsync, clearError } from "../../store/authSlice";
import type { LoginFormData } from "../../domain/entities/LoginFormData";

/**
 * Hook useLogin - Pattern Presenter
 * 
 * Séparation claire entre la logique métier et l'UI :
 * - Gère toute la logique de connexion
 * - Utilise le store Redux pour les actions
 * - Retourne uniquement ce dont l'UI a besoin
 * 
 * Avantages :
 * - Logique réutilisable
 * - Facile à tester
 * - Composants UI simplifiés
 */
export const useLogin = () => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	// Sélectionner l'état depuis le store
	const { user, isLoading, error } = useAppSelector((state) => state.auth);

	/**
	 * Gère la soumission du formulaire de connexion
	 * 
	 * @param formData - Données du formulaire (email, password)
	 */
	const handleSubmit = useCallback(
		async (formData: LoginFormData) => {
			// Réinitialiser l'erreur précédente
			dispatch(clearError());

			try {
				// Dispatcher l'action asynchrone de connexion
				const result = await dispatch(
					loginAsync({
						email: formData.email,
						password: formData.password,
					})
				).unwrap();

				// Si la connexion réussit, rediriger vers le profil
				if (result) {
					navigate("/profile");
				}
			} catch (err) {
				// L'erreur est déjà gérée par le slice Redux
				// On peut ajouter ici une logique supplémentaire si nécessaire
				console.error("Erreur de connexion:", err);
			}
		},
		[dispatch, navigate]
	);

	return {
		handleSubmit,
		isLoading,
		error,
		user, // Utile pour vérifier si l'utilisateur est connecté
	};
};

