import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ArrowLeft, Video, CheckCircle, AlertCircle, Upload, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { VideoUploadService } from '@/services/videoUploadService';
import { supabase } from '@/integrations/supabase/client';

const VideoUploadTest = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isTesting, setIsTesting] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<string>('');

  const runDiagnostics = async () => {
    setIsTesting(true);
    setTestResults(null);
    setUploadProgress('');

    const results = {
      timestamp: new Date().toISOString(),
      user: user ? { id: user.id, email: user.email } : null,
      tests: {} as any
    };

    try {
      // Test 1: Check if user is authenticated
      results.tests.authentication = {
        status: !!user,
        message: user ? 'User is authenticated' : 'User is not authenticated'
      };

      // Test 2: Check Supabase connection
      try {
        const { data, error } = await supabase.from('profiles').select('count').limit(1);
        results.tests.supabaseConnection = {
          status: !error,
          message: error ? `Supabase connection failed: ${error.message}` : 'Supabase connection successful'
        };
      } catch (error) {
        results.tests.supabaseConnection = {
          status: false,
          message: `Supabase connection error: ${error}`
        };
      }

      // Test 3: Check storage access
      try {
        const hasStorageAccess = await VideoUploadService.checkStorageAccess();
        results.tests.storageAccess = {
          status: hasStorageAccess,
          message: hasStorageAccess ? 'Storage access successful' : 'Storage access failed - profile-media bucket not found'
        };
      } catch (error) {
        results.tests.storageAccess = {
          status: false,
          message: `Storage access error: ${error}`
        };
      }

      // Test 4: List available buckets
      try {
        const { data: buckets, error } = await supabase.storage.listBuckets();
        results.tests.availableBuckets = {
          status: !error,
          buckets: buckets?.map(b => b.name) || [],
          message: error ? `Failed to list buckets: ${error.message}` : `Found ${buckets?.length || 0} buckets`
        };
      } catch (error) {
        results.tests.availableBuckets = {
          status: false,
          buckets: [],
          message: `Error listing buckets: ${error}`
        };
      }

      setTestResults(results);
      toast({
        title: "Diagnostics Complete",
        description: "Check the results below for any issues.",
      });

    } catch (error) {
      console.error('Diagnostics failed:', error);
      toast({
        title: "Diagnostics Failed",
        description: "An error occurred while running diagnostics.",
        variant: "destructive"
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      toast({
        title: "File Selected",
        description: `${file.name} (${(file.size / 1024 / 1024).toFixed(2)}MB)`,
      });
    }
  };

  const testVideoUpload = async () => {
    if (!selectedFile || !user) {
      toast({
        title: "No File Selected",
        description: "Please select a video file first.",
        variant: "destructive"
      });
      return;
    }

    setIsTesting(true);
    setUploadProgress('Starting upload...');

    try {
      setUploadProgress('Validating file...');

      // Validate file
      const maxSize = 50 * 1024 * 1024;
      if (selectedFile.size > maxSize) {
        throw new Error(`File too large: ${(selectedFile.size / 1024 / 1024).toFixed(2)}MB (max 50MB)`);
      }

      const allowedTypes = ['video/mp4', 'video/mov', 'video/avi', 'video/webm'];
      if (!allowedTypes.includes(selectedFile.type)) {
        throw new Error(`Invalid file type: ${selectedFile.type}`);
      }

      setUploadProgress('Checking storage access...');
      const hasStorageAccess = await VideoUploadService.checkStorageAccess();
      if (!hasStorageAccess) {
        throw new Error('Storage not accessible');
      }

      setUploadProgress('Uploading video...');
      const videoUrl = await VideoUploadService.uploadVideo(selectedFile, user.id);

      setUploadProgress('Upload complete!');

      toast({
        title: "Upload Successful!",
        description: `Video uploaded: ${videoUrl}`,
      });

      // Clean up the test file
      setTimeout(async () => {
        try {
          await VideoUploadService.deleteVideo(videoUrl);
          console.log('Test video cleaned up');
        } catch (error) {
          console.warn('Failed to clean up test video:', error);
        }
      }, 5000);

    } catch (error) {
      console.error('Upload test failed:', error);
      toast({
        title: "Upload Test Failed",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive"
      });
    } finally {
      setIsTesting(false);
      setUploadProgress('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate(-1)} className="text-purple-400 hover:text-white">
            <ArrowLeft size={24} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Video Upload Diagnostics
            </h1>
            <p className="text-gray-400 text-sm">
              Test and troubleshoot video upload functionality
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 space-y-6">
        {/* Diagnostics Section */}
        <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center flex items-center justify-center gap-2">
              <AlertCircle className="text-purple-400" size={24} />
              System Diagnostics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={runDiagnostics}
              disabled={isTesting}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
            >
              {isTesting ? 'Running Diagnostics...' : 'Run Diagnostics'}
            </Button>

            {testResults && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Test Results:</h3>
                {Object.entries(testResults.tests).map(([testName, result]: [string, any]) => (
                  <div key={testName} className="flex items-center gap-3 p-3 bg-black/20 rounded-lg">
                    {result.status ? (
                      <CheckCircle size={20} className="text-green-400" />
                    ) : (
                      <AlertCircle size={20} className="text-red-400" />
                    )}
                    <div className="flex-1">
                      <p className="text-white font-medium capitalize">{testName.replace(/([A-Z])/g, ' $1')}</p>
                      <p className="text-gray-400 text-sm">{result.message}</p>
                      {result.buckets && (
                        <p className="text-gray-500 text-xs">Buckets: {result.buckets.join(', ')}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Video Upload Test */}
        <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center flex items-center justify-center gap-2">
              <Video className="text-purple-400" size={24} />
              Video Upload Test
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <input
                type="file"
                accept="video/mp4,video/mov,video/avi,video/webm"
                onChange={handleFileSelect}
                className="hidden"
                id="test-video"
              />
              <label htmlFor="test-video">
                <Button variant="outline" className="w-full bg-purple-900/30 border-purple-500/30 text-purple-300 hover:bg-purple-800/30" asChild>
                  <span className="flex items-center gap-2 cursor-pointer">
                    <Upload size={16} />
                    {selectedFile ? `Selected: ${selectedFile.name}` : 'Select Test Video'}
                  </span>
                </Button>
              </label>
            </div>

            {selectedFile && (
              <div className="p-3 bg-black/20 rounded-lg">
                <p className="text-white font-medium">File Details:</p>
                <p className="text-gray-400 text-sm">Name: {selectedFile.name}</p>
                <p className="text-gray-400 text-sm">Size: {(selectedFile.size / 1024 / 1024).toFixed(2)}MB</p>
                <p className="text-gray-400 text-sm">Type: {selectedFile.type}</p>
              </div>
            )}

            <Button
              onClick={testVideoUpload}
              disabled={!selectedFile || isTesting}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
            >
              {isTesting ? 'Testing Upload...' : 'Test Video Upload'}
            </Button>

            {uploadProgress && (
              <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <p className="text-blue-300 text-sm">{uploadProgress}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center">Troubleshooting Guide</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <h4 className="text-white font-medium">Common Issues:</h4>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• <strong>Storage Access Failed:</strong> Supabase storage bucket "profile-media" not configured</li>
                <li>• <strong>File Too Large:</strong> Video exceeds 50MB limit - compress or use shorter video</li>
                <li>• <strong>Invalid File Type:</strong> Use MP4, MOV, AVI, or WebM format</li>
                <li>• <strong>Permission Denied:</strong> Check Supabase storage policies</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default VideoUploadTest; 