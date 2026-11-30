import { PACKAGE_STORAGE_KEY, type PackageItem } from "./package";

/**
 * Small external store so package selections can be read from localStorage
 * during hydration without setting React state inside an effect.
 */
const EMPTY: PackageItem[] = [];
const listeners = new Set<() => void>();

let items: PackageItem[] = EMPTY;
let initialized = false;

function normalize(value: unknown): PackageItem | null {
  if (typeof value !== "object" || value === null) return null;
  const candidate = value as Partial<PackageItem>;
  if (typeof candidate.serviceId !== "string" || candidate.serviceId.length === 0) {
    return null;
  }

  const configuration: Record<string, string> = {};
  if (candidate.configuration && typeof candidate.configuration === "object") {
    for (const [key, entry] of Object.entries(candidate.configuration)) {
      if (typeof entry === "string") configuration[key] = entry;
    }
  }

  return {
    serviceId: candidate.serviceId,
    configuration,
    addedAt: typeof candidate.addedAt === "number" ? candidate.addedAt : Date.now(),
  };
}

function ensureInitialized() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  try {
    const stored = window.localStorage.getItem(PACKAGE_STORAGE_KEY);
    if (stored) {
      const parsed: unknown = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        items = parsed.map(normalize).filter((item): item is PackageItem => item !== null);
      }
    }
  } catch {
    // Storage may be unavailable; the package still works for this session.
  }
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): PackageItem[] {
  if (typeof window === "undefined") return EMPTY;
  ensureInitialized();
  return items;
}

export function getServerSnapshot(): PackageItem[] {
  return EMPTY;
}

export function updateItems(
  updater: (current: PackageItem[]) => PackageItem[],
) {
  if (typeof window === "undefined") return;
  ensureInitialized();
  items = updater(items);

  try {
    window.localStorage.setItem(PACKAGE_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore write failures; selections remain available in memory.
  }

  listeners.forEach((listener) => listener());
}
