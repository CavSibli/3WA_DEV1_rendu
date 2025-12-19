import { useCallback, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { registerAsync, clearError } from "../../store/authSlice";
import type { RegisterFormData } from "../../domain/entities/RegisterFormData";
import { EmailValidator, PasswordValidator } from "../../domain/services";

/**
 * Hook useRegister - Pattern Presenter
 * 
 * Séparation claire entre la logique métier et l'UI :
 * - Gère toute la logique d'inscription
 * - Validation en temps réel des champs
 * - Utilise le store Redux pour les actions
 * - Retourne uniquement ce dont l'UI a besoin
 * 
 * Avantages :
 * - Logique réutilisable
 * - Facile à tester
 * - Composants UI simplifiés
 * - Validation centralisée
 */
export const useRegister = () => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	// Sélectionner l'état depuis le store
	const { user, isLoading, error } = useAppSelector((state) => state.auth);

	// État local pour la validation en temps réel
	const [formData, setFormData] = useState<Partial<RegisterFormData>>({});

	// Créer les validators une seule fois (memoization)
	const emailValidator = useMemo(() => new EmailValidator(), []);
	const passwordValidator = useMemo(() => new PasswordValidator(), []);

	/**
	 * Valide un champ spécifique en temps réel
	 */
	const validateField = useCallback(
		(field: keyof RegisterFormData, value: string) => {
			if (field === "email") {
				return emailValidator.validate(value);
			}
			if (field === "password") {
				return passwordValidator.validate(value);
			}
			// Pour firstName et lastName, on vérifie juste qu'ils ne sont pas vides
			if (field === "firstName" || field === "lastName") {
				return {
					isValid: value.trim().length > 0,
					errors: value.trim().length === 0 ? [`Le champ ${field} est requis`] : [],
				};
			}
			return { isValid: true, errors: [] };
		},
		[emailValidator, passwordValidator]
	);

	/**
	 * Met à jour les données du formulaire et valide en temps réel
	 */
	const updateField = useCallback(
		(field: keyof RegisterFormData, value: string) => {
			const newFormData = { ...formData, [field]: value };
			setFormData(newFormData);

			// Valider le champ mis à jour
			return validateField(field, value);
		},
		[formData, validateField]
	);

	/**
	 * Valide tout le formulaire
	 */
	const validateForm = useCallback(
		(data: RegisterFormData): boolean => {
			// Valider tous les champs
			const emailResult = emailValidator.validate(data.email);
			const passwordResult = passwordValidator.validate(data.password);
			const firstNameValid = data.firstName.trim().length > 0;
			const lastNameValid = data.lastName.trim().length > 0;

			return (
				emailResult.isValid &&
				passwordResult.isValid &&
				firstNameValid &&
				lastNameValid
			);
		},
		[emailValidator, passwordValidator]
	);

	/**
	 * Vérifie si le formulaire est valide
	 */
	const isValid = useMemo(() => {
		if (
			!formData.email ||
			!formData.password ||
			!formData.firstName ||
			!formData.lastName
		) {
			return false;
		}

		const fullFormData: RegisterFormData = {
			email: formData.email,
			password: formData.password,
			firstName: formData.firstName,
			lastName: formData.lastName,
		};

		return validateForm(fullFormData);
	}, [formData, validateForm]);

	/**
	 * Récupère les erreurs de validation pour un champ
	 */
	const getFieldErrors = useCallback(
		(field: keyof RegisterFormData): string[] => {
			if (!formData[field]) {
				return [];
			}
			const result = validateField(field, formData[field] as string);
			return result.errors;
		},
		[formData, validateField]
	);

	/**
	 * Gère la soumission du formulaire d'inscription
	 * 
	 * @param data - Données du formulaire
	 */
	const handleSubmit = useCallback(
		async (data: RegisterFormData) => {
			// Réinitialiser l'erreur précédente
			dispatch(clearError());

			// Valider le formulaire avant soumission
			if (!validateForm(data)) {
				return;
			}

			try {
				// Dispatcher l'action asynchrone d'inscription
				const result = await dispatch(registerAsync(data)).unwrap();

				// Si l'inscription réussit, rediriger vers le profil
				if (result) {
					navigate("/profile");
				}
			} catch (err) {
				// L'erreur est déjà gérée par le slice Redux
				// On peut ajouter ici une logique supplémentaire si nécessaire
				console.error("Erreur d'inscription:", err);
			}
		},
		[dispatch, navigate, validateForm]
	);

	return {
		handleSubmit,
		updateField,
		validateField,
		getFieldErrors,
		isValid,
		isLoading,
		error,
		user, // Utile pour vérifier si l'utilisateur est connecté
	};
};

