import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "../auth/presentation/pages/HomePage";
import { LoginPage } from "../auth/presentation/pages/LoginPage";
import { RegisterPage } from "../auth/presentation/pages/RegisterPage";
import { ProfilePage } from "../user/presentation/pages/ProfilePage";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{
				index: true,
				element: <HomePage />,
			},
			{
				path: "login",
				element: <LoginPage />,
			},
			{
				path: "register",
				element: <RegisterPage />,
			},
			{
				path: "profile",
				element: <ProfilePage />,
			},
		],
	},
]);

export const AppRouter = () => {
	return <RouterProvider router={router} />;
};

