'use client';
import { useRef } from 'react';

// One request identity per unchanged submission. Never persist client details on disk.
export function useBookingRetry() {
  const last = useRef<{ payload: string; key: string } | null>(null);
  return {
    keyFor(input: object) {
      const payload = JSON.stringify(input);
      if (last.current?.payload !== payload) last.current = { payload, key: crypto.randomUUID() };
      return last.current.key;
    },
    clear() {
      last.current = null;
    },
  };
}
