import { AppError } from "../../../shared/errors/AppError.js";
import { TeamRepository } from "../../teams/repositories/TeamRepository.js";
import { ContactRepository } from "../repositories/ContactRepository.js";

type UpdateContactInput = {
  code?: string;
  name?: string;
  email?: string;
  teamId?: string;
  active?: boolean;
};

export class UpdateContactService {
  constructor(
    private readonly contactRepository = new ContactRepository(),
    private readonly teamRepository = new TeamRepository()
  ) {}

  async execute(id: string, input: UpdateContactInput) {
    const contact = await this.contactRepository.findById(id);
    if (!contact) {
      throw new AppError("Contato não encontrado", 404);
    }

    if (input.teamId && !(await this.teamRepository.findById(input.teamId))) {
      throw new AppError("Equipe não encontrada", 404);
    }

    if (input.code) {
      const existing = await this.contactRepository.findByCode(input.code);
      if (existing && existing.id !== id) {
        throw new AppError("Código do contato já existe", 409);
      }
    }

    if (input.email) {
      const existing = await this.contactRepository.findByEmail(input.email);
      if (existing && existing.id !== id) {
        throw new AppError("E-mail do contato já existe", 409);
      }
    }

    contact.update(input);
    return this.contactRepository.update(contact);
  }
}
