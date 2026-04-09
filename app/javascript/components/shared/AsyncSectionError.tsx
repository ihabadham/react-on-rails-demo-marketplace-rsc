import React from 'react';

interface Props {
  title?: string;
  message?: string;
  className?: string;
}

export function AsyncSectionError({
  title = 'Could not load this section',
  message = 'Refresh the page to try again.',
  className = '',
}: Props) {
  return (
    <div className={`rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 ${className}`} role="alert">
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-amber-700">{message}</p>
    </div>
  );
}
