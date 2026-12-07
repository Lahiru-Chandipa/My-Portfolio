import { useCallback, useEffect, useRef, useState } from 'react';

export type DownloadStatus = 'idle' | 'loading' | 'success' | 'error';

function triggerFileDownload(blob: Blob, fileName: string) {
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(blobUrl);
}

export function useDownloadCV(cvUrl: string, fileName: string) {
  const [status, setStatus] = useState<DownloadStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isFetchingRef = useRef(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const scheduleReset = useCallback((delayMs: number) => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setErrorMessage(null);
      resetTimerRef.current = null;
    }, delayMs);
  }, []);

  const downloadCV = useCallback(async () => {
    if (isFetchingRef.current) return;

    if (!cvUrl) {
      setStatus('error');
      setErrorMessage('CV file path is not configured yet.');
      scheduleReset(4500);
      return;
    }

    isFetchingRef.current = true;
    setStatus('loading');
    setErrorMessage(null);

    try {
      const response = await fetch(cvUrl);
      if (!response.ok) {
        throw new Error(`Unable to fetch CV (${response.status})`);
      }

      if ((response.headers.get('content-type') ?? '').includes('text/html')) {
        throw new Error('CV file is currently unavailable.');
      }

      triggerFileDownload(await response.blob(), fileName);
      setStatus('success');
      scheduleReset(3000);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not download the CV file. Please try again.'
      );
      scheduleReset(4500);
    } finally {
      isFetchingRef.current = false;
    }
  }, [cvUrl, fileName, scheduleReset]);

  return { status, errorMessage, downloadCV };
}
