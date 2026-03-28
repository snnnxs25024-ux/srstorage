import React, { useState } from 'react';
import { FileItem } from '../types';
import { X } from 'lucide-react';

interface ShareModalProps {
  file: FileItem;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ file, onClose }) => {
  const [password, setPassword] = useState('');
  const shareLink = `https://sr-storage.com/share/${file.id}`;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Share {file.name}</h2>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <input type="text" readOnly value={shareLink} className="w-full p-2 border rounded mb-2" />
        <input type="password" placeholder="Password (optional)" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-2 border rounded mb-4" />
        <button onClick={() => alert('Link copied!')} className="w-full bg-blue-600 text-white py-2 rounded">Copy Link</button>
      </div>
    </div>
  );
};
