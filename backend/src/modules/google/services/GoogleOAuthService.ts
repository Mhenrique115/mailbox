import { google } from "googleapis";
import { AppError } from "../../../shared/errors/AppError.js";
import { GoogleTokenRepository } from "../repositories/GoogleTokenRepository.js";

const scopes = ["https://www.googleapis.com/auth/contacts"];

export class GoogleOAuthService {
  constructor(private readonly tokenRepository = new GoogleTokenRepository()) {}

  getAuthUrl(): string {
    const client = this.createClient();

    return client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: scopes
    });
  }

  async handleCallback(code: string) {
    const client = this.createClient();
    const { tokens } = await client.getToken(code);
    return this.tokenRepository.save({
      access_token: tokens.access_token ?? undefined,
      refresh_token: tokens.refresh_token ?? undefined,
      scope: tokens.scope ?? undefined,
      token_type: tokens.token_type ?? undefined,
      expiry_date: tokens.expiry_date ?? undefined
    });
  }

  async getAuthorizedClient() {
    const token = await this.tokenRepository.find();
    if (!token) {
      throw new AppError("Google não conectado. Acesse /api/google/oauth/url primeiro.", 401);
    }

    const client = this.createClient();
    client.setCredentials(token);

    client.on("tokens", async (tokens) => {
      await this.tokenRepository.save({
        access_token: tokens.access_token ?? undefined,
        refresh_token: tokens.refresh_token ?? undefined,
        scope: tokens.scope ?? undefined,
        token_type: tokens.token_type ?? undefined,
        expiry_date: tokens.expiry_date ?? undefined
      });
    });

    return client;
  }

  async status() {
    const token = await this.tokenRepository.find();
    return {
      connected: Boolean(token?.refresh_token || token?.access_token),
      scope: token?.scope,
      expiryDate: token?.expiry_date ? new Date(token.expiry_date).toISOString() : null,
      updatedAt: token?.updatedAt
    };
  }

  private createClient() {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const redirectUri = process.env.GOOGLE_REDIRECT_URI;

    if (!clientId || !clientSecret || !redirectUri) {
      throw new AppError("Variáveis de ambiente do Google OAuth não configuradas", 500);
    }

    return new google.auth.OAuth2(clientId, clientSecret, redirectUri);
  }
}
