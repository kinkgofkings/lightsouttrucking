import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-sm items-center gap-2.5 rounded-lg border border-[#F97316]/40 bg-[#14161B] px-4 py-2.5 text-xs font-medium text-[#F4F1EA]"
    >
      <WifiOff className="h-4 w-4 text-[#F97316] shrink-0" aria-hidden="true" />
      <span>Offline Mode — Cached app views remain available.</span>
    </div>
  );
}
