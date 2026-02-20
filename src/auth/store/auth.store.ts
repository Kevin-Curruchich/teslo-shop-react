import type { User } from "@/interfaces/user.interface";
import { create } from "zustand";
import { loginAction } from "../actions/login.action";
import { checkAuthAction } from "../actions/check-auth.action";

type AuthStatus = "authenticated" | "unauthenticated" | "loading";

type AuthState = {
  //properties
  user: User | null;
  token: string | null;
  authStatus: AuthStatus;
  //getters

  isAdmin: () => boolean;

  //actions
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuthStatus: () => Promise<boolean>;
};

export const useAuthStore = create<AuthState>()((set, get) => ({
  user: null,
  token: null,
  authStatus: "unauthenticated",

  //getters
  isAdmin: () => {
    const userRoles = get().user?.roles;

    return userRoles?.includes("admin") || false;
  },

  login: async (email, password: string) => {
    try {
      const data = await loginAction(email, password);

      localStorage.setItem("token", data.token);

      set({
        user: data.user,
        token: data.token,
        authStatus: "authenticated",
      });

      return true;
    } catch (error) {
      set({
        user: null,
        token: null,
      });

      localStorage.removeItem("token");

      return false;
    }
  },
  logout: () => {
    localStorage.removeItem("token");

    set({
      user: null,
      token: null,
      authStatus: "unauthenticated",
    });
  },

  checkAuthStatus: async () => {
    try {
      const { user, token } = await checkAuthAction();
      set({
        user,
        token,
        authStatus: "authenticated",
      });
      return true;
    } catch (error) {
      set({
        user: null,
        token: null,
        authStatus: "unauthenticated",
      });
      localStorage.removeItem("token");
      return false;
    }
  },
}));
