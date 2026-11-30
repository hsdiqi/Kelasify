export const USER_ROLES = ["siswa", "tutor", "admin"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export type RegisterInput = {
  email: string;
  password: string;
  name?: string;
  role?: UserRole;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
};
 
export type AuthResponse = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
};

export type AuthMeResponse = AuthUser;
