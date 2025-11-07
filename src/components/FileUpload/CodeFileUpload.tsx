import React, { useState, useRef } from 'react';
import { Upload, FileCode, AlertCircle, CheckCircle, X } from 'lucide-react';
import { AIDetectionService } from '../../services/aiDetectionService';

interface CodeFileUploadProps {
  onFileUpload: (file: File, content: string, aiScore: number) => void;
  acceptedExtensions?: string[];
  maxFileSize?: number; // in MB
}

const CodeFileUpload: React.FC<CodeFileUploadProps> = ({
  onFileUpload,
  acceptedExtensions = ['.js', '.ts', '.jsx', '.tsx', '.py', '.java', '.cpp', '.c', '.html', '.css', '.rar', '.zip', '.7z', '.tar', '.gz'],
  maxFileSize = 500
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [aiScore, setAiScore] = useState<number | null>(null);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > maxFileSize * 1024 * 1024) {
      return `File size must be less than ${maxFileSize}MB`;
    }

    // Check file extension
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!acceptedExtensions.includes(extension)) {
      return `File type not supported. Accepted types: ${acceptedExtensions.join(', ')}`;
    }

    return null;
  };

  const processFile = async (file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setUploading(true);
    setError('');

    try {
      // Read file content
      const content = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsText(file);
      });

      // Detect AI generation
      const detectionScore = await AIDetectionService.detectAIGenerated(content);
      
      setUploadedFile(file);
      setAiScore(detectionScore);
      onFileUpload(file, content, detectionScore);

    } catch (err) {
      setError('Failed to process file. Please try again.');
      console.error('File processing error:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    setAiScore(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      {!uploadedFile ? (
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive
              ? 'border-blue-400 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept={acceptedExtensions.join(',')}
            onChange={handleFileSelect}
            disabled={uploading}
          />
          
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
              {uploading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              ) : (
                <Upload className="w-6 h-6 text-gray-400" />
              )}
            </div>
            
            <div>
              <p className="text-lg font-medium text-gray-900">
                {uploading ? 'Processing file...' : 'Upload your code solution'}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Drag and drop your code file here, or click to browse
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Supported formats: {acceptedExtensions.join(', ')} (max {maxFileSize}MB)
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="border rounded-lg p-4 bg-gray-50">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <FileCode className="w-8 h-8 text-blue-600 mt-1" />
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{uploadedFile.name}</h3>
                <p className="text-sm text-gray-500">
                  {(uploadedFile.size / 1024).toFixed(1)} KB
                </p>
                
                {aiScore !== null && (
                  <div className="mt-2 p-2 bg-white rounded border">
                    <div className="flex items-center space-x-2">
                      {aiScore < 0.3 ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-orange-600" />
                      )}
                      <span className={`text-sm font-medium ${AIDetectionService.getScoreColor(aiScore)}`}>
                        {AIDetectionService.getConfidenceLevel(aiScore)}
                      </span>
                    </div>
                    <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          aiScore < 0.3 ? 'bg-green-600' : 
                          aiScore < 0.6 ? 'bg-yellow-600' : 
                          aiScore < 0.8 ? 'bg-orange-600' : 'bg-red-600'
                        }`}
                        style={{ width: `${aiScore * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      AI Detection Score: {(aiScore * 100).toFixed(1)}%
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            <button
              onClick={removeFile}
              className="p-1 hover:bg-gray-200 rounded"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      )}
      
      {error && (
        <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-md">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CodeFileUpload;
