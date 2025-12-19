import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {useDispatch, useSelector, type TypedUseSelectorHook} from "react-redux";
import type { Dependencies } from "./dependencies";
import authReducer from "../auth/store/authSlice";
import userReducer from "../user/store/userSlice";

const reducers = combineReducers({
	auth: authReducer,
	user: userReducer,
})

export type AppStore = ReturnType<typeof createStore>;
export type AppState = ReturnType<typeof reducers>;
export type AppDispatch = AppStore["dispatch"];
export type AppGetState = AppStore["getState"];

export const createStore = (config: {
    dependencies: Dependencies
}) => {
    const store = configureStore({
        reducer: reducers,
        devTools: true,
        middleware: (getDefaultMiddleware) => {
            return getDefaultMiddleware({
                thunk: {
                    extraArgument: config.dependencies
                }
            })
        }
    })
    return store;
}

/**
 * Hook typé pour dispatcher des actions
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Hook typé pour sélectionner des parties du state
 */
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector;

