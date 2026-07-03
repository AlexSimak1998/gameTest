import { useEffect, useRef, type RefObject } from 'react';

interface UseInfiniteScrollOptions {
  hasMore: boolean;
  onLoadMore: () => void;
  root?: RefObject<HTMLElement | null>;
  rootMargin?: string;
}

export const useInfiniteScroll = <T extends HTMLElement>({
  hasMore,
  onLoadMore,
  root,
  rootMargin = '400px',
}: UseInfiniteScrollOptions) => {
  const sentinelRef = useRef<T>(null);
  const onLoadMoreRef = useRef(onLoadMore);
  onLoadMoreRef.current = onLoadMore;

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadMoreRef.current();
        }
      },
      { root: root?.current ?? null, rootMargin },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, rootMargin, root]);

  return sentinelRef;
};
