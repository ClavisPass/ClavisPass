export type WifiSecurity = "WPA" | "WEP" | "nopass";

export const WIFI_SECURITIES: WifiSecurity[] = ["WPA", "WEP", "nopass"];

export type WifiQrOptions = {
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
};

/** Escapes the characters that have a meaning in the WIFI: QR format. */
export function escapeWifiValue(value: string) {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

/** Builds the standard `WIFI:` payload understood by the Android and iOS camera apps. */
export function buildWifiPayload(options: WifiQrOptions) {
  const parts = [
    `T:${options.security}`,
    `S:${escapeWifiValue(options.ssid)}`,
  ];
  if (options.security !== "nopass") {
    parts.push(`P:${escapeWifiValue(options.password)}`);
  }
  if (options.hidden) parts.push("H:true");
  return `WIFI:${parts.join(";")};;`;
}
