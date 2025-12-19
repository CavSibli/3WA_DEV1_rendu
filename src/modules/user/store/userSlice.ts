import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../auth/domain/entities/User";
import type { ProfileFormData } from "../domain/entities/ProfileFormData";
import type { AppDispatch, AppGetState } from "../../store/store";
import type { Dependencies } from "../../store/dependencies";

/**
 * État initial du slice utilisateur
 */
interface UserState {
	currentUser: User | null;
	isLoading: boolean;
	error: string | null;
}

const initialState: UserState = {
	currentUser: null,
	isLoading: false,
	error: null,
};

/**
 * Thunk pour récupérer l'utilisateur actuel de manière asynchrone
 * Utilise les dépendances injectées pour accéder au repository
 */
export const fetchCurrentUserAsync = createAsyncThunk<
	User,
	void,
	{
		dispatch: AppDispatch;
		getState: AppGetState;
		extra: Dependencies;
	}
>("user/fetchCurrentUser", async (_, { extra, rejectWithValue }) => {
	try {
		const user = await extra.userRepository.getCurrentUser();
		return user;
	} catch (error) {
		return rejectWithValue(
			error instanceof Error
				? error.message
				: "Erreur lors de la récupération de l'utilisateur"
		);
	}
});

/**
 * Thunk pour mettre à jour l'utilisateur de manière asynchrone
 * Utilise les dépendances injectées pour accéder au repository
 */
export const updateUserAsync = createAsyncThunk<
	User,
	ProfileFormData,
	{
		dispatch: AppDispatch;
		getState: AppGetState;
		extra: Dependencies;
	}
>("user/updateUser", async (userData, { extra, rejectWithValue }) => {
	try {
		const updatedUser = await extra.userRepository.updateUser(userData);
		return updatedUser;
	} catch (error) {
		return rejectWithValue(
			error instanceof Error
				? error.message
				: "Erreur lors de la mise à jour de l'utilisateur"
		);
	}
});

/**
 * Slice Redux pour la gestion de l'utilisateur
 */
const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		/**
		 * Définit l'utilisateur actuel
		 */
		setUser: (state, action: PayloadAction<User | null>) => {
			state.currentUser = action.payload;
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
		// Fetch Current User
		builder
			.addCase(fetchCurrentUserAsync.pending, (state) => {
				state.isLoading = true;
				state.error = null;
			})
			.addCase(fetchCurrentUserAsync.fulfilled, (state, action) => {
				state.isLoading = false;
				state.currentUser = action.payload;
				state.error = null;
			})
			.addCase(fetchCurrentUserAsync.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload as string;
			});

		// Update User
		builder
			.addCase(updateUserAsync.pending, (state) => {
				state.isLoading = true;
				state.error = null;
			})
			.addCase(updateUserAsync.fulfilled, (state, action) => {
				state.isLoading = false;
				state.currentUser = action.payload;
				state.error = null;
			})
			.addCase(updateUserAsync.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload as string;
			});
	},
});

export const { setUser, setLoading, setError, clearError } = userSlice.actions;
export default userSlice.reducer;

