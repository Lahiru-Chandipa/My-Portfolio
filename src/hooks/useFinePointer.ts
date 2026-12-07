import { useSyncExternalStore } from 'react';

const FINE_POINTER_QUERY = '(pointer: fine)';

function subscribe(callback: () => void) {
  const media = window.matchMedia(FINE_POINTER_QUERY);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/** Subscribes to fine-pointer capability without redundant mount state flashes. */
export function useFinePointer(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
