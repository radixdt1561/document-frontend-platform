import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { documentService } from '@/services/document.service';

export const DOCUMENTS_KEY = 'documents';

export function useDocuments(page = 1, limit = 10) {
  return useQuery({
    queryKey: [DOCUMENTS_KEY, page, limit],
    queryFn: () => documentService.list(page, limit).then((r) => r.data),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    retry: 2,
  });
}

export function useDocument(id: string) {
  return useQuery({
    queryKey: [DOCUMENTS_KEY, id],
    queryFn: () => documentService.getById(id).then((r) => r.data),
    enabled: !!id,
    staleTime: 60_000,
  });
}

export function useDeleteDocument() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => documentService.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: [DOCUMENTS_KEY] }),
  });
}

export function useUploadDocument() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ file }: { file: File }) => {
      const { data } = await documentService.getUploadUrl(file.name, file.type);
      await documentService.uploadToS3(data.url, file);
      return data.key;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [DOCUMENTS_KEY] }),
  });
}
