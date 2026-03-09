'use client';

import { useParams, useRouter } from 'next/navigation';
import { useDocument } from '@/hooks/useDocuments';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { Download, ArrowLeft } from 'lucide-react';

export default function DocumentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isError } = useDocument(id);

  const openUrl = (url: string) => {
    const a = Object.assign(document.createElement('a'), {
      href: url, target: '_blank', rel: 'noopener noreferrer',
    });
    a.click();
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-xl space-y-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        {isLoading && <div className="flex justify-center py-16"><Spinner /></div>}

        {isError && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            Document not found or access denied.
          </div>
        )}

        {data && (
          <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
            <h1 className="text-lg font-semibold">Document Preview</h1>
            <p className="text-sm text-gray-500">
              The signed URL is valid for 60 seconds. Click below to open.
            </p>
            <Button onClick={() => openUrl(data.url)}>
              <Download className="h-4 w-4" />
              Open / Download
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
