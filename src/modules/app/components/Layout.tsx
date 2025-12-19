import { Container, CssBaseline, Toolbar, Typography, Button, Box, AppBar } from "@mui/material"
import { Outlet, useNavigate, Link as RouterLink } from "react-router-dom"
import { useAppSelector, useAppDispatch } from "../../store/store"
import { logout } from "../../auth/store/authSlice"

export const Layout: React.FC = () => {
	const navigate = useNavigate()
	const dispatch = useAppDispatch()
	const { user } = useAppSelector((state) => state.auth)

	/**
	 * Gère la déconnexion
	 */
	const handleLogout = () => {
		dispatch(logout())
		// Nettoyer le localStorage
		localStorage.removeItem("currentUser")
		// Rediriger vers la page d'accueil
		navigate("/")
	}

	return (
		<>
			<CssBaseline />
			<AppBar position="static" elevation={0} sx={{ borderBottom: 1, borderColor: "divider", bgcolor: "background.paper" }}>
				<Toolbar>
					<Typography
						variant="h6"
						component={RouterLink}
						to="/"
						sx={{
							flexGrow: 1,
							textDecoration: "none",
							color: "text.primary",
							fontWeight: "bold",
						}}
					>
						EventHub
					</Typography>
					
					<Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
						{user ? (
							<>
								<Typography variant="body2" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
									{user.firstName} {user.lastName}
								</Typography>
								<Button
									component={RouterLink}
									to="/profile"
									variant="outlined"
									size="small"
									sx={{ display: { xs: "none", sm: "block" } }}
								>
									Profil
								</Button>
								<Button
									variant="outlined"
									size="small"
									onClick={handleLogout}
									color="error"
								>
									Déconnexion
								</Button>
							</>
						) : (
							<>
								<Button
									component={RouterLink}
									to="/login"
									variant="outlined"
									size="small"
								>
									Connexion
								</Button>
								<Button
									component={RouterLink}
									to="/register"
									variant="contained"
									size="small"
								>
									Inscription
								</Button>
							</>
						)}
					</Box>
				</Toolbar>
			</AppBar>
			<Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
				<Outlet />
			</Container>
		</>
	)
}