import { AuthService } from "../auth.service";
import { prisma } from "../../../config/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

jest.mock("../../../config/prisma", () => ({
  prisma: {
    user: {
      findUnique: jest.fn()
    }
  }
}));

jest.mock("bcrypt");
jest.mock("jsonwebtoken");

describe("AuthService.login", () => {

  const mockUser = {
    id: 1,
    email: "test@clinica.com",
    password: "hashedPassword",
    active: true,
    firstName: "Test",
    lastName: "User",
    role: { name: "ADMIN" }
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return token and user data when credentials are valid", async () => {
    (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);
    (jwt.sign as jest.Mock).mockReturnValue("mockedToken");

    const result = await AuthService.login("test@clinica.com", "password");

    expect(prisma.user.findUnique).toHaveBeenCalledWith({
      where: { email: "test@clinica.com" },
      include: { role: true }
    });

    expect(bcrypt.compare).toHaveBeenCalledWith("password", "hashedPassword");
    expect(jwt.sign).toHaveBeenCalled();
    expect(result.token).toBe("mockedToken");
    expect(result.user.email).toBe("test@clinica.com");
  });

  it("should throw error if user does not exist", async () => {
    (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

    await expect(
      AuthService.login("wrong@clinica.com", "password")
    ).rejects.toThrow("Credenciales inválidas");
  });

  it("should throw error if user is inactive", async () => {
    (prisma.user.findUnique as jest.Mock).mockResolvedValue({
      ...mockUser,
      active: false
    });

    await expect(
      AuthService.login("test@clinica.com", "password")
    ).rejects.toThrow("Credenciales inválidas");
  });

  it("should throw error if password is invalid", async () => {
    (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
    (bcrypt.compare as jest.Mock).mockResolvedValue(false);

    await expect(
      AuthService.login("test@clinica.com", "wrongPassword")
    ).rejects.toThrow("Credenciales inválidas");
  });

});
