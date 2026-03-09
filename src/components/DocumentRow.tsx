'use client';

import { useState } from 'react';
import { Download, Trash2, FileText } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { documentService } from '@/services/document.service';
import { useAuth } from '@/store/auth.context';
import { Button } from '@/components/ui/Button';
import { formatDate, getFileNameFromKey } from '@/utils/helpers';
import { getApiError } from '@/utils/apiError';
import { DOCUMENTS_KEY } from '@/hooks/useDocuments';
import type { Document } from '@/types';

interface Props {
  document: Document;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export function DocumentRow({ document, onDelete, isDeleting }: Props) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [downloading, setDownloading] = useState(false);

  const prefetch = () =>
    qc.prefetchQuery({
      queryKey: [DOCUMENTS_KEY, document.id],
      queryFn: () => documentService.getById(document.id).then((r) => r.data),
      staleTime: 60_000,
    });

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const { data } = await documentService.getById(document.id);
      const a = Object.assign(globalThis.document.createElement('a'), {
        href: data.url, target: '_blank', rel: 'noopener noreferrer',
      });
      a.click();
    } catch (err) {
      alert(getApiError(err, 'Download failed'));
    } finally {
      setDownloading(false);
    }
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50" onMouseEnter={prefetch}>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 shrink-0 text-blue-500" />
          <span className="text-sm font-medium text-gray-800 truncate max-w-xs">
            {getFileNameFromKey(document.fileName)}
          </span>
        </div>
      </td>
      <td className="py-3 px-4 text-sm text-gray-500">{formatDate(document.createdAt)}</td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" loading={downloading} onClick={handleDownload} className="h-8 px-2">
            <Download className="h-4 w-4" />
            Download
          </Button>
          {user?.role === 'admin' && (
            <Button
              variant="danger"
              loading={isDeleting}
              onClick={() => onDelete(document.id)}
              className="h-8 px-2"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}
