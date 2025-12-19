/**
 * Tests unitaires pour LoginForm
 */
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import { LoginForm } from "../LoginForm";
import authReducer from "../../../store/authSlice";
import type { Dependencies } from "../../../../store/dependencies";

// Mock du hook useLogin
jest.mock("../../hooks/useLogin", () => ({
	useLogin: jest.fn(),
}));

// Mock du repository
const mockAuthRepository = {
	login: jest.fn(),
	register: jest.fn(),
};

const createTestStore = (initialState = {}) => {
	const dependencies: Dependencies = {
		authRepository: mockAuthRepository as any,
		userRepository: {} as any,
	};

	return configureStore({
		reducer: {
			auth: authReducer,
		},
		preloadedState: {
			auth: {
				user: null,
				isLoading: false,
				error: null,
				...initialState,
			},
		},
		middleware: (getDefaultMiddleware) =>
			getDefaultMiddleware({
				thunk: {
					extraArgument: dependencies,
				},
			}),
	});
};

const TestWrapper = ({ children, store }: { children: React.ReactNode; store: any }) => (
	<Provider store={store}>
		<BrowserRouter>{children}</BrowserRouter>
	</Provider>
);

describe("LoginForm", () => {
	const mockUseLogin = require("../../hooks/useLogin").useLogin;

	beforeEach(() => {
		jest.clearAllMocks();
		// Configuration par défaut du mock
		mockUseLogin.mockReturnValue({
			handleSubmit: jest.fn(),
			isLoading: false,
			error: null,
			user: null,
		});
	});

	it("devrait afficher le formulaire de connexion", () => {
		const store = createTestStore();
		render(
			<TestWrapper store={store}>
				<LoginForm />
			</TestWrapper>
		);

		expect(screen.getByText("Connexion")).toBeInTheDocument();
		expect(screen.getByText("Email")).toBeInTheDocument();
		expect(screen.getByText("Mot de passe")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /se connecter/i })).toBeInTheDocument();
		expect(screen.getByRole("textbox", { name: /email/i })).toBeInTheDocument();
	});

	it("devrait désactiver le bouton si le formulaire est vide", () => {
		const store = createTestStore();
		render(
			<TestWrapper store={store}>
				<LoginForm />
			</TestWrapper>
		);

		const submitButton = screen.getByRole("button", { name: /se connecter/i });
		expect(submitButton).toBeDisabled();
	});

	it("devrait afficher un message d'erreur si error est défini", () => {
		mockUseLogin.mockReturnValue({
			handleSubmit: jest.fn(),
			isLoading: false,
			error: "Identifiants invalides",
			user: null,
		});

		const store = createTestStore();
		render(
			<TestWrapper store={store}>
				<LoginForm />
			</TestWrapper>
		);

		expect(screen.getByText("Identifiants invalides")).toBeInTheDocument();
	});

	it("devrait afficher un indicateur de chargement quand isLoading est true", () => {
		mockUseLogin.mockReturnValue({
			handleSubmit: jest.fn(),
			isLoading: true,
			error: null,
			user: null,
		});

		const store = createTestStore();
		render(
			<TestWrapper store={store}>
				<LoginForm />
			</TestWrapper>
		);

		expect(screen.getByText(/connexion.../i)).toBeInTheDocument();
	});
});

