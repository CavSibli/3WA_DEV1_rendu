import {
	Box,
	Typography,
	List,
	ListItem,
	ListItemIcon,
	ListItemText,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import type { PasswordCriteria } from "../hooks/usePasswordValidation";

/**
 * Props du composant PasswordStrengthIndicator
 */
interface PasswordStrengthIndicatorProps {
	/** Critères de validation du mot de passe */
	criteria: PasswordCriteria;
	/** Indique si le mot de passe est valide */
	isValid?: boolean;
	/** Affiche le titre (optionnel) */
	showTitle?: boolean;
}

/**
 * Composant PasswordStrengthIndicator
 * 
 * Affiche les critères de validation du mot de passe avec des indicateurs visuels
 * Composant réutilisable pour l'affichage des critères de validation
 */
export const PasswordStrengthIndicator = ({
	criteria,
	isValid = false,
	showTitle = true,
}: PasswordStrengthIndicatorProps) => {
	const criteriaList = [
		{
			key: "length" as const,
			label: "Au moins 12 caractères",
			met: criteria.length,
		},
		{
			key: "uppercase" as const,
			label: "Au moins une majuscule",
			met: criteria.uppercase,
		},
		{
			key: "lowercase" as const,
			label: "Au moins une minuscule",
			met: criteria.lowercase,
		},
		{
			key: "digit" as const,
			label: "Au moins un chiffre",
			met: criteria.digit,
		},
		{
			key: "special" as const,
			label: "Au moins un caractère spécial",
			met: criteria.special,
		},
	];

	return (
		<Box
			sx={{
				mt: -1,
				mb: 1,
				p: 2,
				bgcolor: "background.paper",
				border: 1,
				borderColor: isValid ? "success.main" : "divider",
				borderRadius: 1,
			}}
		>
			{showTitle && (
				<Typography
					variant="caption"
					color="text.secondary"
					sx={{ mb: 1, display: "block" }}
				>
					Critères de validation :
				</Typography>
			)}
			<List dense sx={{ py: 0 }}>
				{criteriaList.map((criterion) => (
					<ListItem key={criterion.key} sx={{ py: 0.5, px: 0 }}>
						<ListItemIcon sx={{ minWidth: 32 }}>
							{criterion.met ? (
								<CheckCircleIcon color="success" fontSize="small" />
							) : (
								<CancelIcon color="error" fontSize="small" />
							)}
						</ListItemIcon>
						<ListItemText
							primary={criterion.label}
							primaryTypographyProps={{
								variant: "caption",
								color: criterion.met ? "success.main" : "text.secondary",
							}}
						/>
					</ListItem>
				))}
			</List>
		</Box>
	);
};

