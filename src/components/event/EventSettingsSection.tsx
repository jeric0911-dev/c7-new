
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

interface EventSettingsSectionProps {
  switches: {
    allowDirectMessaging: boolean;
    publicEvent: boolean;
    allowEarlyNetworking: boolean;
  };
  onSwitchChange: (field: string, value: boolean) => void;
}

const EventSettingsSection = ({ switches, onSwitchChange }: EventSettingsSectionProps) => {
  return (
    <div className="space-y-4">
      <Label className="text-foreground">Event Settings</Label>
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="early-networking" className="text-foreground">
              Allow Early Event Networking
            </Label>
            <Switch
              id="early-networking"
              checked={switches.allowEarlyNetworking}
              onCheckedChange={(checked) => onSwitchChange('allowEarlyNetworking', checked)}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            The Crowd can start creating profiles and linking up before the event if they scan the QR code on your website or are sent the link. (Note: Scammers and Spammers may enter early also if you don't protect your event QR code.) If you don't click the button then the QR code will activate on the start date of the event.
          </p>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="direct-messaging" className="text-foreground">
              Allow direct messaging to Admin
            </Label>
            <Switch
              id="direct-messaging"
              checked={switches.allowDirectMessaging}
              onCheckedChange={(checked) => onSwitchChange('allowDirectMessaging', checked)}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            You may experience high messaging volumes if activated. We recommend you put all itinerary and common Q&A information in your news feed.
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="public-event" className="text-foreground">
              Make Event Public
            </Label>
            <Switch
              id="public-event"
              checked={switches.publicEvent}
              onCheckedChange={(checked) => onSwitchChange('publicEvent', checked)}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Public Events are posted to our homepage. The Crowd must still scan the QR code onsite to join, but this lets folks know C7Link is available
          </p>
        </div>
      </div>
    </div>
  );
};

export default EventSettingsSection;
