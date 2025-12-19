import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../domain/entities/User";
import type { RegisterFormData } from "../domain/entities/RegisterFormData";
import type { AppDispatch, AppGetState } from "../../store/store";
import type { Dependencies } from "../../store/dependencies";

/**
 * État initial du slice d'authentification
 */
interface AuthState {
	user: User | null;
	isLoading: boolean;
	error: string | null;
}

const initialState: AuthState = {
	user: null,
	isLoading: false,
	error: null,
};

/**
 * Thunk pour la connexion asynchrone
 * Utilise les dépendances injectées pour accéder au repository
 */
export const loginAsync = createAsyncThunk<
	User,
	{ email: string; password: string },
	{
		dispatch: AppDispatch;
		getState: AppGetState;
		extra: Dependencies;
	}
>("auth/login", async ({ email, password }, { extra, rejectWithValue }) => {
	try {
		const user = await extra.authRepository.login(email, password);
		return user;
	} catch (error) {
		return rejectWithValue(
			error instanceof Error ? error.message : "Erreur lors de la connexion"
		);
	}
});

/**
 * Thunk pour l'inscription asynchrone
 * Utilise les dépendances injectées pour accéder au repository
 */
export const registerAsync = createAsyncThunk<
	User,
	RegisterFormData,
	{
		dispatch: AppDispatch;
		getState: AppGetState;
		extra: Dependencies;
	}
>("auth/register", async (userData, { extra, rejectWithValue }) => {
	try {
		const user = await extra.authRepository.register(userData);
		return user;
	} catch (error) {
		return rejectWithValue(
			error instanceof Error ? error.message : "Erreur lors de l'inscription"
		);
	}
});

/**
 * Slice Redux pour la gestion de l'authentification
 */
const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		/**
		 * Déconnecte l'utilisateur
		 */
		logout: (state) => {
			state.user = null;
			state.error = null;
		},
		/**
		 * Définit l'utilisateur (utile pour la restauration de session)
		 */
		setUser: (state, action: PayloadAction<User | null>) => {
			state.user = action.payload;
		},
		/**
		 * Définit l'état de chargement
		 */
		setLoading: (state, action: PayloadAction<boolean>) => {
			state.isLoading = action.payload;
		},
		/**
		 * Définit l'erreur
		 */
		setError: (state, action: PayloadAction<string | null>) => {
			state.error = action.payload;
		},
		/**
		 * Réinitialise l'état d'erreur
		 */
		clearError: (state) => {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		// Login
		builder
			.addCase(loginAsync.pending, (state) => {
				state.isLoading = true;
				state.error = null;
			})
			.addCase(loginAsync.fulfilled, (state, action) => {
				state.isLoading = false;
				state.user = action.payload;
				state.error = null;
			})
			.addCase(loginAsync.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload as string;
			});

		// Register
		builder
			.addCase(registerAsync.pending, (state) => {
				state.isLoading = true;
				state.error = null;
			})
			.addCase(registerAsync.fulfilled, (state, action) => {
				state.isLoading = false;
				state.user = action.payload;
				state.error = null;
			})
			.addCase(registerAsync.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload as string;
			});
	},
});

export const { logout, setUser, setLoading, setError, clearError } =
	authSlice.actions;
export default authSlice.reducer;

