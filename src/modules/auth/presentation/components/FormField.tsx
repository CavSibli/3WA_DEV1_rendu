import { TextField } from "@mui/material";
import type { TextFieldProps } from "@mui/material";

/**
 * Props du composant FormField
 */
interface FormFieldProps extends Omit<TextFieldProps, "error" | "helperText"> {
	/** Erreur à afficher */
	error?: string;
	/** Texte d'aide */
	helperText?: string;
}

/**
 * Composant FormField
 * 
 * Champ de formulaire réutilisable avec gestion standardisée des erreurs
 * Encapsule TextField de Material-UI avec des props simplifiées
 */
export const FormField = ({
	error,
	helperText,
	...textFieldProps
}: FormFieldProps) => {
	return (
		<TextField
			{...textFieldProps}
			error={!!error}
			helperText={error || helperText}
		/>
	);
};

