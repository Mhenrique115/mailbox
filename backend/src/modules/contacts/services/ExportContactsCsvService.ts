import { ContactRepository } from "../repositories/ContactRepository.js";
import { TeamRepository } from "../../teams/repositories/TeamRepository.js";

function csvCell(value: unknown): string {
  const text = String(value ?? "");
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, "\"\"")}"`;
  }

  return text;
}

export class ExportContactsCsvService {
  constructor(
    private readonly contactRepository = new ContactRepository(),
    private readonly teamRepository = new TeamRepository()
  ) {}

  async execute(): Promise<string> {
    const [contacts, teams] = await Promise.all([
      this.contactRepository.findAll(),
      this.teamRepository.findAll()
    ]);
    const teamsById = new Map(teams.map((team) => [team.id, team.name]));

    const rows = contacts.map((contact) => [
      contact.code,
      contact.name,
      contact.email,
      contact.teamId ? teamsById.get(contact.teamId) ?? "" : "",
      contact.active ? "ativo" : "inativo"
    ]);

    return [
      ["codigo", "nome", "email", "equipe", "status"].join(","),
      ...rows.map((row) => row.map(csvCell).join(","))
    ].join("\n");
  }
}
