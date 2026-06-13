import { join } from "node:path";
import { JsonDatabase } from "../../../database/JsonDatabase.js";
import { ImportLog } from "../entities/ImportLog.js";

export class ImportLogRepository {
  private readonly database = new JsonDatabase<ImportLog[]>(
    join(process.cwd(), "src", "database", "import-logs.json"),
    []
  );

  async findAll(): Promise<ImportLog[]> {
    const logs = await this.database.read();
    return logs.map((log) => new ImportLog(log));
  }

  async save(log: ImportLog): Promise<ImportLog> {
    const logs = await this.findAll();
    logs.unshift(log);
    await this.database.write(logs);
    return log;
  }
}
