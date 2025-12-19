import { Box } from "@mui/material";
import { LoginForm } from "../components/LoginForm";

export const LoginPage = () => {
	return (
		<Box
			sx={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				minHeight: "60vh",
				py: 4,
			}}
		>
			<LoginForm />
		</Box>
	);
};

