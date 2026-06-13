import { GooglePeopleContactsProvider } from "./GooglePeopleContactsProvider.js";

export function createGoogleContactsProvider(): GooglePeopleContactsProvider {
  return new GooglePeopleContactsProvider();
}
