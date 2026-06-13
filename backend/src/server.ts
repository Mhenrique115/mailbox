import "dotenv/config";
import { app } from "./app.js";

const port = Number(process.env.PORT ?? 3333);

app.listen(port, () => {
  console.log(`Carteira de Emails API running on http://localhost:${port}`);
});
