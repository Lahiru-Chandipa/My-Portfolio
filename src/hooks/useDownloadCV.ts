import { useCallback, useState } from 'react';

export type DownloadStatus = 'idle' | 'loading' | 'success' | 'error';

export function useDownloadCV(cvUrl: string, fileName: string) {
  const [status, setStatus] = useState<DownloadStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const downloadCV = useCallback(async () => {
    if (status === 'loading') return;

    if (!cvUrl) {
      setStatus('error');
      setErrorMessage('CV file path is not configured yet.');
      return;
    }

    setStatus('loading');
    setErrorMessage(null);

    try {
      const response = await fetch(cvUrl, { method: 'GET' });
      if (!response.ok) {
        throw new Error(`Unable to fetch CV (${response.status})`);
      }

      const contentType = response.headers.get('content-type') ?? '';
      if (contentType.includes('text/html')) {
        throw new Error('CV file is currently a placeholder and not yet uploaded.');
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);

      setStatus('success');
      window.setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not download the CV file. Please try again.'
      );
      window.setTimeout(() => {
        setStatus('idle');
        setErrorMessage(null);
      }, 4500);
    }
  }, [cvUrl, fileName, status]);

  return { status, errorMessage, downloadCV };
}
