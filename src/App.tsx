import React, { useState, useEffect } from 'react';
import { FileItem, Folder } from './types';
import { FileUploader } from './components/FileUploader';
import { FileList } from './components/FileList';
import { PreviewModal } from './components/PreviewModal';
import { ShareModal } from './components/ShareModal';
import { NewFolderModal } from './components/NewFolderModal';
import { Folder as FolderIcon, Search, ChevronLeft, File as FileIcon } from 'lucide-react';

export default function App() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
  const [shareFile, setShareFile] = useState<FileItem | null>(null);
  const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);

  useEffect(() => {
    const storedFiles = localStorage.getItem('sr-storage-files');
    const storedFolders = localStorage.getItem('sr-storage-folders');
    if (storedFiles) setFiles(JSON.parse(storedFiles).map((f: any) => ({ ...f, uploadDate: new Date(f.uploadDate) })));
    if (storedFolders) setFolders(JSON.parse(storedFolders));
  }, []);

  useEffect(() => {
    localStorage.setItem('sr-storage-files', JSON.stringify(files));
    localStorage.setItem('sr-storage-folders', JSON.stringify(folders));
  }, [files, folders]);

  const handleUpload = (uploadedFiles: File[]) => {
    const newFiles: FileItem[] = uploadedFiles.map(file => {
      const type = file.name.endsWith('.pdf') ? 'pdf' : 
                   file.name.endsWith('.xlsx') || file.name.endsWith('.xls') ? 'excel' : 
                   file.name.endsWith('.docx') || file.name.endsWith('.doc') ? 'word' :
                   file.type.startsWith('image/') ? 'image' : 'other';
      return {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type,
        size: file.size,
        uploadDate: new Date(),
        content: URL.createObjectURL(file),
        folderId: currentFolderId,
      };
    });
    setFiles([...files, ...newFiles]);
  };

  const createFolder = (name: string) => {
    setFolders([...folders, { id: Date.now().toString(), name, parentId: currentFolderId }]);
  };

  const handleDelete = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
    setFolders(folders.filter(f => f.id !== id));
  };

  const handleDownload = (file: FileItem) => {
    const link = document.createElement('a');
    link.href = file.content;
    link.download = file.name;
    link.click();
  };

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [sortBy, setSortBy] = useState<'name' | 'date'>('name');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState<'file' | 'other'>('other');

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    setSelectedIds(prev => prev.length === filteredItems.length ? [] : filteredItems.map(i => i.id));
  };

  const deleteSelected = () => {
    setFiles(files.filter(f => !selectedIds.includes(f.id)));
    setFolders(folders.filter(f => !selectedIds.includes(f.id)));
    setSelectedIds([]);
  };

  const currentFolders = folders.filter(f => f.parentId === currentFolderId);
  const currentFiles = files.filter(f => f.folderId === currentFolderId);
  const items = [...currentFolders.map(f => ({ ...f, type: 'folder' as const, size: 0, uploadDate: new Date(), content: '', folderId: f.parentId })), ...currentFiles];

  const currentFolder = folders.find(f => f.id === currentFolderId);
  const folderName = currentFolder ? currentFolder.name : "Root";

  const availableCategories = ['all', ...Array.from(new Set(items.map(item => item.type)))];

  const filteredFiles = items.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOther = items.filter(item => 
    (selectedCategory === 'all' || item.type === selectedCategory) &&
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    const timeA = a.uploadDate ? a.uploadDate.getTime() : 0;
    const timeB = b.uploadDate ? b.uploadDate.getTime() : 0;
    return timeB - timeA;
  });

  const recentFiles = [...files].sort((a, b) => {
    const timeA = a.uploadDate ? a.uploadDate.getTime() : 0;
    const timeB = b.uploadDate ? b.uploadDate.getTime() : 0;
    return timeB - timeA;
  }).slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r p-4 transition-all duration-300 flex flex-col`}>
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <FolderIcon className="w-8 h-8 text-blue-600" />
            {isSidebarOpen && <h1 className="text-xl font-bold text-slate-800">SR STORAGE</h1>}
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 rounded-md hover:bg-slate-100">
            <ChevronLeft className={`w-5 h-5 text-slate-500 transition-transform ${isSidebarOpen ? '' : 'rotate-180'}`} />
          </button>
        </div>
        <nav className="space-y-2">
          <button onClick={() => setActiveMenu('file')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeMenu === 'file' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <FileIcon className="w-5 h-5" />
            {isSidebarOpen && <span className="font-medium">FILE</span>}
          </button>
          <button onClick={() => setActiveMenu('other')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeMenu === 'other' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <FolderIcon className="w-5 h-5" />
            {isSidebarOpen && <span className="font-medium">OTHER</span>}
          </button>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {activeMenu === 'file' ? (
            <div>
              <header className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  {currentFolderId && <button onClick={() => setCurrentFolderId(folders.find(f => f.id === currentFolderId)?.parentId || null)}><ChevronLeft /></button>}
                  <h1 className="text-3xl font-bold text-slate-800">FILE {currentFolderId ? `/ ${folderName}` : ''}</h1>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-8 p-2 border rounded-md" />
                  </div>
                  <select onChange={e => setSortBy(e.target.value as 'name' | 'date')} className="p-2 border rounded-md">
                    <option value="name">Sort by Name</option>
                    <option value="date">Sort by Date</option>
                  </select>
                  <button onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')} className="p-2 border rounded-md">View</button>
                  <button onClick={() => setIsNewFolderModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md">New Folder</button>
                  {selectedIds.length > 0 && <button onClick={deleteSelected} className="bg-red-600 text-white px-4 py-2 rounded-md">Delete Selected</button>}
                </div>
              </header>
              <FileUploader onUpload={handleUpload} />
              <div className="mt-8">
                <FileList 
                  files={filteredFiles} 
                  selectedIds={selectedIds}
                  viewMode={viewMode}
                  onDelete={deleteSelected} 
                  onDownload={handleDownload} 
                  onPreview={setPreviewFile}
                  onShare={setShareFile}
                  onNavigateFolder={setCurrentFolderId}
                  onToggleSelect={toggleSelect}
                  onToggleSelectAll={toggleSelectAll}
                />
              </div>
            </div>
          ) : (
            <div>
              <header className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  {currentFolderId && <button onClick={() => setCurrentFolderId(folders.find(f => f.id === currentFolderId)?.parentId || null)}><ChevronLeft /></button>}
                  <h1 className="text-3xl font-bold text-slate-800">OTHER {currentFolderId ? `/ ${folderName}` : ''}</h1>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-8 p-2 border rounded-md" />
                  </div>
                  <select onChange={e => setSortBy(e.target.value as 'name' | 'date')} className="p-2 border rounded-md">
                    <option value="name">Sort by Name</option>
                    <option value="date">Sort by Date</option>
                  </select>
                  <button onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')} className="p-2 border rounded-md">View</button>
                  <button onClick={() => setIsNewFolderModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md">New Folder</button>
                  {selectedIds.length > 0 && <button onClick={deleteSelected} className="bg-red-600 text-white px-4 py-2 rounded-md">Delete Selected</button>}
                </div>
              </header>
              <div className="flex gap-4 mb-4">
                {availableCategories.map(cat => (
                  <button 
                    key={cat} 
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full capitalize ${selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-white border text-slate-600'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <h2 className="text-2xl font-bold mb-6">Recent Files</h2>
              <FileList 
                files={filteredOther} 
                selectedIds={[]}
                viewMode="list"
                onDelete={() => {}} 
                onDownload={handleDownload} 
                onPreview={setPreviewFile}
                onShare={setShareFile}
                onNavigateFolder={setCurrentFolderId}
                onToggleSelect={() => {}}
                onToggleSelectAll={() => {}}
              />
            </div>
          )}
        </div>
      </main>
      {previewFile && <PreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />}
      {shareFile && <ShareModal file={shareFile} onClose={() => setShareFile(null)} />}
      {isNewFolderModalOpen && <NewFolderModal onClose={() => setIsNewFolderModalOpen(false)} onConfirm={createFolder} />}
    </div>
  );
}
