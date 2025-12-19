import { useState, FormEvent } from "react";
import {
	Box,
	TextField,
	Button,
	Typography,
	Alert,
	CircularProgress,
	Paper,
} from "@mui/material";
import { useLogin } from "../hooks/useLogin";
import type { LoginFormData } from "../../domain/entities/LoginFormData";

/**
 * Composant LoginForm
 * 
 * Formulaire de connexion avec Material-UI
 * Utilise le hook useLogin pour la logique métier (Pattern Presenter)
 */
export const LoginForm = () => {
	const { handleSubmit, isLoading, error } = useLogin();
	const [formData, setFormData] = useState<LoginFormData>({
		email: "",
		password: "",
	});
	const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});

	/**
	 * Gère le changement de valeur d'un champ
	 */
	const handleChange = (field: keyof LoginFormData) => (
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
		const errors: Partial<Record<keyof LoginFormData, string>> = {};
		
		if (!formData.email.trim()) {
			errors.email = "L'email est requis";
		}
		
		if (!formData.password) {
			errors.password = "Le mot de passe est requis";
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
		
		await handleSubmit(formData);
	};

	const isFormValid = formData.email.trim() !== "" && formData.password !== "";

	return (
		<Paper
			elevation={3}
			sx={{
				padding: 4,
				maxWidth: 400,
				width: "100%",
				mx: "auto",
			}}
		>
			<Typography variant="h4" component="h1" gutterBottom align="center">
				Connexion
			</Typography>
			<Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
				Connectez-vous à votre compte EventHub
			</Typography>

			<form onSubmit={onSubmit}>
				<Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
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
						autoComplete="current-password"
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
								Connexion...
							</>
						) : (
							"Se connecter"
						)}
					</Button>
				</Box>
			</form>
		</Paper>
	);
};

