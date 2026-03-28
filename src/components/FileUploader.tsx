import React, { useState } from 'react';
import { Upload } from 'lucide-react';

interface FileUploaderProps {
  onUpload: (files: File[]) => void;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onUpload }) => {
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const files = Array.from(event.target.files);
      onUpload(files);
      
      // Simulate progress
      files.forEach((file: File) => {
        setUploadProgress(prev => ({ ...prev, [file.name]: 0 }));
        let progress = 0;
        const interval = setInterval(() => {
          progress += 10;
          setUploadProgress(prev => ({ ...prev, [file.name]: progress }));
          if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                setUploadProgress(prev => {
                    const next = { ...prev };
                    delete next[file.name];
                    return next;
                });
            }, 500);
          }
        }, 200);
      });
    }
  };

  return (
    <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center gap-4 hover:border-blue-400 transition-all bg-white shadow-sm">
      <Upload className="w-10 h-10 text-blue-500" />
      <div className="text-center">
        <p className="text-slate-700 font-medium">Drag & drop or click to upload</p>
        <p className="text-slate-400 text-sm">Supports multiple files</p>
      </div>
      <input type="file" multiple onChange={handleFileChange} className="hidden" id="file-upload" />
      <label htmlFor="file-upload" className="cursor-pointer bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors">
        Browse Files
      </label>
      
      {Object.entries(uploadProgress).length > 0 && (
        <div className="w-full mt-4 space-y-2">
          {Object.entries(uploadProgress).map(([name, progress]) => (
            <div key={name} className="w-full">
              <div className="flex justify-between text-xs mb-1">
                <span className="truncate max-w-[150px]">{name}</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
