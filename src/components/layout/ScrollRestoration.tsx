'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const HISTORY_SCROLL_KEY = '__starryScrollPosition';
const LAYOUT_STABLE_MS = 350;
const MAX_LAYOUT_WAIT_MS = 4000;

interface StoredScrollPosition {
  entryId: string;
  x: number;
  y: number;
}

interface PendingScrollRestoration {
  position: StoredScrollPosition;
  pathname: string;
}

let entrySequence = 0;

function getStateRecord(state: unknown): Record<string, unknown> {
  return state !== null && typeof state === 'object'
    ? (state as Record<string, unknown>)
    : {};
}

function readScrollPosition(state: unknown): StoredScrollPosition | null {
  const value = getStateRecord(state)[HISTORY_SCROLL_KEY];
  if (value === null || typeof value !== 'object') return null;

  const position = value as Record<string, unknown>;
  if (
    typeof position.entryId !== 'string' ||
    typeof position.x !== 'number' ||
    !Number.isFinite(position.x) ||
    typeof position.y !== 'number' ||
    !Number.isFinite(position.y)
  ) {
    return null;
  }

  return {
    entryId: position.entryId,
    x: Math.max(0, position.x),
    y: Math.max(0, position.y),
  };
}

function withScrollPosition(
  state: unknown,
  position: StoredScrollPosition
): Record<string, unknown> {
  return {
    ...getStateRecord(state),
    [HISTORY_SCROLL_KEY]: position,
  };
}

function createScrollPosition(x: number, y: number): StoredScrollPosition {
  const entryId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${++entrySequence}`;

  return { entryId, x, y };
}

function getDocumentHeight(): number {
  return Math.max(
    document.documentElement.scrollHeight,
    document.body?.scrollHeight ?? 0
  );
}

function scrollToPosition(position: StoredScrollPosition): void {
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo({ left: position.x, top: position.y, behavior: 'auto' });
  root.style.scrollBehavior = previousBehavior;
}

export function ScrollRestoration() {
  const pathname = usePathname();
  const [popStateVersion, setPopStateVersion] = useState(0);
  const pendingRef = useRef<PendingScrollRestoration | null>(null);
  const activePositionRef = useRef<StoredScrollPosition | null>(null);
  const savePositionRef = useRef<() => void>(() => {});
  const lockAnchoringRef = useRef<() => void>(() => {});
  const unlockAnchoringRef = useRef<() => void>(() => {});

  useEffect(() => {
    const history = window.history;
    const previousRestoration = history.scrollRestoration;
    let originalPushState: History['pushState'] | null = null;
    let originalReplaceState: History['replaceState'] | null = null;
    let wrappedPushState: History['pushState'] | null = null;
    let wrappedReplaceState: History['replaceState'] | null = null;
    let saveFrame = 0;
    let setupFrame = 0;
    let disposed = false;

    let savedLayoutStyles: {
      htmlOverflowAnchor: string;
      bodyOverflowAnchor: string;
      htmlMinHeight: string;
      bodyMinHeight: string;
    } | null = null;

    const unlockAnchoring = () => {
      if (!savedLayoutStyles) return;
      document.documentElement.style.overflowAnchor =
        savedLayoutStyles.htmlOverflowAnchor;
      document.body.style.overflowAnchor = savedLayoutStyles.bodyOverflowAnchor;
      document.documentElement.style.minHeight = savedLayoutStyles.htmlMinHeight;
      document.body.style.minHeight = savedLayoutStyles.bodyMinHeight;
      savedLayoutStyles = null;
    };

    const lockAnchoring = () => {
      if (savedLayoutStyles) return;
      savedLayoutStyles = {
        htmlOverflowAnchor: document.documentElement.style.overflowAnchor,
        bodyOverflowAnchor: document.body.style.overflowAnchor,
        htmlMinHeight: document.documentElement.style.minHeight,
        bodyMinHeight: document.body.style.minHeight,
      };
      document.documentElement.style.overflowAnchor = 'none';
      document.body.style.overflowAnchor = 'none';
    };

    lockAnchoringRef.current = lockAnchoring;
    unlockAnchoringRef.current = unlockAnchoring;

    const cancelPendingRestoration = () => {
      if (!pendingRef.current) return;
      pendingRef.current = null;
      setPopStateVersion((version) => version + 1);
    };

    const savePositionNow = () => {
      if (!originalReplaceState || pendingRef.current) return;

      const current =
        readScrollPosition(history.state) ?? activePositionRef.current;
      if (!current) return;

      const updated = {
        ...current,
        x: window.scrollX,
        y: window.scrollY,
      };
      activePositionRef.current = updated;
      originalReplaceState(withScrollPosition(history.state, updated), '');
    };

    savePositionRef.current = savePositionNow;

    const schedulePositionSave = () => {
      if (pendingRef.current || saveFrame) return;
      saveFrame = window.requestAnimationFrame(() => {
        saveFrame = 0;
        savePositionNow();
      });
    };

    const handlePopState = (event: PopStateEvent) => {
      if (saveFrame) {
        window.cancelAnimationFrame(saveFrame);
        saveFrame = 0;
      }

      const position = readScrollPosition(event.state);
      if (!position) {
        pendingRef.current = null;
        unlockAnchoring();
        return;
      }

      activePositionRef.current = position;
      pendingRef.current = {
        position,
        pathname: window.location.pathname,
      };
      lockAnchoring();
      setPopStateVersion((version) => version + 1);
    };

    const handleUserIntent = () => {
      cancelPendingRestoration();
      unlockAnchoring();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        [' ', 'ArrowDown', 'ArrowUp', 'End', 'Home', 'PageDown', 'PageUp'].includes(
          event.key
        )
      ) {
        handleUserIntent();
      }
    };

    setupFrame = window.requestAnimationFrame(() => {
      history.scrollRestoration = 'manual';
      originalPushState = history.pushState.bind(history);
      originalReplaceState = history.replaceState.bind(history);

      let activePosition =
        readScrollPosition(history.state) ??
        createScrollPosition(window.scrollX, window.scrollY);
      activePositionRef.current = activePosition;
      originalReplaceState(
        withScrollPosition(history.state, activePosition),
        ''
      );

      wrappedPushState = function (data, unused, url) {
        if (disposed || !originalPushState) {
          return originalPushState?.(data, unused, url);
        }

        if (saveFrame) {
          window.cancelAnimationFrame(saveFrame);
          saveFrame = 0;
        }
        savePositionNow();
        cancelPendingRestoration();
        unlockAnchoring();

        activePosition = createScrollPosition(0, 0);
        activePositionRef.current = activePosition;
        return originalPushState(
          withScrollPosition(data, activePosition),
          unused,
          url
        );
      };

      wrappedReplaceState = function (data, unused, url) {
        if (disposed || !originalReplaceState) {
          return originalReplaceState?.(data, unused, url);
        }

        activePosition =
          readScrollPosition(data) ??
          readScrollPosition(history.state) ??
          activePositionRef.current ??
          createScrollPosition(window.scrollX, window.scrollY);
        activePositionRef.current = activePosition;
        return originalReplaceState(
          withScrollPosition(data, activePosition),
          unused,
          url
        );
      };

      history.pushState = wrappedPushState;
      history.replaceState = wrappedReplaceState;
      window.addEventListener('scroll', schedulePositionSave, { passive: true });
      window.addEventListener('popstate', handlePopState);
      window.addEventListener('pagehide', savePositionNow);
      window.addEventListener('pointerdown', handleUserIntent, { passive: true });
      window.addEventListener('touchstart', handleUserIntent, { passive: true });
      window.addEventListener('wheel', handleUserIntent, { passive: true });
      window.addEventListener('keydown', handleKeyDown);

      if (
        activePosition.y > 0 &&
        Math.abs(window.scrollY - activePosition.y) > 0.5
      ) {
        pendingRef.current = {
          position: activePosition,
          pathname: window.location.pathname,
        };
        lockAnchoring();
        setPopStateVersion((version) => version + 1);
      }
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(setupFrame);
      if (saveFrame) window.cancelAnimationFrame(saveFrame);
      window.removeEventListener('scroll', schedulePositionSave);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('pagehide', savePositionNow);
      window.removeEventListener('pointerdown', handleUserIntent);
      window.removeEventListener('touchstart', handleUserIntent);
      window.removeEventListener('wheel', handleUserIntent);
      window.removeEventListener('keydown', handleKeyDown);
      if (wrappedPushState && history.pushState === wrappedPushState && originalPushState) {
        history.pushState = originalPushState;
      }
      if (
        wrappedReplaceState &&
        history.replaceState === wrappedReplaceState &&
        originalReplaceState
      ) {
        history.replaceState = originalReplaceState;
      }
      history.scrollRestoration = previousRestoration;
      unlockAnchoring();
      pendingRef.current = null;
      savePositionRef.current = () => {};
      lockAnchoringRef.current = () => {};
      unlockAnchoringRef.current = () => {};
    };
  }, []);

  useEffect(() => {
    const pending = pendingRef.current;
    if (!pending) {
      const frame = window.requestAnimationFrame(() => {
        savePositionRef.current();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (pending.pathname !== pathname) return;

    let timeout = 0;
    let cancelled = false;
    const startedAt = performance.now();
    let lastHeight = -1;
    let layoutStableSince = startedAt;
    let didScrollToTarget = false;

    lockAnchoringRef.current();

    const restoreWhenReady = () => {
      if (
        cancelled ||
        pendingRef.current?.position.entryId !== pending.position.entryId ||
        window.location.pathname !== pending.pathname
      ) {
        return;
      }

      const now = performance.now();
      const height = getDocumentHeight();
      if (height !== lastHeight) {
        lastHeight = height;
        layoutStableSince = now;
      }

      const canReachTarget =
        height - window.innerHeight >= pending.position.y - 0.5;
      if (canReachTarget && !didScrollToTarget) {
        scrollToPosition(pending.position);
        didScrollToTarget = true;
      }

      const visibleImagesReady = Array.from(document.images).every((image) => {
        const bounds = image.getBoundingClientRect();
        return (
          bounds.bottom <= 0 ||
          bounds.top >= window.innerHeight ||
          image.complete
        );
      });
      const fontsReady = document.fonts.status !== 'loading';
      const layoutReady =
        now - startedAt >= LAYOUT_STABLE_MS &&
        now - layoutStableSince >= LAYOUT_STABLE_MS &&
        visibleImagesReady &&
        fontsReady;

      if (canReachTarget && layoutReady) {
        scrollToPosition(pending.position);
        pendingRef.current = null;
        activePositionRef.current = pending.position;
        savePositionRef.current();
        return;
      }

      if (now - startedAt >= MAX_LAYOUT_WAIT_MS) {
        if (!canReachTarget) {
          const minimumHeight = Math.ceil(
            pending.position.y + window.innerHeight
          );
          document.documentElement.style.minHeight = `${minimumHeight}px`;
          document.body.style.minHeight = `${minimumHeight}px`;
        }
        scrollToPosition(pending.position);
        pendingRef.current = null;
        activePositionRef.current = pending.position;
        savePositionRef.current();
        return;
      }

      timeout = window.setTimeout(restoreWhenReady, 50);
    };

    timeout = window.setTimeout(restoreWhenReady, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [pathname, popStateVersion]);

  return null;
}
