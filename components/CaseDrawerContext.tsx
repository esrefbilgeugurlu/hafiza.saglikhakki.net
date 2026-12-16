"use client";

import React, {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type {
  EtikBelge,
  GolgeArsivVerisi,
  Locale,
  NesneKarti,
  Vaka,
} from "@/types/archive";
import type { UiStrings } from "@/lib/archive-data";

export interface DrawerBundle {
  vakalar: Vaka[];
  nesneler: NesneKarti[];
  golgeArsiv: GolgeArsivVerisi;
  etikCizelge: EtikBelge[];
}

const EMPTY_BUNDLE: DrawerBundle = {
  vakalar: [],
  nesneler: [],
  golgeArsiv: {
    ismi_geri_verilenler: [],
    arsivsel_sessizlik: [],
  },
  etikCizelge: [],
};

const bundleCache = new Map<Locale, DrawerBundle>();
const pendingFetch = new Map<Locale, Promise<DrawerBundle | null>>();

interface CaseDrawerContextValue {
  activeCase: Vaka | null;
  openCase: (id: string) => void;
  closeCase: () => void;
  ensureLoaded: () => Promise<DrawerBundle | null>;
  isLoadingData: boolean;
  locale: Locale;
  ui: UiStrings;
  vakalar: Vaka[];
  nesneler: NesneKarti[];
  golgeArsiv: GolgeArsivVerisi;
  etikCizelge: EtikBelge[];
}

const CaseDrawerContext = createContext<CaseDrawerContextValue | null>(null);

function CaseDrawerSync({
  ensureLoaded,
  onResolveId,
}: {
  ensureLoaded: () => Promise<DrawerBundle | null>;
  onResolveId: (id: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const vakaParam = searchParams.get("vaka");

  useEffect(() => {
    if (vakaParam) {
      void ensureLoaded();
      onResolveId(vakaParam);
    } else {
      onResolveId(null);
    }
  }, [vakaParam, ensureLoaded, onResolveId]);

  return null;
}

export function CaseDrawerProvider({
  locale,
  ui,
  children,
}: {
  locale: Locale;
  ui: UiStrings;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [bundle, setBundle] = useState<DrawerBundle | null>(
    () => bundleCache.get(locale) ?? null
  );
  const [isLoadingData, setIsLoadingData] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    const cached = bundleCache.get(locale) ?? null;
    setBundle(cached);
    return () => {
      mountedRef.current = false;
    };
  }, [locale]);

  const ensureLoaded = useCallback(async (): Promise<DrawerBundle | null> => {
    const cached = bundleCache.get(locale);
    if (cached) {
      if (mountedRef.current) {
        setBundle((prev) => prev ?? cached);
      }
      return cached;
    }

    let req = pendingFetch.get(locale);
    if (!req) {
      if (mountedRef.current) setIsLoadingData(true);
      req = fetch(`/data/drawer-${locale}.json`)
        .then((res) => {
          if (!res.ok) throw new Error(`Failed to fetch drawer data: ${res.status}`);
          return res.json() as Promise<DrawerBundle>;
        })
        .then((data) => {
          bundleCache.set(locale, data);
          pendingFetch.delete(locale);
          return data;
        })
        .catch(() => {
          pendingFetch.delete(locale);
          return null;
        });
      pendingFetch.set(locale, req);
    } else if (mountedRef.current) {
      setIsLoadingData(true);
    }

    const data = await req;
    if (mountedRef.current) {
      if (data) setBundle(data);
      setIsLoadingData(false);
    }
    return data;
  }, [locale]);

  const openCase = useCallback(
    (id: string) => {
      if (!id) return;
      void ensureLoaded();
      setActiveId(id);
      const search = typeof window !== "undefined" ? window.location.search : "";
      const params = new URLSearchParams(search);
      params.set("vaka", id);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [ensureLoaded, pathname, router]
  );

  const closeCase = useCallback(() => {
    setActiveId(null);
    const search = typeof window !== "undefined" ? window.location.search : "";
    const params = new URLSearchParams(search);
    if (params.has("vaka")) {
      params.delete("vaka");
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    }
  }, [pathname, router]);

  const activeData = bundle ?? EMPTY_BUNDLE;
  const activeCase = activeId
    ? (activeData.vakalar.find((v) => v.id === activeId) ?? null)
    : null;

  return (
    <CaseDrawerContext.Provider
      value={{
        activeCase,
        openCase,
        closeCase,
        ensureLoaded,
        isLoadingData,
        locale,
        ui,
        vakalar: activeData.vakalar,
        nesneler: activeData.nesneler,
        golgeArsiv: activeData.golgeArsiv,
        etikCizelge: activeData.etikCizelge,
      }}
    >
      <Suspense fallback={null}>
        <CaseDrawerSync ensureLoaded={ensureLoaded} onResolveId={setActiveId} />
      </Suspense>
      {children}
    </CaseDrawerContext.Provider>
  );
}

export function useCaseDrawer() {
  const ctx = useContext(CaseDrawerContext);
  if (!ctx) {
    throw new Error("useCaseDrawer must be used inside CaseDrawerProvider");
  }
  return ctx;
}
