import { useState, useCallback } from "react";

// ─── useLiked — manage liked song IDs ────────────────────────────────────────
export function useLiked(initialIds: number[] = []) {
  const [liked, setLiked] = useState<Set<number>>(new Set(initialIds));

  const toggleLike = useCallback((id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const isLiked = useCallback(
    (id: number) => liked.has(id),
    [liked]
  );

  return { liked, toggleLike, isLiked };
}
