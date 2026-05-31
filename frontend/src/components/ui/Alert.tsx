import { ReactNode } from 'react';

interface AlertProps {
  type?: 'success' | 'error' | 'info';
  message: string;
}

const styles = {
  success: 'bg-emerald-50 text-emerald-900 border-emerald-100',
  error: 'bg-rose-50 text-rose-900 border-rose-100',
  info: 'bg-sky-50 text-sky-900 border-sky-100',
};

export default function Alert({ type = 'info', message }: AlertProps) {
  return <div className={`rounded-2xl border px-4 py-3 text-sm ${styles[type]}`}>{message}</div>;
}
