import dynamic from 'next/dynamic';
import { AppShell } from '@/components/layout/AppShell';

const UploadZone = dynamic(() => import('@/components/UploadZone').then(m => ({ default: m.UploadZone })), {
  ssr: false,
  loading: () => <div className="h-48 animate-pulse rounded-xl bg-gray-200" />,
});

export default function UploadPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-xl space-y-4">
        <h1 className="text-lg font-semibold">Upload Document</h1>
        <UploadZone />
      </div>
    </AppShell>
  );
}
