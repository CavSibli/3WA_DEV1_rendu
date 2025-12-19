import { useNavigate } from "react-router-dom";
import { Typography, Box, Button } from "@mui/material";

export const HomePage = () => {
	const navigate = useNavigate();

	return (
		<Box
			sx={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				minHeight: "60vh",
				gap: 3,
			}}
		>
			<Typography variant="h3" component="h1" gutterBottom>
				Bienvenue sur EventHub
			</Typography>
			<Typography variant="body1" color="text.secondary" gutterBottom>
				Plateforme de gestion d'événements
			</Typography>
			<Box sx={{ display: "flex", gap: 2, mt: 2 }}>
				<Button
					variant="contained"
					onClick={() => navigate("/login")}
				>
					Se connecter
				</Button>
				<Button
					variant="outlined"
					onClick={() => navigate("/register")}
				>
					S'inscrire
				</Button>
			</Box>
		</Box>
	);
};

