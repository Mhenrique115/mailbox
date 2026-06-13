import cors from "cors";
import express from "express";
import { contactRoutes } from "./modules/contacts/routes/contactRoutes.js";
import { teamRoutes } from "./modules/teams/routes/teamRoutes.js";
import { importRoutes } from "./modules/imports/routes/importRoutes.js";
import { googleRoutes } from "./modules/google/routes/googleRoutes.js";
import { syncRoutes } from "./modules/google/routes/syncRoutes.js";
import { errorHandler } from "./shared/middlewares/errorHandler.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/contacts", contactRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/imports", importRoutes);
app.use("/api/google", googleRoutes);
app.use("/api/sync", syncRoutes);

app.use(errorHandler);
