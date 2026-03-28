import React, { useState } from 'react';
import { X } from 'lucide-react';

interface NewFolderModalProps {
  onClose: () => void;
  onConfirm: (name: string) => void;
}

export const NewFolderModal: React.FC<NewFolderModalProps> = ({ onClose, onConfirm }) => {
  const [name, setName] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">New Folder</h2>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <input 
          type="text" 
          placeholder="Folder name" 
          value={name} 
          onChange={e => setName(e.target.value)} 
          className="w-full p-2 border rounded mb-4" 
        />
        <button 
          onClick={() => { if (name) onConfirm(name); onClose(); }} 
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Create
        </button>
      </div>
    </div>
  );
};
