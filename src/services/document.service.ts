import axios from 'axios';
import { api } from './api';
import { assertS3Url } from '@/utils/validateUrl';
import type { DocumentsResponse, UploadUrlResponse } from '@/types';

export const documentService = {
  list: (page = 1, limit = 10) =>
    api.get<DocumentsResponse>('/documents', { params: { page, limit } }),

  getById: (id: string) =>
    api.get<{ url: string }>(`/documents/${id}`),

  getUploadUrl: (fileName: string, contentType: string) =>
    api.post<UploadUrlResponse>('/documents/upload-url', { fileName, contentType }),

  uploadToS3: (uploadUrl: string, file: File) =>
    axios.put(assertS3Url(uploadUrl), file, { headers: { 'Content-Type': file.type } }),

  delete: (id: string) =>
    api.delete<{ message: string }>(`/documents/${id}`),
};
