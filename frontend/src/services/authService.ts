import { api } from "./api";
import type {
  RegisterData,
  User,
  AuthResponse,
  LoginData,
  GetMeResponse,
  UpdateData,
} from "../types/auth";

export const registerUser = async (body: RegisterData): Promise<User> => {
  const response = await api.post<User>("/auth/register", body);
  return response.data;
};

export const loginUser = async (body: LoginData): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/login", body);
  return response.data;
};

export const getMe = async (): Promise<User> => {
  const response = await api.get<GetMeResponse>("/auth/me");
  return response.data.user;
};

export const updateMe = async (body: UpdateData): Promise<User> => {
  const response = await api.put<GetMeResponse>("/auth/me", body);
  return response.data.user;
};

export const deleteMe = async () => {
  const response = await api.delete(`/auth/me`);
  return response.data;
};
