"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import type { PackageItem } from "@/lib/package";
import {
  getServerSnapshot,
  getSnapshot,
  subscribe,
  updateItems,
} from "@/lib/package-store";

type PackageContextValue = {
  items: PackageItem[];
  count: number;
  isPackageOpen: boolean;
  isAdded: (serviceId: string) => boolean;
  addService: (serviceId: string, configuration?: Record<string, string>) => void;
  removeService: (serviceId: string) => void;
  toggleService: (serviceId: string) => void;
  setServiceConfiguration: (serviceId: string, configuration: Record<string, string>) => void;
  clearPackage: () => void;
  openPackage: () => void;
  closePackage: () => void;
};

const PackageContext = createContext<PackageContextValue | null>(null);

export function PackageProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isPackageOpen, setIsPackageOpen] = useState(false);

  const isAdded = useCallback(
    (serviceId: string) => items.some((item) => item.serviceId === serviceId),
    [items],
  );

  const addService = useCallback(
    (serviceId: string, configuration: Record<string, string> = {}) => {
      updateItems((current) => {
        const existing = current.find((item) => item.serviceId === serviceId);
        if (existing) {
          if (Object.keys(configuration).length === 0) return current;
          return current.map((item) =>
            item.serviceId === serviceId
              ? { ...item, configuration: { ...item.configuration, ...configuration } }
              : item,
          );
        }
        return [...current, { serviceId, configuration, addedAt: Date.now() }];
      });
    },
    [],
  );

  const removeService = useCallback((serviceId: string) => {
    updateItems((current) => current.filter((item) => item.serviceId !== serviceId));
  }, []);

  const toggleService = useCallback((serviceId: string) => {
    updateItems((current) =>
      current.some((item) => item.serviceId === serviceId)
        ? current.filter((item) => item.serviceId !== serviceId)
        : [...current, { serviceId, configuration: {}, addedAt: Date.now() }],
    );
  }, []);

  const setServiceConfiguration = useCallback(
    (serviceId: string, configuration: Record<string, string>) => {
      updateItems((current) => {
        const existing = current.find((item) => item.serviceId === serviceId);
        if (!existing) {
          return [...current, { serviceId, configuration, addedAt: Date.now() }];
        }
        return current.map((item) =>
          item.serviceId === serviceId ? { ...item, configuration } : item,
        );
      });
    },
    [],
  );

  const clearPackage = useCallback(() => updateItems(() => []), []);
  const openPackage = useCallback(() => setIsPackageOpen(true), []);
  const closePackage = useCallback(() => setIsPackageOpen(false), []);

  const value = useMemo<PackageContextValue>(
    () => ({
      items,
      count: items.length,
      isPackageOpen,
      isAdded,
      addService,
      removeService,
      toggleService,
      setServiceConfiguration,
      clearPackage,
      openPackage,
      closePackage,
    }),
    [
      items,
      isPackageOpen,
      isAdded,
      addService,
      removeService,
      toggleService,
      setServiceConfiguration,
      clearPackage,
      openPackage,
      closePackage,
    ],
  );

  return <PackageContext.Provider value={value}>{children}</PackageContext.Provider>;
}

export function usePackage(): PackageContextValue {
  const context = useContext(PackageContext);
  if (!context) {
    throw new Error("usePackage must be used inside a PackageProvider");
  }
  return context;
}
