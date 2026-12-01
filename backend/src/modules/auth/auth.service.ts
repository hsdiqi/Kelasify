import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { randomUUID } from "crypto";
import { env } from "../../config";
import {
  createUser,
  findUserByEmail,
  findUserById,
  UserRecord,
} from "./auth.repository";
import {
  USER_ROLES,
  AuthMeResponse,
  AuthResponse,
  AuthUser,
  LoginInput,
  RegisterInput,
  UserRole,
} from "./auth.dto";

export class AuthError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

const ACCESS_TOKEN_EXPIRES_IN = "1h";
const REFRESH_TOKEN_EXPIRES_IN = "7d";
const BCRYPT_ROUNDS = env.bcryptRounds;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

function signToken(
  user: { id: string; email: string; role: string },
  expiresIn: SignOptions['expiresIn'],
): string {
  const payload = { sub: user.id, email: user.email, role: user.role };
  return jwt.sign(payload, env.jwtSecret, { expiresIn });
}

function verifyToken(token: string): {
  sub: string;
  email: string;
  role: string;
} {
  const payload = jwt.verify(token, env.jwtSecret) as {
    sub?: string;
    email?: string;
    role?: string;
  };
  if (!payload.sub || !payload.email || !payload.role) {
    throw new AuthError(401, "INVALID_TOKEN", "Token tidak valid");
  }
  return payload as { sub: string; email: string; role: string };
}

function toAuthUser(user: UserRecord): AuthUser {
  const role = USER_ROLES.includes(user.role as UserRole)
    ? (user.role as UserRole)
    : "siswa";
  return { id: user.id, email: user.email, name: user.name, role };
}

function checkRateLimit(key: string): void {
  const now = Date.now();
  const attempt = loginAttempts.get(key);
  if (!attempt || attempt.resetAt < now) {
    loginAttempts.set(key, { count: 0, resetAt: now + LOGIN_WINDOW_MS });
    return;
  }
  if (attempt.count >= MAX_LOGIN_ATTEMPTS) {
    throw new AuthError(
      429,
      "RATE_LIMIT_EXCEEDED",
      "Terlalu banyak percobaan login, coba lagi nanti",
    );
  }
}

function registerFailed(key: string): void {
  const attempt = loginAttempts.get(key);
  if (attempt) {
    attempt.count += 1;
  }
}

function registerSucceeded(key: string): void {
  loginAttempts.delete(key);
}

export async function register(input: RegisterInput): Promise<AuthResponse> {
  const email = (input?.email ?? "").trim().toLowerCase();
  const password = input?.password ?? "";
  const name = (input?.name ?? "").trim();

  if (!email || !EMAIL_REGEX.test(email)) {
    throw new AuthError(400, "VALIDATION_ERROR", "Format email tidak valid");
  }
  if (password.length < 8) {
    throw new AuthError(400, "VALIDATION_ERROR", "Password minimal 8 karakter");
  }

  const role: UserRole =
    input?.role && (USER_ROLES as readonly string[]).includes(input.role)
      ? input.role
      : "siswa";

  const existing = await findUserByEmail(email);
  if (existing) {
    throw new AuthError(409, "EMAIL_ALREADY_EXISTS", "Email sudah terdaftar");
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await createUser({
    id: randomUUID(),
    email,
    passwordHash,
    role,
    name: name || email.split("@")[0],
  });

  const accessToken = signToken(user, ACCESS_TOKEN_EXPIRES_IN);
  const refreshToken = signToken(user, REFRESH_TOKEN_EXPIRES_IN);

  return {
    user: toAuthUser(user),
    accessToken,
    refreshToken,
  };
}

let dummyHash: string | null = null;
function getDummyHash(): string {
  if (!dummyHash)
    dummyHash = bcrypt.hashSync("dummy-password-for-timing", BCRYPT_ROUNDS);
  return dummyHash;
}

export async function login(input: LoginInput): Promise<AuthResponse> {
  const email = (input?.email ?? "").trim().toLowerCase();
  const password = input?.password ?? "";

  if (!email || !EMAIL_REGEX.test(email)) {
    throw new AuthError(400, "VALIDATION_ERROR", "Format email tidak valid");
  }
  if (!password) {
    throw new AuthError(400, "VALIDATION_ERROR", "Password wajib diisi");
  }

  const rateKey = `login:${email}`;
  checkRateLimit(rateKey);

  const user = await findUserByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(password, user.passwordHash)
    : await bcrypt.compare(password, getDummyHash());

  if (!user || !passwordMatches) {
    registerFailed(rateKey);
    throw new AuthError(
      401,
      "INVALID_CREDENTIALS",
      "Email atau password salah",
    );
  }
  registerSucceeded(rateKey);

  const accessToken = signToken(user, ACCESS_TOKEN_EXPIRES_IN);
  const refreshToken = signToken(user, REFRESH_TOKEN_EXPIRES_IN);

  return {
    user: toAuthUser(user),
    accessToken,
    refreshToken,
  };
}

export async function logout(): Promise<{ message: string }> {
  return { message: "Logout berhasil" };
}

export async function me(token: string): Promise<AuthMeResponse> {
  const payload = verifyToken(token);
  const user = await findUserById(payload.sub);
  if (!user) {
    throw new AuthError(401, "USER_NOT_FOUND", "User tidak ditemukan");
  }
  return toAuthUser(user);
}
