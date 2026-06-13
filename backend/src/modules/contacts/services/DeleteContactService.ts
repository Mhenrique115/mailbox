import { AppError } from "../../../shared/errors/AppError.js";
import { ContactRepository } from "../repositories/ContactRepository.js";

export class DeleteContactService {
  constructor(private readonly contactRepository = new ContactRepository()) {}

  async execute(id: string): Promise<void> {
    if (!(await this.contactRepository.findById(id))) {
      throw new AppError("Contato não encontrado", 404);
    }

    await this.contactRepository.delete(id);
  }
}
