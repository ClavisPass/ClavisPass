import ModulesEnum from "../../vault/model/ModulesEnum";
import WifiModuleType from "../../vault/model/modules/WifiModuleType";

/** Keeps only entries that have at least one non-empty password / wifi secret. */
export function filterValuesWithNonEmptySecrets(values: any[]) {
  const out: any[] = [];

  for (const v of values ?? []) {
    if (!v?.modules || !Array.isArray(v.modules)) continue;

    const keptModules = v.modules.filter((m: any) => {
      const isPwd = m?.module === ModulesEnum.PASSWORD;
      const isWifi = m?.module === ModulesEnum.WIFI;
      if (!isPwd && !isWifi) return false;

      const secret = isPwd
        ? String((m as any)?.value ?? "")
        : String((m as WifiModuleType)?.value ?? "");

      return secret.trim().length > 0;
    });

    if (keptModules.length === 0) continue;
    out.push({ ...v, modules: keptModules });
  }

  return out;
}
