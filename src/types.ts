export interface FileItem {
  id: string;
  name: string;
  type: 'pdf' | 'excel' | 'image' | 'word' | 'other';
  size: number;
  uploadDate: Date;
  content: string;
  folderId: string | null;
  shareLink?: string;
  sharePassword?: string;
  shareExpiry?: Date;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
}
