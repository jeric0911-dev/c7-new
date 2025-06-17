
import { supabase } from '@/integrations/supabase/client';

export class VideoUploadService {
  static async uploadVideo(file: File, userId: string): Promise<string | null> {
    try {
      console.log('Starting video upload process...');
      console.log('File details:', {
        name: file.name,
        size: file.size,
        type: file.type
      });

      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}_${Date.now()}.${fileExt}`;
      const filePath = `profile-videos/${fileName}`;

      console.log('Uploading video to Supabase Storage:', filePath);

      const { data, error: uploadError } = await supabase.storage
        .from('profile-media')
        .upload(filePath, file);

      if (uploadError) {
        console.error('Error uploading video:', uploadError);
        throw new Error(uploadError.message);
      }

      console.log('Upload successful, data:', data);

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from('profile-media')
        .getPublicUrl(filePath);

      console.log('Video uploaded successfully, public URL:', publicUrl);
      return publicUrl;
    } catch (error) {
      console.error('Unexpected error uploading video:', error);
      throw error;
    }
  }

  static async deleteVideo(videoUrl: string): Promise<void> {
    try {
      // Extract file path from URL
      const urlParts = videoUrl.split('/');
      const filePath = urlParts.slice(-2).join('/'); // Get last two parts: folder/filename
      
      console.log('Deleting video from Supabase Storage:', filePath);

      const { error } = await supabase.storage
        .from('profile-media')
        .remove([filePath]);

      if (error) {
        console.error('Error deleting video:', error);
      } else {
        console.log('Video deleted successfully');
      }
    } catch (error) {
      console.error('Unexpected error deleting video:', error);
    }
  }
}
