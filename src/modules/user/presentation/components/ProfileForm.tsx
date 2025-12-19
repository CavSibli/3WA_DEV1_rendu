import {
	Box,
	Typography,
	Alert,
	CircularProgress,
	Paper,
	Divider,
} from "@mui/material";
import { useProfile } from "../hooks/useProfile";

/**
 * Composant ProfileForm
 * 
 * Affichage du profil utilisateur en lecture seule
 * Utilise le hook useProfile pour charger les données (Pattern Presenter)
 */
export const ProfileForm = () => {
	const { user, isLoading, error } = useProfile();

	if (isLoading) {
		return (
			<Box
				sx={{
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					minHeight: "60vh",
				}}
			>
				<CircularProgress />
			</Box>
		);
	}

	if (error) {
		return (
			<Paper elevation={3} sx={{ p: 4, textAlign: "center" }}>
				<Alert severity="error">{error}</Alert>
			</Paper>
		);
	}

	if (!user) {
		return (
			<Paper elevation={3} sx={{ p: 4, textAlign: "center" }}>
				<Alert severity="warning">Aucune donnée utilisateur disponible</Alert>
			</Paper>
		);
	}

	return (
		<Paper
			elevation={3}
			sx={{
				padding: 4,
				maxWidth: 600,
				width: "100%",
				mx: "auto",
			}}
		>
			<Typography variant="h4" component="h1" gutterBottom align="center">
				Mon Profil
			</Typography>
			<Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
				Vos informations personnelles
			</Typography>

			<Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
				{/* Prénom */}
				<Box>
					<Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: "block" }}>
						Prénom
					</Typography>
					<Typography variant="body1" sx={{ fontWeight: 500 }}>
						{user.firstName}
					</Typography>
				</Box>

				<Divider />

				{/* Nom */}
				<Box>
					<Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: "block" }}>
						Nom
					</Typography>
					<Typography variant="body1" sx={{ fontWeight: 500 }}>
						{user.lastName}
					</Typography>
				</Box>

				<Divider />

				{/* Email */}
				<Box>
					<Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: "block" }}>
						Email
					</Typography>
					<Typography variant="body1" sx={{ fontWeight: 500 }}>
						{user.email}
					</Typography>
				</Box>
			</Box>
		</Paper>
	);
};

