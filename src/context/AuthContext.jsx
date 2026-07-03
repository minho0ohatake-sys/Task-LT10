import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext();

const initialState = {
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null,
};

const LOGIN_SUCCESS = "LOGIN_SUCCESS";
const LOGOUT = "LOGOUT";

function authReducer(state, action) {
    switch (action.type) {
        case LOGIN_SUCCESS:
            return {
                ...state,
                isAuthenticated: true,
                user: action.payload,
                error: null,
            };

        case LOGOUT:
            return initialState;

        default:
            return state;
    }
}

export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    function login(email, password) {
        if (!email || !password) {
            return false;
        }

        dispatch({
            type: LOGIN_SUCCESS,
            payload: {
                email,
                name: "Admin",
            },
        });

        return true;
    }

    function logout() {
        dispatch({ type: LOGOUT });
    }

    return (
        <AuthContext.Provider value={{ state, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}