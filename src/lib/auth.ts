
import { apiRequest } from "./api";

export interface SmaillUser {
  id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string | null;
}

export interface AuthResponse {
  success?: boolean;
  message?: string;
  error?: string;
  user: SmaillUser;
  token: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export async function registerUser(
  data: RegisterData
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function loginUser(
  data: LoginData
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
