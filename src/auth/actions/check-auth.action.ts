import { tesloApi } from "@/api/tesloApi";
import type { AuthResponse } from "../interfaces/auth.response";

export const checkAuthAction = async (): Promise<AuthResponse> => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("No token found");
  }

  try {
    const { data } = await tesloApi.get<AuthResponse>("/auth/check-status");

    return data;
  } catch (error) {
    localStorage.removeItem("token");
    throw new Error("Invalid token");
  }
};
