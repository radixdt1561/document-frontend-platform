'use client';

import { useState } from 'react';
import { useDocuments, useDeleteDocument } from '@/hooks/useDocuments';
import { DocumentRow } from '@/components/DocumentRow';
import { AppShell } from '@/components/layout/AppShell';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { getApiError } from '@/utils/apiError';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function DashboardPage() {
  const [page, setPage] = useState(1);
  const limit = 10;
  const { data, isLoading, isError, error } = useDocuments(page, limit);
  const deleteMutation = useDeleteDocument();

  const totalPages = data ? Math.ceil(data.total / limit) : 1;

  return (
    <AppShell>
      <ErrorBoundary>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold">Documents</h1>
            {data && <span className="text-sm text-gray-500">{data.total} total</span>}
          </div>

          {isLoading && (
            <div className="flex justify-center py-16"><Spinner /></div>
          )}

          {isError && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {getApiError(error, 'Failed to load documents')}
            </div>
          )}

          {data && data.documents.length === 0 && (
            <div className="rounded-xl border border-dashed border-gray-300 py-16 text-center text-sm text-gray-400">
              No documents yet. Upload your first file.
            </div>
          )}

          {data && data.documents.length > 0 && (
            <>
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <table className="w-full">
                  <thead className="bg-gray-50 text-xs font-medium uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="py-3 px-4 text-left">File name</th>
                      <th className="py-3 px-4 text-left">Uploaded</th>
                      <th className="py-3 px-4 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.documents.map((doc) => (
                      <DocumentRow
                        key={doc.id}
                        document={doc}
                        onDelete={deleteMutation.mutate}
                        isDeleting={deleteMutation.isPending && deleteMutation.variables === doc.id}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="h-8 px-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="text-sm text-gray-600">
                    Page {page} of {totalPages}
                  </span>
                  <Button
                    variant="ghost"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="h-8 px-2"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </ErrorBoundary>
    </AppShell>
  );
}
