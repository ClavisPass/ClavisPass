import type { NavigatorScreenParams } from "@react-navigation/native";
import FolderType from "../../../features/vault/model/FolderType";
import DigitalCardType from "../../../features/vault/model/DigitalCardType";
import ValuesType from "../../../features/vault/model/ValuesType";
import ModulesType from "../../../features/vault/model/ModulesType";
import type { ReturnTab } from "../returnNavigation";
import AnalysisRef from "../../../features/analysis/model/AnalysisRef";

export type HomeStackParamList = {
  Home: { triggerAdd?: boolean | number } | undefined;
  Edit: {
    value: ValuesType;
    favorite?: boolean;
    folder?: FolderType | null;
    searchstring?: string | null;
    /** Tab to return to when leaving the screen. */
    returnTo?: ReturnTab;
  };
  Reorder: {
    values: ValuesType[];
  };
  ModuleReorder: {
    modules: ModulesType;
    onApply: (modules: ModulesType) => void;
  };
  DigitalCardScan: { setData: (data: string, type: string) => void };
  TotpScan: { setOtpauth: (uri: string) => void };
  NoteEditor: {
    value: string;
    title: string;
    setValue: (value: string) => void;
    initialSelection?: { start: number; end: number };
    variant?: "plain" | "markdown" | "snippet";
    setVariant?: (variant: "plain" | "markdown" | "snippet") => void;
    displayMode?: "compact" | "normal" | "large";
    setDisplayMode?: (mode: "compact" | "normal" | "large") => void;
    language?: "text" | "json" | "yaml" | "env" | "shell";
    setLanguage?: (
      language: "text" | "json" | "yaml" | "env" | "shell",
    ) => void;
    showLineNumbers?: boolean;
    setShowLineNumbers?: (show: boolean) => void;
    wrapLines?: boolean;
    setWrapLines?: (wrap: boolean) => void;
  };
  CardDetails: {
    value: string;
    title: string;
    type: DigitalCardType;
    sourceUrl?: string | null;
    faviconUrl?: string | null;
    accentColor?: string | null;
    returnTo?: ReturnTab;
  };
  AttachmentPreview: {
    previewId: string;
  };
};

export type SecurityStackParamList = {
  Security: undefined;
  Analysis:
    | {
        tab?: "quality" | "risk";
        riskBucket?:
          | "all"
          | "itemsToFix"
          | "compromised"
          | "reused"
          | "weak"
          | "similar";
        qualityBucket?: "all" | "strong" | "medium" | "weak";
      }
    | undefined;
  AnalysisDetail: { ref: AnalysisRef };
  Identities: undefined;
  IdentityDetail: { identityId: string };
};

export type WalletStackParamList = {
  Wallet: undefined;
};

export type ToolsStackParamList = {
  Tools: undefined;
  PasswordGenerator: undefined;
  KeyGenerator: undefined;
  HashCalculator: undefined;
  Converter: undefined;
  TotpTester: undefined;
  QrGenerator: undefined;
  PasswordStrength: undefined;
  LeakCheck: undefined;
  PolicyChecker: undefined;
  TextEncrypt: undefined;
  TotpSecretGenerator: undefined;
  PinGenerator: undefined;
  RandomGenerator: undefined;
  UsernameGenerator: undefined;
  EmailAlias: undefined;
  JwtDecoder: undefined;
  FileHash: undefined;
};

export type SettingsStackParamList = {
  Settings: undefined;
  Scan: undefined;
  Devices: undefined;
  BrowserExtensions: undefined;
};

export type LoginStackParamList = {
  Login: undefined;
  Scan: undefined;
};

export type AppTabsParamList = {
  HomeStack: NavigatorScreenParams<HomeStackParamList>;
  WalletStack: NavigatorScreenParams<WalletStackParamList>;
  SecurityStack: NavigatorScreenParams<SecurityStackParamList>;
  ToolsStack: NavigatorScreenParams<ToolsStackParamList>;
  /** The avatar tab: opens a menu, its stack holds the settings screens. */
  SettingsStack: NavigatorScreenParams<SettingsStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<LoginStackParamList>;
  App: NavigatorScreenParams<AppTabsParamList>;
  Scan: undefined;
};
