import { ContactRepository } from "../../contacts/repositories/ContactRepository.js";
import { SyncContactService } from "./SyncContactService.js";

export class SyncAllContactsService {
  constructor(
    private readonly contactRepository = new ContactRepository(),
    private readonly syncContactService = new SyncContactService()
  ) {}

  async execute() {
    const contacts = await this.contactRepository.findAll();
    const activeContacts = contacts.filter((contact) => contact.active);

    for (const contact of activeContacts) {
      await this.syncContactService.execute(contact.id);
    }

    return { total: activeContacts.length };
  }
}
