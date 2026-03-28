import React from 'react';
import { FileItem } from '../types';
import { Trash2, Download, FileText, FileSpreadsheet, Image as ImageIcon, File, Eye, Share2, Folder, CheckSquare, Square } from 'lucide-react';

interface FileListProps {
  files: FileItem[];
  selectedIds: string[];
  viewMode: 'list' | 'grid';
  onDelete: (ids: string[]) => void;
  onDownload: (file: FileItem) => void;
  onPreview: (file: FileItem) => void;
  onShare: (file: FileItem) => void;
  onNavigateFolder: (folderId: string | null) => void;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
}

export const FileList: React.FC<FileListProps> = ({ 
  files, selectedIds, viewMode, onDelete, onDownload, onPreview, onShare, onNavigateFolder, onToggleSelect, onToggleSelectAll 
}) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-8 h-8 text-red-500" />;
      case 'excel': return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
      case 'word': return <FileText className="w-8 h-8 text-blue-700" />;
      case 'image': return <ImageIcon className="w-8 h-8 text-blue-500" />;
      case 'folder': return <Folder className="w-8 h-8 text-yellow-500" />;
      default: return <File className="w-8 h-8 text-slate-500" />;
    }
  };

  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {files.map(file => (
          <div key={file.id} className={`p-4 border rounded-lg flex flex-col items-center gap-2 ${selectedIds.includes(file.id) ? 'bg-blue-50 border-blue-200' : 'bg-white'}`}>
            <button onClick={() => onToggleSelect(file.id)} className="self-end">
              {selectedIds.includes(file.id) ? <CheckSquare className="w-5 h-5 text-blue-600" /> : <Square className="w-5 h-5 text-slate-400" />}
            </button>
            {getIcon(file.type)}
            <span className="text-sm font-medium truncate w-full text-center">{file.name}</span>
            {file.type === 'folder' && <button onClick={() => onNavigateFolder(file.id)} className="text-blue-600 text-xs">Open</button>}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="p-4"><button onClick={onToggleSelectAll}>{selectedIds.length === files.length && files.length > 0 ? <CheckSquare className="w-5 h-5 text-blue-600" /> : <Square className="w-5 h-5 text-slate-400" />}</button></th>
            <th className="p-4 text-sm font-semibold text-slate-600">Name</th>
            <th className="p-4 text-sm font-semibold text-slate-600">Type</th>
            <th className="p-4 text-sm font-semibold text-slate-600">Size</th>
            <th className="p-4 text-sm font-semibold text-slate-600">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {files.map(file => (
            <tr key={file.id} className={`hover:bg-slate-50 transition-colors ${selectedIds.includes(file.id) ? 'bg-blue-50/50' : ''}`}>
              <td className="p-4"><button onClick={() => onToggleSelect(file.id)}>{selectedIds.includes(file.id) ? <CheckSquare className="w-5 h-5 text-blue-600" /> : <Square className="w-5 h-5 text-slate-400" />}</button></td>
              <td className="p-4 flex items-center gap-3">
                {file.type === 'folder' ? <Folder className="w-5 h-5 text-yellow-500" /> : getIcon(file.type)}
                <span className="text-sm font-medium text-slate-900">{file.name}</span>
              </td>
              <td className="p-4 text-sm text-slate-600 capitalize">{file.type}</td>
              <td className="p-4 text-sm text-slate-600">{file.type !== 'folder' ? `${(file.size / 1024).toFixed(2)} KB` : '-'}</td>
              <td className="p-4 flex gap-3">
                {file.type !== 'folder' && (
                  <>
                    <button onClick={() => onPreview(file)} className="text-slate-400 hover:text-blue-600"><Eye className="w-4 h-4" /></button>
                    <button onClick={() => onShare(file)} className="text-slate-400 hover:text-blue-600"><Share2 className="w-4 h-4" /></button>
                    <button onClick={() => onDownload(file)} className="text-slate-400 hover:text-blue-600"><Download className="w-4 h-4" /></button>
                  </>
                )}
                {file.type === 'folder' && (
                  <button onClick={() => onNavigateFolder(file.id)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Open</button>
                )}
                <button onClick={() => onDelete([file.id])} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
