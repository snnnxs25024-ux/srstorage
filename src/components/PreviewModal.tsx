import React, { useEffect } from 'react';
import { FileItem } from '../types';
import { X } from 'lucide-react';

interface PreviewModalProps {
  file: FileItem;
  onClose: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ file, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Preview: {file.name}</h2>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="bg-slate-100 p-4 rounded flex items-center justify-center h-96 w-full">
          {file.type === 'image' ? (
            <img src={file.content} alt={file.name} className="max-h-full" />
          ) : file.type === 'pdf' ? (
            <iframe src={file.content} className="w-full h-full" title={file.name} />
          ) : file.type === 'excel' || file.type === 'word' ? (
            <div className="flex flex-col items-center justify-center h-full">
              <p className="text-slate-500 mb-2">Preview not available for {file.type} files.</p>
              <a href={file.content} download={file.name} className="text-blue-600 underline">Download to view</a>
            </div>
          ) : (
            <p className="text-slate-500">Preview not available for {file.type}. Please download to view.</p>
          )}
        </div>
      </div>
    </div>
  );
};
