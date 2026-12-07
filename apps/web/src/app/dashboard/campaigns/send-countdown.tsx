'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export function SendCountdown({ nextSendAt }: { nextSendAt: string | null }) {
  const [now, setNow] = useState<number | null>(null);
  const router = useRouter();
  useEffect(() => {
    setNow(Date.now());
    const clock = setInterval(() => setNow(Date.now()), 1000);
    const refresh = setInterval(() => router.refresh(), 15000);
    return () => { clearInterval(clock); clearInterval(refresh); };
  }, [router]);
  if (!nextSendAt || now === null) return null;
  const seconds = Math.max(0, Math.ceil((Date.parse(nextSendAt) - now) / 1000));
  return (
    <p className="mt-2 text-sm tabular-nums text-amber-700 dark:text-amber-300">
      {seconds > 0
        ? `Waiting · ${Math.floor(seconds / 60)}m ${String(seconds % 60).padStart(2, '0')}s remaining · Next send eligible at ${new Date(nextSendAt).toLocaleTimeString()}`
        : 'Wait ended · Waiting for the sender'}
      <span className="block text-xs text-neutral-500">Sending depends on available quota, sending hours and connection.</span>
    </p>
  );
}
