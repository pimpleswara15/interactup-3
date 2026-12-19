import { useEffect } from 'react';

/**
 * Keeps the document title and description in step with the active route.
 * Restores the previous values on unmount so client-side navigation back to a
 * page that does not set its own meta never leaves a stale title behind.
 */
export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute('content') ?? null;
    if (description && meta) meta.setAttribute('content', description);

    return () => {
      document.title = previousTitle;
      if (description && meta && previousDescription !== null) {
        meta.setAttribute('content', previousDescription);
      }
    };
  }, [title, description]);
}
