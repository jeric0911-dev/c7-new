
export interface FormData {
  name: string;
  profession: string;
  mission: string;
  intro: string;
  link: string;
}

export interface Settings {
  allowDirectMessages: boolean;
  allowMeetupRequests: boolean;
  allowAddToContacts: boolean;
}

export interface ProfileData extends FormData {
  photo: string | null;
  video_url: string | null;
  allow_dm: boolean;
  allow_meetup_requests: boolean;
  allow_add_to_contacts: boolean;
  email: string;
  qr_code_url: string;
  updated_at: string;
}
