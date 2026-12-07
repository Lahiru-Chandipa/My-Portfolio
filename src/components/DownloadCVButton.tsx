import { Check, Download, Loader2, type LucideIcon } from 'lucide-react';
import type { DownloadStatus } from '../hooks/useDownloadCV';
import { Button, type ButtonProps } from './Button';

interface DownloadCVButtonProps {
  status: DownloadStatus;
  onDownload: () => void;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  idleLabel?: string;
  className?: string;
}

const STATUS_META: Record<
  DownloadStatus,
  { icon: LucideIcon; label: string; iconClass?: string }
> = {
  idle: { icon: Download, label: 'Download CV' },
  loading: { icon: Loader2, label: 'Preparing...', iconClass: 'animate-spin' },
  success: { icon: Check, label: 'Downloaded', iconClass: 'text-success' },
  error: { icon: Download, label: 'Download CV' },
};

export function DownloadCVButton({
  status,
  onDownload,
  variant = 'secondary',
  size = 'md',
  idleLabel = 'Download CV',
  className = '',
}: DownloadCVButtonProps) {
  const { icon: Icon, label, iconClass } = STATUS_META[status];
  const resolvedLabel = status === 'idle' || status === 'error' ? idleLabel : label;

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={onDownload}
      disabled={status === 'loading'}
      className={className}
    >
      <Icon className={`h-4 w-4 ${iconClass ?? ''}`} aria-hidden="true" />
      <span>{resolvedLabel}</span>
    </Button>
  );
}
