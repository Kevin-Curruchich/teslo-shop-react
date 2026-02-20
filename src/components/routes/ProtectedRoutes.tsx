import { useAuthStore } from "@/auth/store/auth.store";
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";

export const AuthenticatedRoutes = ({ children }: PropsWithChildren) => {
  const { authStatus } = useAuthStore();

  if (authStatus === "loading") return null;

  if (authStatus === "unauthenticated") return <Navigate to="/auth/login" />;

  return children;
};

export const UnauthenticatedRoutes = ({ children }: PropsWithChildren) => {
  const { authStatus } = useAuthStore();

  if (authStatus === "loading") return null;

  if (authStatus === "authenticated") return <Navigate to="/" />;

  return children;
};

export const AdminRoutes = ({ children }: PropsWithChildren) => {
  const { authStatus, isAdmin } = useAuthStore();

  if (authStatus === "loading") return null;

  if (authStatus === "unauthenticated") return <Navigate to="/auth/login" />;

  if (authStatus === "authenticated" && !isAdmin()) return <Navigate to="/" />;

  if (!isAdmin()) return <Navigate to="/" />;

  return children;
};
