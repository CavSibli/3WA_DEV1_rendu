import { Box } from "@mui/material";
import { ProfileForm } from "../components/ProfileForm";

export const ProfilePage = () => {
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
			<ProfileForm />
		</Box>
	);
};

