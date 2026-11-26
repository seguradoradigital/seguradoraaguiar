import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import {
  defaultSiteContent,
  loadSiteContent,
  resetSiteContent,
  saveSiteContent,
  type SiteContent,
} from './site-content';

interface SiteContentContextValue {
  content: SiteContent;
  isLoaded: boolean;
  isSaving: boolean;
  updateContent: (updater: SiteContent | ((prev: SiteContent) => SiteContent)) => void;
  resetContent: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;
    loadSiteContent().then((loaded) => {
      if (!active) return;
      setContent(loaded);
      setIsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (content.brand.siteTitle) {
      document.title = content.brand.siteTitle;
    }
  }, [content.brand.siteTitle]);

  const updateContent = useCallback(
    (updater: SiteContent | ((prev: SiteContent) => SiteContent)) => {
      setContent((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        setIsSaving(true);
        void saveSiteContent(next).finally(() => {
          setIsSaving(false);
        });
        return next;
      });
    },
    [],
  );

  const resetContent = useCallback(async () => {
    setIsSaving(true);
    try {
      const fresh = await resetSiteContent();
      setContent(fresh);
    } finally {
      setIsSaving(false);
    }
  }, []);

  return (
    <SiteContentContext.Provider value={{ content, isLoaded, isSaving, updateContent, resetContent }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent deve ser usado dentro de SiteContentProvider');
  }
  return ctx;
}
