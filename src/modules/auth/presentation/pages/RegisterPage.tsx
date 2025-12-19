import { Box } from "@mui/material";
import { RegisterForm } from "../components/RegisterForm";

export const RegisterPage = () => {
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
			<RegisterForm />
		</Box>
	);
};

