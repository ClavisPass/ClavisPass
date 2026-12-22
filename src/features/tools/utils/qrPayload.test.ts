import { describe, expect, it } from "vitest";
import { buildWifiPayload, escapeWifiValue } from "./qrPayload";

describe("qrPayload", () => {
  it("builds a WPA payload", () => {
    expect(
      buildWifiPayload({ ssid: "Home", password: "secret", security: "WPA", hidden: false }),
    ).toBe("WIFI:T:WPA;S:Home;P:secret;;");
  });

  it("omits the password for open networks and marks hidden ones", () => {
    expect(
      buildWifiPayload({ ssid: "Cafe", password: "ignored", security: "nopass", hidden: true }),
    ).toBe("WIFI:T:nopass;S:Cafe;H:true;;");
  });

  it("escapes special characters", () => {
    expect(escapeWifiValue('a;b,c:d\\e"f')).toBe('a\\;b\\,c\\:d\\\\e\\"f');
    expect(
      buildWifiPayload({ ssid: "a;b", password: "p:w", security: "WPA", hidden: false }),
    ).toBe("WIFI:T:WPA;S:a\\;b;P:p\\:w;;");
  });
});
