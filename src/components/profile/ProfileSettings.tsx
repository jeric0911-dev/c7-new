
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

interface Settings {
  allowDirectMessages: boolean;
  allowMeetupRequests: boolean;
  allowAddToContacts: boolean;
}

interface ProfileSettingsProps {
  settings: Settings;
  onSettingChange: (setting: string, value: boolean) => void;
}

const ProfileSettings = ({ settings, onSettingChange }: ProfileSettingsProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-foreground">Allow Direct Messages</Label>
        </div>
        <Switch
          checked={settings.allowDirectMessages}
          onCheckedChange={(checked) => onSettingChange('allowDirectMessages', checked)}
        />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-foreground">Allow Meetup Requests</Label>
        </div>
        <Switch
          checked={settings.allowMeetupRequests}
          onCheckedChange={(checked) => onSettingChange('allowMeetupRequests', checked)}
        />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-foreground">Allow Add to Contacts</Label>
        </div>
        <Switch
          checked={settings.allowAddToContacts}
          onCheckedChange={(checked) => onSettingChange('allowAddToContacts', checked)}
        />
      </div>
    </div>
  );
};

export default ProfileSettings;
