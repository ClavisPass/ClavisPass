import { startTransition, useCallback, useEffect, useState } from "react";
import { InteractionManager } from "react-native";

import { useAuthMaster } from "../../../app/providers/AuthProvider";
import { useVault } from "../../../app/providers/VaultProvider";
import type CacheResult from "../model/CacheResult";
import {
  buildAnalysisCache,
  deriveAnalysisPepperFromMaster,
} from "../utils/analysisEngine";
import { filterValuesWithNonEmptySecrets } from "../utils/filterSecretValues";

// The leak check sends k-anonymous hash prefixes to haveibeenpwned.com. It only
// runs after an explicit request and stays enabled until the vault is locked.
let leakCheckEnabledForSession = false;

/**
 * Local password analysis for dashboards. No network requests are made until
 * `runLeakCheck` is called.
 */
export function useVaultAnalysis() {
  const vault = useVault();
  const { getMaster } = useAuthMaster();
  const [result, setResult] = useState<CacheResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [leakCheckEnabled, setLeakCheckEnabled] = useState(
    leakCheckEnabledForSession,
  );

  // Bumped on every request so a retry re-runs the check even when it is already enabled.
  const [leakCheckRun, setLeakCheckRun] = useState(0);

  const runLeakCheck = useCallback(() => {
    leakCheckEnabledForSession = true;
    setLeakCheckEnabled(true);
    setLeakCheckRun((n) => n + 1);
  }, []);

  useEffect(() => {
    const master = getMaster();
    if (!master || !vault.isUnlocked) {
      leakCheckEnabledForSession = false;
      setLeakCheckEnabled(false);
      setLoading(false);
      setResult(null);
      return;
    }

    let cancelled = false;
    setLoading(true);

    InteractionManager.runAfterInteractions(() => {
      if (cancelled) return;

      (async () => {
        try {
          const full = vault.exportFullData();
          const values = filterValuesWithNonEmptySecrets(full?.values ?? []);
          const pepper = await deriveAnalysisPepperFromMaster(master);
          const next = await buildAnalysisCache(values, pepper, {
            includePwned: leakCheckEnabled,
          });
          startTransition(() => {
            if (cancelled) return;
            setResult(next);
            setLoading(false);
          });
        } catch {
          if (cancelled) return;
          setResult(null);
          setLoading(false);
        }
      })();
    });

    return () => {
      cancelled = true;
    };
  }, [vault.dirty, vault.isUnlocked, getMaster, leakCheckEnabled, leakCheckRun]);

  return { result, loading, leakCheckEnabled, runLeakCheck };
}
