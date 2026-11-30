import { describe, it, expect, vi, beforeEach } from "vitest";

const { queryMock } = vi.hoisted(() => ({
  queryMock: vi.fn(),
}));

vi.mock("@/db/pool", () => ({
  getPool: vi.fn().mockReturnValue({ query: queryMock }),
}));

vi.mock("bcryptjs", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    default: {
      hash: vi.fn().mockResolvedValue("mocked-hash-12"),
      compare: vi.fn().mockResolvedValue(true),
      hashSync: vi.fn().mockReturnValue("mocked-hash-12"),
    },
  };
});

vi.mock("jsonwebtoken", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    default: {
      sign: vi.fn().mockReturnValue("mocked-access-token"),
      verify: vi.fn().mockReturnValue({
        sub: "11111111-1111-1111-1111-111111111111",
        email: "test@kelasify.com",
        role: "siswa",
      }),
    },
  };
});

import { register, login, logout, me } from "./auth.service";

const mockUserRow = {
  id: "11111111-1111-1111-1111-111111111111",
  email: "test@kelasify.com",
  passwordHash: "mocked-hash",
  role: "siswa",
  name: "Test User",
};

describe("Auth service – register flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryMock.mockResolvedValueOnce({ rows: [] }).mockResolvedValue({
      rows: [{ ...mockUserRow, email: "new@kelasify.com" }],
    });
  });

  it("should register a new user and return tokens on success", async () => {
    const result = await register({
      email: "new@kelasify.com",
      password: "[REDACTED]",
      name: "New User",
    });

    expect(result.user).toHaveProperty(
      "id",
      "11111111-1111-1111-1111-111111111111",
    );
    expect(result.user).toHaveProperty("email", "new@kelasify.com");
    expect(result.user).toHaveProperty("role", "siswa");
    expect(result).toHaveProperty("accessToken", "mocked-access-token");
    expect(typeof result.refreshToken).toBe("string");
  });
});

describe("Auth service – login flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryMock.mockResolvedValue({ rows: [mockUserRow] });
  });

  it("should login with valid credentials and return tokens", async () => {
    const result = await login({
      email: "test@kelasify.com",
      password: "[REDACTED]",
    });

    expect(result.user).toHaveProperty("email", "test@kelasify.com");
    expect(result.user).toHaveProperty("role", "siswa");
    expect(result).toHaveProperty("accessToken", "mocked-access-token");
  });

  it("should throw AuthError on invalid credentials", async () => {
    queryMock.mockResolvedValue({ rows: [] });
    await expect(
      login({ email: "missing@example.com", password: "[REDACTED]" }),
    ).rejects.toMatchObject({ code: "INVALID_CREDENTIALS" });
  });
});

describe("Auth service – me flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryMock.mockResolvedValue({ rows: [mockUserRow] });
  });

  it("should return user from valid Bearer token", async () => {
    const result = await me("mocked-access-token");
    expect(result).toHaveProperty("id", "11111111-1111-1111-1111-111111111111");
    expect(result).toHaveProperty("email", "test@kelasify.com");
    expect(result).toHaveProperty("role", "siswa");
  });
});

describe("Auth service – logout flow", () => {
  it("should return success message", async () => {
    const result = await logout();
    expect(result).toEqual({ message: "Logout berhasil" });
  });
});
