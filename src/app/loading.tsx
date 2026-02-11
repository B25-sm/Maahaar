import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
      <Skeleton className="h-12 w-64 rounded-maahaar mb-4" />
      <Skeleton className="h-4 w-48 rounded-maahaar" />
    </div>
  );
}
