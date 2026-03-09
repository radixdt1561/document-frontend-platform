'use client';

import { useCallback, useState } from 'react';
import { UploadCloud, CheckCircle, XCircle } from 'lucide-react';
import { useUploadDocument } from '@/hooks/useDocuments';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/helpers';

const ACCEPTED = '.pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg';
const MAX_MB = 50;

export function UploadZone() {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const upload = useUploadDocument();

  const pick = useCallback((f: File) => {
    if (f.size > MAX_MB * 1024 * 1024) return alert(`File must be under ${MAX_MB}MB`);
    setFile(f);
    upload.reset();
  }, [upload]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) pick(f);
  };

  const handleSubmit = () => {
    if (!file) return;
    upload.mutate({ file }, { onSuccess: () => setFile(null) });
  };

  return (
    <div className="space-y-4">
      <div
        onDrop={onDrop}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        className={cn(
          'flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-12 transition-colors cursor-pointer',
          dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
        )}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <UploadCloud className={cn('h-10 w-10 mb-3', dragOver ? 'text-blue-500' : 'text-gray-400')} />
        <p className="text-sm font-medium text-gray-700">
          {file ? file.name : 'Drop file here or click to browse'}
        </p>
        <p className="mt-1 text-xs text-gray-400">PDF, Word, Excel, Images — max {MAX_MB}MB</p>
        <input
          id="file-input"
          type="file"
          accept={ACCEPTED}
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) pick(f); }}
        />
      </div>

      {upload.isSuccess && (
        <div className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle className="h-4 w-4" /> File uploaded successfully!
        </div>
      )}

      {upload.isError && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          <XCircle className="h-4 w-4" />
          {(upload.error as any)?.response?.data?.message ?? 'Upload failed. Please try again.'}
        </div>
      )}

      <Button onClick={handleSubmit} disabled={!file} loading={upload.isPending} className="w-full">
        Upload Document
      </Button>
    </div>
  );
}
