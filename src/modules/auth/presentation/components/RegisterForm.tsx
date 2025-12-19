import { useState, useMemo, type FormEvent } from "react";
import {
	Box,
	TextField,
	Button,
	Typography,
	Alert,
	CircularProgress,
	Paper,
} from "@mui/material";
import { useRegister } from "../hooks/useRegister";
import { usePasswordValidation } from "../hooks/usePasswordValidation";
import { PasswordStrengthIndicator } from "./PasswordStrengthIndicator";
import { EmailValidator } from "../../domain/services";
import type { RegisterFormData } from "../../domain/entities/RegisterFormData";

/**
 * Composant RegisterForm
 * 
 * Formulaire d'inscription avec Material-UI
 * Utilise les hooks useRegister et usePasswordValidation pour la logique métier (Pattern Presenter)
 * Validation en temps réel avec affichage des critères de mot de passe
 */
export const RegisterForm = () => {
	const { handleSubmit, isLoading, error } = useRegister();
	const [formData, setFormData] = useState<RegisterFormData & { confirmPassword: string }>({
		email: "",
		firstName: "",
		lastName: "",
		password: "",
		confirmPassword: "",
	});
	const [fieldErrors, setFieldErrors] = useState<
		Partial<Record<keyof RegisterFormData | "confirmPassword", string>>
	>({});

	// Validation du mot de passe en temps réel
	const passwordValidation = usePasswordValidation(formData.password);
	
	// Validator d'email (créé une seule fois)
	const emailValidator = useMemo(() => new EmailValidator(), []);
	
	// Validation de l'email en temps réel
	const emailValidation = useMemo(() => {
		if (!formData.email) {
			return { isValid: false, errors: [] };
		}
		return emailValidator.validate(formData.email);
	}, [formData.email, emailValidator]);

	/**
	 * Gère le changement de valeur d'un champ
	 */
	const handleChange = (field: keyof typeof formData) => (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const value = event.target.value;
		setFormData((prev) => ({ ...prev, [field]: value }));
		
		// Réinitialiser l'erreur du champ
		if (fieldErrors[field]) {
			setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
		}
	};

	/**
	 * Valide le formulaire avant soumission
	 */
	const validateForm = (): boolean => {
		const errors: Partial<Record<keyof typeof formData, string>> = {};
		
		if (!formData.email.trim()) {
			errors.email = "L'email est requis";
		}
		
		if (!formData.firstName.trim()) {
			errors.firstName = "Le prénom est requis";
		}
		
		if (!formData.lastName.trim()) {
			errors.lastName = "Le nom est requis";
		}
		
		if (!formData.password) {
			errors.password = "Le mot de passe est requis";
		} else if (!passwordValidation.isValid) {
			errors.password = "Le mot de passe ne respecte pas tous les critères";
		}
		
		if (!formData.confirmPassword) {
			errors.confirmPassword = "La confirmation du mot de passe est requise";
		} else if (formData.password !== formData.confirmPassword) {
			errors.confirmPassword = "Les mots de passe ne correspondent pas";
		}
		
		setFieldErrors(errors);
		return Object.keys(errors).length === 0;
	};

	/**
	 * Gère la soumission du formulaire
	 */
	const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		
		if (!validateForm()) {
			return;
		}
		
		// Extraire seulement les champs nécessaires pour l'inscription
		const registerData: RegisterFormData = {
			email: formData.email,
			firstName: formData.firstName,
			lastName: formData.lastName,
			password: formData.password,
		};
		
		await handleSubmit(registerData);
	};

	// Calculer si le formulaire est valide (SOLID : responsabilité du composant pour l'UI)
	const isFormValid = useMemo(() => {
		// Vérifier que tous les champs sont remplis
		const allFieldsFilled =
			formData.email.trim() !== "" &&
			formData.firstName.trim() !== "" &&
			formData.lastName.trim() !== "" &&
			formData.password !== "" &&
			formData.confirmPassword !== "";

		if (!allFieldsFilled) {
			return false;
		}

		// Vérifier la validation de l'email
		if (!emailValidation.isValid) {
			return false;
		}

		// Vérifier la validation du mot de passe
		if (!passwordValidation.isValid) {
			return false;
		}

		// Vérifier que les mots de passe correspondent
		if (formData.password !== formData.confirmPassword) {
			return false;
		}

		return true;
	}, [formData, emailValidation.isValid, passwordValidation.isValid]);

	return (
		<Paper
			elevation={3}
			sx={{
				padding: 4,
				maxWidth: 500,
				width: "100%",
				mx: "auto",
			}}
		>
			<Typography variant="h4" component="h1" gutterBottom align="center">
				Inscription
			</Typography>
			<Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
				Créez votre compte EventHub
			</Typography>

			<form onSubmit={onSubmit}>
				<Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
					{/* Champ Prénom */}
					<TextField
						label="Prénom"
						value={formData.firstName}
						onChange={handleChange("firstName")}
						error={!!fieldErrors.firstName}
						helperText={fieldErrors.firstName}
						required
						fullWidth
						disabled={isLoading}
						autoComplete="given-name"
					/>

					{/* Champ Nom */}
					<TextField
						label="Nom"
						value={formData.lastName}
						onChange={handleChange("lastName")}
						error={!!fieldErrors.lastName}
						helperText={fieldErrors.lastName}
						required
						fullWidth
						disabled={isLoading}
						autoComplete="family-name"
					/>

					{/* Champ Email */}
					<TextField
						label="Email"
						type="email"
						value={formData.email}
						onChange={handleChange("email")}
						error={!!fieldErrors.email}
						helperText={fieldErrors.email}
						required
						fullWidth
						disabled={isLoading}
						autoComplete="email"
					/>

					{/* Champ Mot de passe */}
					<TextField
						label="Mot de passe"
						type="password"
						value={formData.password}
						onChange={handleChange("password")}
						error={!!fieldErrors.password}
						helperText={fieldErrors.password}
						required
						fullWidth
						disabled={isLoading}
						autoComplete="new-password"
					/>

					{/* Affichage des critères de validation du mot de passe */}
					{formData.password && (
						<PasswordStrengthIndicator
							criteria={passwordValidation.criteria}
							isValid={passwordValidation.isValid}
						/>
					)}

					{/* Champ Confirmation mot de passe */}
					<TextField
						label="Confirmer le mot de passe"
						type="password"
						value={formData.confirmPassword}
						onChange={handleChange("confirmPassword")}
						error={!!fieldErrors.confirmPassword}
						helperText={fieldErrors.confirmPassword}
						required
						fullWidth
						disabled={isLoading}
						autoComplete="new-password"
					/>

					{/* Message d'erreur global */}
					{error && (
						<Alert severity="error" onClose={() => {}}>
							{error}
						</Alert>
					)}

					{/* Bouton de soumission */}
					<Button
						type="submit"
						variant="contained"
						fullWidth
						size="large"
						disabled={!isFormValid || isLoading}
						sx={{ mt: 2 }}
					>
						{isLoading ? (
							<>
								<CircularProgress size={20} sx={{ mr: 1 }} />
								Inscription...
							</>
						) : (
							"S'inscrire"
						)}
					</Button>
				</Box>
			</form>
		</Paper>
	);
};

