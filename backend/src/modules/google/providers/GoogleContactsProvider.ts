import type { Contact } from "../../contacts/entities/Contact.js";
import type { Team } from "../../teams/entities/Team.js";

export type GoogleContactSyncResult = {
  resourceName?: string;
};

export interface GoogleContactsProvider {
  syncContact(contact: Contact): Promise<GoogleContactSyncResult>;
  syncTeamLabel(team: Team): Promise<void>;
  addContactToLabel(contact: Contact, labelName: string): Promise<void>;
}
