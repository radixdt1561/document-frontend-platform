export type Role = 'admin' | 'user';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface Document {
  id: string;
  fileName: string;
  fileUrl: string;
  fileSize?: number;
  createdAt: string;
}

export interface DocumentsResponse {
  total: number;
  page: number;
  limit: number;
  documents: Document[];
}

export interface UploadUrlResponse {
  url: string;
  key: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}
