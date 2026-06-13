import type { Request, Response } from "express";
import { AppError } from "../../../shared/errors/AppError.js";
import { GoogleTokenRepository } from "../repositories/GoogleTokenRepository.js";
import { GoogleOAuthService } from "../services/GoogleOAuthService.js";

export class GoogleOAuthController {
  async url(_request: Request, response: Response): Promise<Response> {
    const url = new GoogleOAuthService().getAuthUrl();
    return response.json({ url });
  }

  async callback(request: Request, response: Response): Promise<Response> {
    const code = typeof request.query.code === "string" ? request.query.code : undefined;
    if (!code) {
      throw new AppError("Código OAuth do Google é obrigatório", 400);
    }

    await new GoogleOAuthService().handleCallback(code);
    return response.send("Google conectado com sucesso. Você pode fechar esta aba e voltar ao sistema.");
  }

  async status(_request: Request, response: Response): Promise<Response> {
    const status = await new GoogleOAuthService().status();
    return response.json(status);
  }

  async disconnect(_request: Request, response: Response): Promise<Response> {
    await new GoogleTokenRepository().clear();
    return response.status(204).send();
  }
}
