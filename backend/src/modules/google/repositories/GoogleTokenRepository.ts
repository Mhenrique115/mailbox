import { join } from "node:path";
import { JsonDatabase } from "../../../database/JsonDatabase.js";
import type { GoogleToken } from "../entities/GoogleToken.js";

export class GoogleTokenRepository {
  private readonly database = new JsonDatabase<GoogleToken>(
    join(process.cwd(), "src", "database", "google-tokens.json"),
    {}
  );

  async find(): Promise<GoogleToken | null> {
    const token = await this.database.read();
    return token.refresh_token || token.access_token ? token : null;
  }

  async save(token: GoogleToken): Promise<GoogleToken> {
    const now = new Date().toISOString();
    const current = await this.find();
    const next = {
      ...current,
      ...token,
      createdAt: current?.createdAt ?? now,
      updatedAt: now
    };

    await this.database.write(next);
    return next;
  }

  async clear(): Promise<void> {
    await this.database.write({});
  }
}
