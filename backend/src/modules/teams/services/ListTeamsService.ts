import { ContactRepository } from "../../contacts/repositories/ContactRepository.js";
import { TeamRepository } from "../repositories/TeamRepository.js";

export class ListTeamsService {
  constructor(
    private readonly teamRepository = new TeamRepository(),
    private readonly contactRepository = new ContactRepository()
  ) {}

  async execute() {
    const [teams, contacts] = await Promise.all([
      this.teamRepository.findAll(),
      this.contactRepository.findAll()
    ]);

    return teams.map((team) => ({
      ...team,
      contactsCount: contacts.filter((contact) => contact.teamId === team.id).length
    }));
  }
}
