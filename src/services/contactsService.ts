import { contactsData } from '@/data/contactsData';
import { supabase } from '@/integrations/supabase/client';

export interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
  link?: string;
}

export const getContactsData = async (userId?: string): Promise<Contact[]> => {
  if (userId) {
    try {
      // Get user's contacts from Supabase
      const { data, error } = await supabase
        .from('user_contacts')
        .select('*')
        .eq('user_id', userId);

      if (error) throw error;

      if (data && data.length > 0) {
        return data.map(contact => ({
          id: contact.contact_id,
          name: contact.contact_name,
          profession: contact.contact_profession || 'Professional',
          image: contact.contact_photo || '/placeholder.svg',
          mission: contact.contact_mission || 'No mission shared yet.',
          eventTitle: contact.event_title || 'C7Link Event',
          link: contact.contact_link || ''
        }));
      }
    } catch (error) {
      console.error('Error fetching contacts from Supabase:', error);
    }
  }

  // Fallback to static data
  return contactsData;
};

export const saveContact = async (contact: Contact, userId: string) => {
  try {
    const { error } = await supabase
      .from('user_contacts')
      .upsert({
        user_id: userId,
        contact_id: contact.id,
        contact_name: contact.name,
        contact_profession: contact.profession,
        contact_photo: contact.image,
        contact_mission: contact.mission,
        contact_link: contact.link,
        event_title: contact.eventTitle
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error saving contact:', error);
  }
};

export const addContact = async (contact: Contact, userId: string) => {
  try {
    const { error } = await supabase
      .from('user_contacts')
      .insert({
        user_id: userId,
        contact_id: contact.id,
        contact_name: contact.name,
        contact_profession: contact.profession,
        contact_photo: contact.image,
        contact_mission: contact.mission,
        contact_link: contact.link,
        event_title: contact.eventTitle
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error adding contact:', error);
  }
};

export const removeContact = async (contactId: string, userId: string) => {
  try {
    const { error } = await supabase
      .from('user_contacts')
      .delete()
      .eq('user_id', userId)
      .eq('contact_id', contactId);

    if (error) throw error;
  } catch (error) {
    console.error('Error removing contact:', error);
  }
};

export const getContactById = async (contactId: string, userId?: string): Promise<Contact | undefined> => {
  const contacts = await getContactsData(userId);
  return contacts.find(c => c.id === contactId);
};

// Function to sync contacts from other parts of the app (like AI matches, events, etc.)
export const syncContactsFromProfiles = async (profiles: any[], userId: string) => {
  try {
    const existingContacts = await getContactsData(userId);
    const existingIds = new Set(existingContacts.map(c => c.id));

    const newContacts = profiles
      .filter(profile => !existingIds.has(profile.id))
      .map(profile => ({
        user_id: userId,
        contact_id: profile.id,
        contact_name: profile.name || 'Anonymous User',
        contact_profession: profile.profession || 'Professional',
        contact_photo: profile.photo || '/placeholder.svg',
        contact_mission: profile.mission || 'No mission shared yet.',
        event_title: profile.eventTitle || 'C7Link Event',
        contact_link: profile.link || ''
      }));

    if (newContacts.length > 0) {
      const { error } = await supabase
        .from('user_contacts')
        .insert(newContacts);

      if (error) throw error;
      console.log(`Synced ${newContacts.length} new contacts`);
    }
  } catch (error) {
    console.error('Error syncing contacts:', error);
  }
};