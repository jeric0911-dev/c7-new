
import { supabase } from '@/integrations/supabase/client';

export class VideoUploadService {
  static async uploadVideo(file: File, userId: string): Promise<string | null> {
    try {
      console.log('Starting video upload process...');
      console.log('File details:', {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: new Date(file.lastModified).toISOString()
      });

      // Validate file size (max 50MB)
      const maxSize = 50 * 1024 * 1024; // 50MB
      if (file.size > maxSize) {
        throw new Error(`File size (${(file.size / 1024 / 1024).toFixed(2)}MB) exceeds the maximum allowed size of 50MB`);
      }

      // Validate file type
      const allowedTypes = ['video/mp4', 'video/mov', 'video/avi', 'video/webm'];
      if (!allowedTypes.includes(file.type)) {
        throw new Error(`File type ${file.type} is not supported. Please use MP4, MOV, AVI, or WebM format.`);
      }

      const fileExt = file.name.split('.').pop()?.toLowerCase();
      const fileName = `${userId}_${Date.now()}.${fileExt}`;
      const filePath = `profile-videos/${fileName}`;

      console.log('Uploading video to Supabase Storage:', filePath);
      console.log('Storage bucket: profile-media');

      // Check if storage bucket exists and is accessible
      const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
      if (bucketError) {
        console.error('Error listing buckets:', bucketError);
        throw new Error('Unable to access storage. Please check your Supabase configuration.');
      }

      const profileMediaBucket = buckets?.find(bucket => bucket.name === 'profile-media');
      if (!profileMediaBucket) {
        console.error('profile-media bucket not found. Available buckets:', buckets?.map(b => b.name));
        throw new Error('Storage bucket "profile-media" not found. Please configure Supabase storage.');
      }

      console.log('Found profile-media bucket:', profileMediaBucket);

      const { data, error: uploadError } = await supabase.storage
        .from('profile-media')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        console.error('Error uploading video:', uploadError);

        // Provide more specific error messages
        if (uploadError.message.includes('File size')) {
          throw new Error('File is too large. Please compress your video or choose a shorter one.');
        } else if (uploadError.message.includes('bucket')) {
          throw new Error('Storage bucket not accessible. Please check your Supabase configuration.');
        } else if (uploadError.message.includes('permission')) {
          throw new Error('Permission denied. Please check your Supabase storage policies.');
        } else {
          throw new Error(`Upload failed: ${uploadError.message}`);
        }
      }

      console.log('Upload successful, data:', data);

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from('profile-media')
        .getPublicUrl(filePath);

      console.log('Video uploaded successfully, public URL:', publicUrl);

      // Verify the URL is accessible
      try {
        const response = await fetch(publicUrl, { method: 'HEAD' });
        if (!response.ok) {
          console.warn('Public URL might not be accessible yet:', response.status);
        }
      } catch (error) {
        console.warn('Could not verify public URL accessibility:', error);
      }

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
        throw new Error(`Failed to delete video: ${error.message}`);
      } else {
        console.log('Video deleted successfully');
      }
    } catch (error) {
      console.error('Unexpected error deleting video:', error);
      throw error;
    }
  }

  static async checkStorageAccess(): Promise<boolean> {
    try {
      const { data, error } = await supabase.storage.listBuckets();
      if (error) {
        console.error('Storage access check failed:', error);
        return false;
      }

      const hasProfileMediaBucket = data?.some(bucket => bucket.name === 'profile-media');
      console.log('Storage access check result:', { hasProfileMediaBucket, buckets: data?.map(b => b.name) });

      return hasProfileMediaBucket || false;
    } catch (error) {
      console.error('Error checking storage access:', error);
      return false;
    }
  }
}
