import { useEffect, useRef } from 'react';

export function InlineError({ error, onRetry }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.focus();
  }, [error]);

  if (!error) return null;

  return (
    <div
      ref={ref}
      tabIndex="-1"
      role="alert"
      className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
    >
      <div className="font-semibold">{error.error || 'Erreur'}</div>
      <p className="mt-1">{error.message || 'Une erreur est survenue.'}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded-md border border-red-400 px-3 py-1.5 text-sm font-semibold text-red-900 hover:bg-red-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          Reessayer
        </button>
      ) : null}
    </div>
  );
}
