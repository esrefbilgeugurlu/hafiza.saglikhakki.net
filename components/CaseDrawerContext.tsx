"use client";

import React, {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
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

interface CaseDrawerContextValue {
  activeCase: Vaka | null;
  openCase: (id: string) => void;
  closeCase: () => void;
  locale: Locale;
  ui: UiStrings;
  vakalar: Vaka[];
  nesneler: NesneKarti[];
  golgeArsiv: GolgeArsivVerisi;
  etikCizelge: EtikBelge[];
}

const CaseDrawerContext = createContext<CaseDrawerContextValue | null>(null);

function CaseDrawerSync({
  vakalar,
  onResolveId,
}: {
  vakalar: Vaka[];
  onResolveId: (id: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const vakaParam = searchParams.get("vaka");

  useEffect(() => {
    if (vakaParam && vakalar.some((v) => v.id === vakaParam)) {
      onResolveId(vakaParam);
    } else {
      onResolveId(null);
    }
  }, [vakaParam, vakalar, onResolveId]);

  return null;
}

export function CaseDrawerProvider({
  locale,
  ui,
  vakalar,
  nesneler,
  golgeArsiv,
  etikCizelge,
  children,
}: {
  locale: Locale;
  ui: UiStrings;
  vakalar: Vaka[];
  nesneler: NesneKarti[];
  golgeArsiv: GolgeArsivVerisi;
  etikCizelge: EtikBelge[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string | null>(null);

  const openCase = useCallback(
    (id: string) => {
      if (!vakalar.some((v) => v.id === id)) return;
      setActiveId(id);
      const search = typeof window !== "undefined" ? window.location.search : "";
      const params = new URLSearchParams(search);
      params.set("vaka", id);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, vakalar]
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

  const activeCase = activeId
    ? (vakalar.find((v) => v.id === activeId) ?? null)
    : null;

  return (
    <CaseDrawerContext.Provider
      value={{
        activeCase,
        openCase,
        closeCase,
        locale,
        ui,
        vakalar,
        nesneler,
        golgeArsiv,
        etikCizelge,
      }}
    >
      <Suspense fallback={null}>
        <CaseDrawerSync vakalar={vakalar} onResolveId={setActiveId} />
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
