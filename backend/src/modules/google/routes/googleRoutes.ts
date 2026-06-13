import { Router } from "express";
import { GoogleOAuthController } from "../controllers/GoogleOAuthController.js";

export const googleRoutes = Router();
const controller = new GoogleOAuthController();

googleRoutes.get("/oauth/url", (request, response, next) => controller.url(request, response).catch(next));
googleRoutes.get("/oauth/callback", (request, response, next) => controller.callback(request, response).catch(next));
googleRoutes.get("/oauth/status", (request, response, next) => controller.status(request, response).catch(next));
googleRoutes.delete("/oauth/disconnect", (request, response, next) =>
  controller.disconnect(request, response).catch(next)
);
