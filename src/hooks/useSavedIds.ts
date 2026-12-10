import { useCallback, useEffect, useState } from 'react';
import {
  loadSavedIds,
  saveSavedIds,
} from '../lib/savedStorage';

export function useSavedIds() {
  const [savedIds, setSavedIds] = useState<number[]>([]);

  useEffect(() => {
    loadSavedIds().then(setSavedIds);
  }, []);

  const toggleSaved = useCallback(
    (id: number) => {
      const next = savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id];
      setSavedIds(next);
      saveSavedIds(next);
    },
    [savedIds],
  );

  return { savedIds, toggleSaved };
}
