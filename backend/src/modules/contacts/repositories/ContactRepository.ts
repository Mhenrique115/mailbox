import { join } from "node:path";
import { JsonDatabase } from "../../../database/JsonDatabase.js";
import { Contact } from "../entities/Contact.js";

export class ContactRepository {
  private readonly database = new JsonDatabase<Contact[]>(
    join(process.cwd(), "src", "database", "contacts.json"),
    []
  );

  async findAll(): Promise<Contact[]> {
    const contacts = await this.database.read();
    return contacts.map((contact) => new Contact(contact));
  }

  async findById(id: string): Promise<Contact | undefined> {
    return (await this.findAll()).find((contact) => contact.id === id);
  }

  async findByCode(code: string): Promise<Contact | undefined> {
    return (await this.findAll()).find((contact) => contact.code === code.trim());
  }

  async findByEmail(email: string): Promise<Contact | undefined> {
    return (await this.findAll()).find((contact) => contact.email === email.trim().toLowerCase());
  }

  async save(contact: Contact): Promise<Contact> {
    const contacts = await this.findAll();
    contacts.push(contact);
    await this.database.write(contacts);
    return contact;
  }

  async replaceAll(contacts: Contact[]): Promise<Contact[]> {
    await this.database.write(contacts);
    return contacts;
  }

  async update(contact: Contact): Promise<Contact> {
    const contacts = await this.findAll();
    await this.database.write(contacts.map((item) => (item.id === contact.id ? contact : item)));
    return contact;
  }

  async delete(id: string): Promise<void> {
    const contacts = await this.findAll();
    await this.database.write(contacts.filter((contact) => contact.id !== id));
  }
}
