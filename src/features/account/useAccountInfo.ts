import { useEffect, useMemo, useState } from "react";

import { useToken } from "../../app/providers/CloudProvider";
import { useOnline } from "../../app/providers/OnlineProvider";
import { fetchUserInfo } from "../../infrastructure/cloud/clients/CloudStorageClient";
import { logger } from "../../infrastructure/logging/logger";
import UserInfoType from "../sync/model/UserInfoType";

/**
 * In-memory only on purpose: name and avatar URL are not written to storage.
 * The cache is dropped as soon as the session or provider changes.
 */
let cache: { key: string; info: NonNullable<UserInfoType> } | null = null;

/** First letter of the account name, upper case. Empty when there is no name. */
export function getAccountInitial(username?: string | null) {
  const trimmed = username?.trim();
  if (!trimmed) return "";
  return Array.from(trimmed)[0].toUpperCase();
}

/** Cloud account (name and avatar) of the connected sync provider, if there is one. */
export function useAccountInfo() {
  const { provider, accessToken, refreshToken, ensureFreshAccessToken } =
    useToken();
  const { isOnline } = useOnline();

  const hasCloudSession = useMemo(
    () => provider !== "device" && provider !== "localFile" && !!refreshToken,
    [provider, refreshToken],
  );
  const cacheKey = `${provider}:${hasCloudSession ? "1" : "0"}`;

  const [info, setInfo] = useState<UserInfoType>(
    cache && cache.key === cacheKey ? cache.info : null,
  );

  useEffect(() => {
    if (!hasCloudSession) {
      cache = null;
      setInfo(null);
      return;
    }
    if (cache && cache.key === cacheKey) {
      setInfo(cache.info);
      return;
    }
    if (!isOnline) return;

    let cancelled = false;
    (async () => {
      try {
        const token = accessToken ?? (await ensureFreshAccessToken());
        if (!token || cancelled) return;
        await fetchUserInfo(token, provider, (result) => {
          if (cancelled || !result) return;
          cache = { key: cacheKey, info: result };
          setInfo(result);
        });
      } catch (error) {
        logger.warn("[useAccountInfo] Could not load account info:", error);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasCloudSession, cacheKey, isOnline]);

  return { provider, hasCloudSession, info };
}
