import { contactsData } from '@/data/contactsData';

export interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
  link?: string;
}

export const getContactsData = (): Contact[] => {
  // First, try to get contacts from localStorage (dynamic data)
  const savedContacts = localStorage.getItem('dynamicContacts');
  if (savedContacts) {
    try {
      const parsed = JSON.parse(savedContacts);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (error) {
      console.error('Error parsing saved contacts:', error);
    }
  }

  // Fallback to static data
  return contactsData;
};

export const saveContact = (contact: Contact) => {
  const existingContacts = getContactsData();
  const updatedContacts = existingContacts.map(c =>
    c.id === contact.id ? contact : c
  );
  localStorage.setItem('dynamicContacts', JSON.stringify(updatedContacts));
};

export const addContact = (contact: Contact) => {
  const existingContacts = getContactsData();
  const updatedContacts = [...existingContacts, contact];
  localStorage.setItem('dynamicContacts', JSON.stringify(updatedContacts));
};

export const removeContact = (contactId: string) => {
  const existingContacts = getContactsData();
  const updatedContacts = existingContacts.filter(c => c.id !== contactId);
  localStorage.setItem('dynamicContacts', JSON.stringify(updatedContacts));
};

export const getContactById = (contactId: string): Contact | undefined => {
  const contacts = getContactsData();
  return contacts.find(c => c.id === contactId);
};

// Function to sync contacts from other parts of the app (like AI matches, events, etc.)
export const syncContactsFromProfiles = (profiles: any[]) => {
  const existingContacts = getContactsData();
  const existingIds = new Set(existingContacts.map(c => c.id));

  const newContacts = profiles
    .filter(profile => !existingIds.has(profile.id))
    .map(profile => ({
      id: profile.id,
      name: profile.name || 'Anonymous User',
      profession: profile.profession || 'Professional',
      image: profile.photo || '/placeholder.svg',
      mission: profile.mission || 'No mission shared yet.',
      eventTitle: profile.eventTitle || 'C7Link Event',
      link: profile.link || ''
    }));

  if (newContacts.length > 0) {
    const updatedContacts = [...existingContacts, ...newContacts];
    localStorage.setItem('dynamicContacts', JSON.stringify(updatedContacts));
    console.log(`Synced ${newContacts.length} new contacts`);
  }
}; 