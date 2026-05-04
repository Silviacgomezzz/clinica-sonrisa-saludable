import { Request, Response } from "express";
import { AuthService } from "./auth.service";

export class AuthController {
  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email y password requeridos" });
      }

      const result = await AuthService.login(email, password);
      return res.json(result);
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  }

  static async seed(_req: Request, res: Response) {
    await AuthService.seedInitialData();
    return res.json({ message: "Datos iniciales creados correctamente" });
  }
}
