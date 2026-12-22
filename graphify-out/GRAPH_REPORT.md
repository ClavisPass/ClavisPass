# Graph Report - ClavisPass  (2026-12-22)

## Corpus Check
- 629 files · ~382,132 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4216 nodes · 12043 edges · 221 communities (170 shown, 51 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 182 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3bdd8d60`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ContentProtectionProvider.tsx
- dependencies
- ModulesEnum
- vaultRecovery.ts
- package.json
- AnalysisScreen.tsx
- ToolsStack.tsx
- bitwarden.ts
- HomeScreen.tsx
- SettingsScreen.tsx
- isTauri.ts
- content/index.ts
- shared/types.ts
- popup/App.tsx
- totp.ts
- background/index.ts
- shared/bridge.ts
- mapKdbxToClavisPass.ts
- modulePolicy.ts
- detectTauriEnvironment
- VaultProvider.tsx
- expo
- ClavisPassHubClient.ts
- UpdateManager.tsx
- write.rs
- scripts
- VaultV2.ts
- manifest.json
- vitest
- forms.ts
- lib.rs
- ClavisPass Native Messaging Bridge
- CustomTitlebar.tsx
- native_host_registration.rs
- commands.rs
- LoginScreen.tsx
- DeviceStorageClient.ts
- AnimatedLoginVisual.tsx
- state.ts
- DraggableModulesList.shared.tsx
- AttachmentModule.tsx
- ClavisPass Passkey Management Roadmap
- host.rs
- vault.rs
- store.ts
- release.js
- AddValueModal.tsx
- useClipboardCopy.ts
- CardItem.tsx
- ClavisPass Website Marketing Brief
- protocol.rs
- pairing.rs
- mergeVaultData.ts
- Idee: Identity als persönlicher Hauptscreen
- Sync.tsx
- useSetting
- vite.config.ts
- devDependencies
- prepare-msix.js
- logger.ts
- Login.tsx
- Header
- ClavisPass
- verifyVaultV1Provider.ts
- ListItem.tsx
- compilerOptions
- AttachmentPreviewScreen.native.tsx
- webauthn.rs
- AppChip
- reactNativePaper.tsx
- MainApplication.kt
- Vault V2 Key Envelope Roadmap
- model/types.ts
- Datenschutzerklärung
- autofill-preferences.ts
- Modal
- Privacy Policy
- ThemeProvider.tsx
- Nutzungsbedingungen
- SettingInfoButton.tsx
- prepare-native-host-sidecar.js
- useTheme
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- LeftSideBar.tsx
- App.tsx
- DevicesScreen.tsx
- ValuesType.ts
- Terms Of Use
- UI Context
- IdentityDetailScreen.tsx
- check-tauri-version-sync.js
- prepare-sodium-16kb.js
- ClavisPass Product Strategy Roadmap
- PasswordGeneratorPanel.tsx
- bundle
- Website presets
- Identity Management Concept
- GoogleDriveClient.ts
- I18nBridge.tsx
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- MenuItem
- plugins
- EditHistoryModal.tsx
- ValueIconsEnum
- screen_lock.rs
- CloseBehaviorState
- errorBus.ts
- DocumentTypeEnum
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- GoogleDriveLoginButton.tsx
- tsconfig.json
- Store Release Roadmap
- ObjcId
- CloudStorageClient.ts
- container/AnimatedOpacityContainer.tsx
- domain.ts
- serve-webauthn-test-page.js
- triggerGlobalError
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- NoteModule.tsx
- GlobalClipboardSnackbar.tsx
- BridgeStatusBadge.tsx
- NoteFullscreenEditor.web.tsx
- linux
- asyncStorage.ts
- CreditCardModule.tsx
- tokens.ts
- env.d.ts
- DROPBOX_CLIENT_ID
- GOOGLE_CLIENT_ID
- GOOGLE_CLIENT_ID_ANDROID
- GOOGLE_CLIENT_ID_DESKTOP
- GOOGLE_CLIENT_ID_IOS
- GOOGLE_CLIENT_SECRET_DESKTOP
- ClavisPass
- withIosGoogleOAuthScheme.js
- browser-extension/package.json
- ref_fs
- BrowserBridgeWriteSync.tsx
- Firefox Store Release Notes
- bridge_commands.rs
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- NavigationContainer.tsx
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- complete_request
- EditScreen.tsx
- CLAUDE.md
- .claude/CLAUDE.md
- WifiModule.tsx
- MobileFastAccessOverlay.tsx
- ClavisPass Agent Context
- expo-constants
- getModule.tsx
- WindowDragRegion.test.tsx
- dependencies
- AuthProvider
- Crypto Context
- CloudProvider.tsx
- UI Patterns Context
- RemoteFileContent.ts
- ref_react
- Security And Vault Context
- AmbientBackground.tsx
- OnlineProvider.tsx
- ClavisPass Project Context
- tab-context.ts
- Desktop And Tauri Context
- Tech Stack
- useClipboardCopy
- pkce.web.ts
- BrandHeader.tsx
- InlineNotice.tsx
- AuthReplyBlock
- Cryptography & Encryption Model
- WebSpecific.tsx
- SearchShortcut.tsx
- DropdownLayer.web.tsx
- serialize
- expoVectorIcons.tsx
- Vault Architecture & Trust Boundaries

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 307 edges
2. `react-native` - 203 edges
3. `react-native-paper` - 140 edges
4. `ModulesEnum` - 118 edges
5. `react-i18next` - 117 edges
6. `detectTauriEnvironment()` - 80 edges
7. `AnimatedPressable` - 80 edges
8. `Modal()` - 63 edges
9. `SettingsScreen()` - 59 edges
10. `useVault()` - 57 edges

## Surprising Connections (you probably didn't know these)
- `Tokens` --references--> `CloudProvider()`  [INFERRED]
  docs/context/sync-storage.md → src/app/providers/CloudProvider.tsx
- `Current Visual Direction` --references--> `ThemeProvider()`  [INFERRED]
  docs/context/ui-patterns.md → src/app/providers/ThemeProvider.tsx
- `High-Risk Rules` --references--> `VaultProvider()`  [INFERRED]
  AGENTS.md → src/app/providers/VaultProvider.tsx
- `Vault Session Boundary` --references--> `VaultProvider()`  [INFERRED]
  docs/context/security.md → src/app/providers/VaultProvider.tsx
- `Applying a preset` --references--> `buildFaviconUrl()`  [INFERRED]
  docs/website-presets.md → src/features/vault/utils/digitalCardTheme.ts

## Import Cycles
- None detected.

## Communities (221 total, 51 thin omitted)

### Community 0 - "ContentProtectionProvider.tsx"
Cohesion: 0.32
Nodes (6): expo-screen-capture, applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider()

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesEnum"
Cohesion: 0.03
Nodes (104): zod, payload, FastAccessType, FastAccessTypeSchema, AddressModuleType, AddressModuleTypeSchema, regex, AttachmentFileSchema (+96 more)

### Community 3 - "vaultRecovery.ts"
Cohesion: 0.14
Nodes (26): actionStyle, Props, VaultRecoveryDialog(), VaultDataTypeSchema, entropyToStrength(), getEmptyData(), DecryptVaultContentResult, getCryptoProvider() (+18 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (71): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+63 more)

### Community 5 - "AnalysisScreen.tsx"
Cohesion: 0.05
Nodes (74): expo-crypto, useAuthMaster(), FiltersNarrow, AnalysisFlags, AnalysisRef, CachedAnalysisItem, CacheResult, PasswordStrengthLevel (+66 more)

### Community 6 - "ToolsStack.tsx"
Cohesion: 0.08
Nodes (40): RFC-6238, crypto-js, ToolsStackParamList, Stack, ChipRowProps, InputProps, OutputProps, ToolChipRow() (+32 more)

### Community 7 - "bitwarden.ts"
Cohesion: 0.20
Nodes (24): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+16 more)

### Community 8 - "HomeScreen.tsx"
Cohesion: 0.10
Nodes (23): react-native-reanimated, Props, styles, TotpItem(), Totp(), extractUrlFromEntry(), comparePinnedFirst(), isPinnedEntry() (+15 more)

### Community 9 - "SettingsScreen.tsx"
Cohesion: 0.07
Nodes (44): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, Standard Checklist, expo-linking, @gorhom/bottom-sheet, simple-icons (+36 more)

### Community 10 - "isTauri.ts"
Cohesion: 0.15
Nodes (19): Props, styles, DevModeContext, DevModeContextType, DevModeProvider(), Props, getClipboardText(), setClipboardText() (+11 more)

### Community 11 - "content/index.ts"
Cohesion: 0.08
Nodes (53): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+45 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (46): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, FillStateCardProps, GetFillDataForEntryPayload, GetPasskeyMetadataForEntryPayload, ExtensionMessage (+38 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.07
Nodes (40): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+32 more)

### Community 14 - "totp.ts"
Cohesion: 0.40
Nodes (4): otpauth, codeFromUri(), parseOtpauth(), TotpAlgo

### Community 15 - "background/index.ts"
Cohesion: 0.09
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.07
Nodes (48): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizePasskeyMetadata(), normalizePasskeyRequestCandidates() (+40 more)

### Community 17 - "mapKdbxToClavisPass.ts"
Cohesion: 0.15
Nodes (22): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+14 more)

### Community 18 - "modulePolicy.ts"
Cohesion: 0.17
Nodes (14): VaultProvider(), buildEntryMeta(), EntryMeta, firstModule(), firstValue(), getSecretFor(), isManagedModule(), MANAGED_MODULE_VALUES (+6 more)

### Community 19 - "detectTauriEnvironment"
Cohesion: 0.12
Nodes (34): getCurrentWindowSafe(), @tauri-apps/api, invokeTauriSystemAuth(), invokeTauriSystemAuthAvailable(), FastAccessSessionBridge(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT (+26 more)

### Community 20 - "VaultProvider.tsx"
Cohesion: 0.14
Nodes (16): VaultContext, VaultData, folder, VaultDataType, VaultEntryTombstone, VaultEntryTombstoneSchema, VaultDeviceSchema, VaultDeviceType (+8 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.10
Nodes (37): calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile(), fetchUserInfo(), getConfiguredHostUrl() (+29 more)

### Community 23 - "UpdateManager.tsx"
Cohesion: 0.14
Nodes (22): expo-updates, react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck() (+14 more)

### Community 24 - "write.rs"
Cohesion: 0.10
Nodes (34): as_io_error(), BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser, BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult (+26 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "VaultV2.ts"
Cohesion: 0.13
Nodes (28): CryptoProvider, decodeRecoveryKey(), generateRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey(), makeV1AadBytes() (+20 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "vitest"
Cohesion: 0.17
Nodes (14): react-test-renderer, vitest, verifyKey, Preview(), native, update, target, v2 (+6 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (34): setupSavePromptListener(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+26 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.05
Nodes (35): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root, Chosen architecture (+27 more)

### Community 32 - "CustomTitlebar.tsx"
Cohesion: 0.11
Nodes (24): @tauri-apps/plugin-cli, showMainWindow(), StartBehavior, CustomTitlebar(), Props, styles, TitlebarHeight(), WindowControls() (+16 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.21
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.10
Nodes (10): AUTH_REPLY_SIGNATURE, authenticate_with_system(), BLOCK_HAS_SIGNATURE, CF_UNICODETEXT_FORMAT, get_main_window_hwnd(), LAPOLICY_DEVICE_OWNER_AUTHENTICATION, reset_window_size(), set_content_protection() (+2 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.19
Nodes (27): useToken(), useOnline(), Auth(), Props, FirstOpened(), Props, Step, ShowQRCodeButton() (+19 more)

### Community 36 - "DeviceStorageClient.ts"
Cohesion: 0.27
Nodes (16): @react-native-async-storage/async-storage, cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey() (+8 more)

### Community 37 - "AnimatedLoginVisual.tsx"
Cohesion: 0.20
Nodes (8): react-native-svg, AnimatedLoginVisual(), Props, styles, AnimatedLogo(), AnimatedRect, styles, Logo()

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "DraggableModulesList.shared.tsx"
Cohesion: 0.11
Nodes (26): Important Boundaries, Reorder Flows, Shared Module UI, Vault Modules Context, Verification, NativeDragHandleScrollLockProvider(), WebDragHandlePropsProvider(), dragDropAnimationConfig (+18 more)

### Community 40 - "AttachmentModule.tsx"
Cohesion: 0.11
Nodes (30): expo-file-system, expo-sharing, @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes() (+22 more)

### Community 41 - "ClavisPass Passkey Management Roadmap"
Cohesion: 0.18
Nodes (10): ClavisPass Passkey Management Roadmap, Core Principles, Phase 0: Architecture Decision, Phase 1: Vault Passkey Module, Phase 3: Import And Export Preparation, Phase 5: Platform Integration, Phase 6: Security, UX, And Verification, Product Scope (+2 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.11
Nodes (39): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+31 more)

### Community 44 - "store.ts"
Cohesion: 0.05
Nodes (48): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, Corner, CornerOption() (+40 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "AddValueModal.tsx"
Cohesion: 0.10
Nodes (26): Editor(), Props, TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT (+18 more)

### Community 47 - "useClipboardCopy.ts"
Cohesion: 0.14
Nodes (10): configureMobileFastAccess(), clipboardClearScheduler, ClipboardContentKind, clipboardOwnership, fingerprintValue(), OwnedClipboardRecord, TrackClipboardCopyOptions, copyWithAutoClear() (+2 more)

### Community 48 - "CardItem.tsx"
Cohesion: 0.24
Nodes (15): CardItem(), Props, styles, URLModule(), buildFaviconUrl(), DigitalCardPalette, getHostnameLabel(), getReadableTextColor() (+7 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.19
Nodes (21): addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy(), getConflictCopyBaseId() (+13 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "Sync.tsx"
Cohesion: 0.16
Nodes (25): DemoBootstrap(), Implementation Phases, useAuth(), BackupExportButton(), Props, Sync(), createVaultDeviceId(), DeviceIdentity (+17 more)

### Community 55 - "useSetting"
Cohesion: 0.16
Nodes (17): Item Surfaces, react-native-gesture-handler, useSetting(), AppearanceSettingsSection(), Props, DarkModeSwitch(), ThemePreviewCard(), GlassAppearanceSettings() (+9 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "logger.ts"
Cohesion: 0.10
Nodes (20): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, Props, ScreenLockLogoutController, initScreenLockLogout(), ListenFn (+12 more)

### Community 60 - "Login.tsx"
Cohesion: 0.17
Nodes (26): useVault(), Login(), Props, Props, styles, VaultRecoverySetupDialog(), isUsingAuthentication(), loadAuthentication() (+18 more)

### Community 61 - "Header"
Cohesion: 0.13
Nodes (31): Standard Screen Structure, @hello-pangea/dnd, react-native-draggable-flatlist, Props, CardDetailsScreen(), CardDetailsScreenProps, DigitalCardScanScreen(), IdentityDetailScreen() (+23 more)

### Community 62 - "ClavisPass"
Cohesion: 0.15
Nodes (12): ClavisPass, Defensive Defaults, FAQ, Features, Homepage, Installation, License, Module Policy System (+4 more)

### Community 63 - "verifyVaultV1Provider.ts"
Cohesion: 0.14
Nodes (10): base64-js, react-native-sodium-jsi, getCryptoProvider(), rnSodiumProvider, td, te, verifyProviderInDev(), td (+2 more)

### Community 64 - "ListItem.tsx"
Cohesion: 0.09
Nodes (36): Props, styles, SubItem(), ellipsize(), failedFaviconUrls, ListItem(), maskPassword(), Props (+28 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "AttachmentPreviewScreen.native.tsx"
Cohesion: 0.19
Nodes (15): expo-image, getAttachmentPreview(), AttachmentPreviewScreen(), AttachmentPreviewScreenProps, getDataUri(), getExtension(), iframeStyle, AttachmentPreviewScreen() (+7 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "AppChip"
Cohesion: 0.09
Nodes (32): clampWidth(), Props, SettingsQuickSelect(), styles, FolderFilter(), Props, styles, CategoryItem() (+24 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.20
Nodes (9): Current V1 Behavior, Envelope Design Notes, Goal, Master Password Change, Migration Strategy, Non-Goals, Testing Plan, V2 Behavior (+1 more)

### Community 72 - "model/types.ts"
Cohesion: 0.07
Nodes (40): expo-camera, @react-navigation/native, @react-navigation/native-stack, AddTriggerStackParamList, HomeStackParamList, LoginStackParamList, LogoutStackParamList, RootStackParamList (+32 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.27
Nodes (12): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore(), updateAutofillPolicyForHost() (+4 more)

### Community 75 - "Modal"
Cohesion: 0.12
Nodes (24): expo-linear-gradient, Props, TokenQRCodeModal(), Import(), AddValueModal(), KeyGeneratorModal(), Props, ModuleFilterModal() (+16 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "ThemeProvider.tsx"
Cohesion: 0.08
Nodes (25): react-native-circular-progress, Props, ThemeContext, ThemeContextType, AnalysisEntry(), Props, AnalysisEntryGradient(), Props (+17 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "SettingInfoButton.tsx"
Cohesion: 0.17
Nodes (15): useContentProtection(), FilterAnalysisModal(), Props, ContentProtectionSettingsToggle(), Props, Props, SettingInfo, SettingInfoButton() (+7 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "useTheme"
Cohesion: 0.09
Nodes (42): useTheme(), Pattern(), BrowserBridgePairingPrompt(), PairingAction, PromptButton(), styles, actOnBrowserExtensionPairing(), BrowserExtensionPairingChangeListener (+34 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.24
Nodes (8): session_store_path(), BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "LeftSideBar.tsx"
Cohesion: 0.24
Nodes (12): @expo/vector-icons, @react-navigation/bottom-tabs, CustomBottomTab(), getActiveRouteName(), getActiveRouteName(), LeftSideTabBar(), sidebarWidth, styles (+4 more)

### Community 87 - "App.tsx"
Cohesion: 0.07
Nodes (36): App(), AppShell(), AppWithNavigation(), MainWindowReadySignal(), withAlpha(), @expo-google-fonts/lexend-exa, expo-notifications, react-native-autocomplete-dropdown (+28 more)

### Community 88 - "DevicesScreen.tsx"
Cohesion: 0.16
Nodes (16): daysBetween(), DEFAULT_DEVICE_UI_POLICY, deriveDeviceUiStatus(), DeviceUiPolicy, DeviceUiStatus, earliestIso(), hasSameDeviceIdentity(), normalizeDeviceIdentityPart() (+8 more)

### Community 89 - "ValuesType.ts"
Cohesion: 0.15
Nodes (14): expo-document-picker, papaparse, VaultContextType, PendingKdbxFile, Props, styles, decrypt(), FolderSchema (+6 more)

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.25
Nodes (7): i18n, Important Files, Menus And Dropdowns, Platform Model, Related UI Context, Titlebar And Chrome, UI Context

### Community 92 - "IdentityDetailScreen.tsx"
Cohesion: 0.11
Nodes (28): Data Model Direction, @react-native-masked-view/masked-view, AppTabsParamList, IdentityEmailLogo(), IdentityEmailLogoProps, styles, buildPasswordUseCounts(), deriveIdentityClusters() (+20 more)

### Community 93 - "check-tauri-version-sync.js"
Cohesion: 0.24
Nodes (11): collectMismatches(), fs, getMajorMinor(), getNpmLockVersion(), mismatches, parseCargoLockVersions(), path, readJson() (+3 more)

### Community 94 - "prepare-sodium-16kb.js"
Cohesion: 0.15
Nodes (12): download(), findEndOfCentralDirectory(), fs, https, main(), os, path, readZipEntries() (+4 more)

### Community 95 - "ClavisPass Product Strategy Roadmap"
Cohesion: 0.11
Nodes (17): 1. Browser Extension Polish, 2. Passkeys, 3. Emergency Access / Trusted Contact, 4. Optional Web App, 5. Separate Secrets Sharing SaaS, Bitwarden Gaps To Treat As Strategic, ClavisPass Personal, ClavisPass Product Strategy Roadmap (+9 more)

### Community 96 - "PasswordGeneratorPanel.tsx"
Cohesion: 0.06
Nodes (64): RFC-4648, @react-native-assets/slider, CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64() (+56 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "Website presets"
Cohesion: 0.40
Nodes (4): Applying a preset, Catalog, Verification, Website presets

### Community 99 - "Identity Management Concept"
Cohesion: 0.15
Nodes (12): Confidence And Trust, Core Idea, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle, Later Ideas (+4 more)

### Community 100 - "GoogleDriveClient.ts"
Cohesion: 0.15
Nodes (19): buildMultipartBody(), escapeDriveQueryString(), fetchFile(), findFileIdByName(), GoogleTokenRefreshError, readJsonSafe(), readTextSafe(), refreshAccessToken() (+11 more)

### Community 101 - "I18nBridge.tsx"
Cohesion: 0.36
Nodes (5): I18nBridge(), initI18n(), AppLanguage, DEFAULT_LANG, toAppLanguage()

### Community 102 - "tauri.conf.json"
Cohesion: 0.18
Nodes (10): app, macOSPrivateApi, security, windows, identifier, mainBinaryName, productName, $schema (+2 more)

### Community 103 - "withAndroidApplicationId.js"
Cohesion: 0.20
Nodes (4): fs, path, { withDangerousMod }, { withXcodeProject }

### Community 104 - "build-web-demo.js"
Cohesion: 0.20
Nodes (8): demoDotenvPath, demoEnv, env, fs, path, result, rewriteDemoPublicPaths(), { spawnSync }

### Community 105 - "MenuItem"
Cohesion: 0.13
Nodes (24): FilterItem, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles, HomeFilterMenu(), Props, ExpiryOverviewModal() (+16 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "EditHistoryModal.tsx"
Cohesion: 0.16
Nodes (16): ACTION_ICON, Props, styles, Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry() (+8 more)

### Community 108 - "ValueIconsEnum"
Cohesion: 0.14
Nodes (13): ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 109 - "screen_lock.rs"
Cohesion: 0.13
Nodes (6): CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 110 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 111 - "errorBus.ts"
Cohesion: 0.42
Nodes (6): Listener, listeners, subscribeGlobalError(), unsubscribeGlobalError(), GlobalErrorPayload, GlobalErrorSnackbar()

### Community 112 - "DocumentTypeEnum"
Cohesion: 0.33
Nodes (6): DocumentTypeEnum, BITWARDEN, CHROME, FIREFOX, KDBX, PCLOUD

### Community 113 - "reactNative.ts"
Cohesion: 0.12
Nodes (12): Animated, AnimatedValue, Dimensions, InteractionManager, Platform, Pressable, ScrollView, StyleSheet (+4 more)

### Community 114 - "reactNativeReanimated.tsx"
Cohesion: 0.25
Nodes (4): Animated, AnimatedView, Easing, FadeInDown

### Community 116 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, @types/chrome, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react

### Community 117 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, include

### Community 118 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.15
Nodes (24): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, randState(), SCOPES, ANDROID_AUTH_PROMPT_OPTIONS (+16 more)

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "ObjcId"
Cohesion: 0.22
Nodes (15): authenticate_with_system_impl(), _Block_copy(), _Block_release(), check_system_auth_available(), cstring(), new_la_context(), _NSConcreteStackBlock, objc_class() (+7 more)

### Community 122 - "CloudStorageClient.ts"
Cohesion: 0.27
Nodes (9): assertUnchangedVault(), pendingVaultOperation, FetchFileParams, TokenRefreshParams, TokenRefreshResult, Provider, UploadFileParams, VaultFetchResult (+1 more)

### Community 123 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 124 - "domain.ts"
Cohesion: 0.24
Nodes (10): buildEntrySuggestions(), normalizeHost(), normalizeLookupHost(), normalizeRpHost(), safeUrl(), scoreUrlMatch(), searchEntries(), validateWebAuthnRpId() (+2 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "triggerGlobalError"
Cohesion: 0.18
Nodes (15): Props, UserInfoProps, fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), fetchUserInfo(), ensureDesktop() (+7 more)

### Community 127 - "macOS"
Cohesion: 0.33
Nodes (6): macOS, entitlements, exceptionDomain, frameworks, providerShortName, signingIdentity

### Community 128 - "windows"
Cohesion: 0.33
Nodes (6): windows, installerHooks, certificateThumbprint, digestAlgorithm, nsis, timestampUrl

### Community 129 - "gorhomBottomSheet.tsx"
Cohesion: 0.33
Nodes (3): BottomSheetBackdrop, BottomSheetModal, BottomSheetView

### Community 131 - "WifiTypeEnum"
Cohesion: 0.40
Nodes (4): WifiTypeEnum, BLANK, WEP, WPA

### Community 132 - "build"
Cohesion: 0.40
Nodes (5): build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist

### Community 134 - "vite-env.d.ts"
Cohesion: 0.50
Nodes (3): *.jpg, *.png, *.svg

### Community 137 - "NoteModule.tsx"
Cohesion: 0.09
Nodes (28): Interaction Polish, JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview() (+20 more)

### Community 138 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.38
Nodes (7): Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 141 - "NoteFullscreenEditor.web.tsx"
Cohesion: 0.33
Nodes (5): @monaco-editor/react, MONACO_LANGUAGE_BY_NOTE_LANGUAGE, NoteFullscreenEditor(), Props, styles

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "CreditCardModule.tsx"
Cohesion: 0.26
Nodes (13): CreditCardModule(), CreditCardState, detectCardBrand(), digitsOnly(), formatCardNumber(), maskCardNumber(), passesLuhn(), Props (+5 more)

### Community 171 - "withIosGoogleOAuthScheme.js"
Cohesion: 0.43
Nodes (5): ensureUrlScheme(), normalizeClientId(), {
  ensureUrlScheme,
  toReverseClientIdScheme,
}, toReverseClientIdScheme(), { withInfoPlist }

### Community 172 - "browser-extension/package.json"
Cohesion: 0.17
Nodes (11): react, react-dom, tldts, @types/react, @types/react-dom, typescript, name, private (+3 more)

### Community 174 - "BrowserBridgeWriteSync.tsx"
Cohesion: 0.22
Nodes (17): applyUpdateToEntry(), BrowserBridgeWriteSync(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText() (+9 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "NavigationContainer.tsx"
Cohesion: 0.21
Nodes (13): ProtectedRoute(), getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, LoginStack(), TabNavigator(), Handler, handlers (+5 more)

### Community 180 - "Bitwarden Import Roadmap"
Cohesion: 0.33
Nodes (5): Bitwarden Import Roadmap, Compatibility Notes, Direction, Implementation Order, Useful References

### Community 181 - "Agent Workflow Context"
Cohesion: 0.33
Nodes (5): Agent Workflow Context, Default Flow, Graphify Commands, Shared Artifacts, Token Budget Rules

### Community 182 - "Build, Release, And Update Context"
Cohesion: 0.33
Nodes (5): Build, Release, And Update Context, Common Scripts, Core Files, Release Notes, Update Handling

### Community 183 - "Identity Context"
Cohesion: 0.33
Nodes (5): Core Files, Current Product Direction, Identity Context, UI Rules, Verification

### Community 184 - "complete_request"
Cohesion: 0.33
Nodes (8): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), write_request_store_path(), write_result_store_path(), complete_request()

### Community 185 - "EditScreen.tsx"
Cohesion: 0.11
Nodes (29): extractFastAccessObject(), ClearCompletedTasksModal(), Props, ClearModulesModal(), Props, DeleteModal(), Props, DeleteModuleModal() (+21 more)

### Community 189 - "WifiModule.tsx"
Cohesion: 0.21
Nodes (12): CustomFieldInputType, EditCustomFieldModal(), Props, Props, WifiQRCodeModal(), WifiModule(), AdaptiveDropdown(), Props (+4 more)

### Community 190 - "MobileFastAccessOverlay.tsx"
Cohesion: 0.33
Nodes (9): MobileFastAccessOverlay(), FastAccessPayload, hideFastAccess(), emit(), hideMobileFastAccess(), Listener, listeners, showMobileFastAccess() (+1 more)

### Community 191 - "ClavisPass Agent Context"
Cohesion: 0.22
Nodes (8): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, High-Risk Rules, ToolsStack()

### Community 192 - "expo-constants"
Cohesion: 0.31
Nodes (7): expo-constants, getMobileRedirectUri(), getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "getModule.tsx"
Cohesion: 0.08
Nodes (39): react-qr-code, ExpiryPickerModal(), ModuleContainer(), AddressModule(), CompanyModule(), CustomFieldModule(), DigitalCardModule(), DigitalCardModuleProps (+31 more)

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "AuthProvider"
Cohesion: 0.25
Nodes (8): Master Password Lifetime, Core Mental Model, Session Boundary, Authentication & Master Secret Handling, Design Goals, Implementation, Session Lifecycle, AuthProvider()

### Community 197 - "Crypto Context"
Cohesion: 0.33
Nodes (5): Core Files, Critical Rules, Crypto Context, Current Vault Format, Verification

### Community 198 - "CloudProvider.tsx"
Cohesion: 0.24
Nodes (16): CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue, logout() (+8 more)

### Community 199 - "UI Patterns Context"
Cohesion: 0.25
Nodes (7): Chips, Compact Search Behavior, Content Panels, Current Visual Direction, Headers, UI Patterns Context, Verification

### Community 201 - "ref_react"
Cohesion: 0.10
Nodes (32): react-i18next, react-native, react-native-paper, Props, Props, FILTERABLE_MODULES, Props, ModuleContainerProps (+24 more)

### Community 202 - "Security And Vault Context"
Cohesion: 0.33
Nodes (5): Core Files, Module Policy, Security And Vault Context, UI-Safe Metadata, Vault Session Boundary

### Community 203 - "AmbientBackground.tsx"
Cohesion: 0.33
Nodes (8): AmbientBackground(), AmbientWash(), Props, styles, withAlpha(), DEFAULT_GLASS_APPEARANCE, glassLayerOpacity(), normalizeGlassAppearance()

### Community 204 - "OnlineProvider.tsx"
Cohesion: 0.33
Nodes (5): expo-network, OnlineContext, OnlineContextType, Props, UseOnlineResult

### Community 205 - "ClavisPass Project Context"
Cohesion: 0.40
Nodes (4): ClavisPass Project Context, Context Files, First Runtime Files, High-Risk Areas

### Community 206 - "tab-context.ts"
Cohesion: 0.60
Nodes (5): getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost(), ActiveDomainContext

### Community 207 - "Desktop And Tauri Context"
Cohesion: 0.29
Nodes (6): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Fast Access, Runtime Model, Tauri Responsibilities

### Community 208 - "Tech Stack"
Cohesion: 0.40
Nodes (5): Backend / Plattform, CI / CD & Deployment, Frontend, Security, Tech Stack

### Community 209 - "useClipboardCopy"
Cohesion: 0.50
Nodes (4): Props, QuickSelect(), styles, useClipboardCopy()

### Community 210 - "pkce.web.ts"
Cohesion: 0.80
Nodes (4): base64Url(), createPkcePair(), randomBytes(), toCodeChallenge()

### Community 213 - "AuthReplyBlock"
Cohesion: 0.29
Nodes (5): auth_reply(), AUTH_REPLY_DESCRIPTOR, AuthReplyBlock, AuthState, BlockDescriptor

### Community 214 - "Cryptography & Encryption Model"
Cohesion: 0.50
Nodes (4): Cryptography & Encryption Model, Key Derivation, Platform Consistency, Vault Encryption

### Community 220 - "Vault Architecture & Trust Boundaries"
Cohesion: 0.67
Nodes (3): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Vault Architecture & Trust Boundaries

## Knowledge Gaps
- **133 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+128 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1762 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **51 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `ModulesEnum`, `vaultRecovery.ts`, `package.json`, `ToolsStack.tsx`, `bitwarden.ts`, `HomeScreen.tsx`, `modulePolicy.ts`, `VaultProvider.tsx`, `ClavisPassHubClient.ts`, `DeviceStorageClient.ts`, `DraggableModulesList.shared.tsx`, `withIosGoogleOAuthScheme.js`, `store.ts`, `AddValueModal.tsx`, `vite.config.ts`, `expo-constants`, `WindowDragRegion.test.tsx`, `ref_react`, `AmbientBackground.tsx`, `DevicesScreen.tsx`, `ValuesType.ts`, `PasswordGeneratorPanel.tsx`, `GoogleDriveClient.ts`, `GoogleDriveLoginButton.tsx`, `domain.ts`, `triggerGlobalError`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _133 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `ContentProtectionProvider.tsx`, `vaultRecovery.ts`, `package.json`, `AnalysisScreen.tsx`, `ToolsStack.tsx`, `HomeScreen.tsx`, `SettingsScreen.tsx`, `isTauri.ts`, `NoteModule.tsx`, `GlobalClipboardSnackbar.tsx`, `NoteFullscreenEditor.web.tsx`, `CreditCardModule.tsx`, `detectTauriEnvironment`, `UpdateManager.tsx`, `CustomTitlebar.tsx`, `LoginScreen.tsx`, `AnimatedLoginVisual.tsx`, `DraggableModulesList.shared.tsx`, `AttachmentModule.tsx`, `store.ts`, `AddValueModal.tsx`, `CardItem.tsx`, `Sync.tsx`, `useSetting`, `EditScreen.tsx`, `logger.ts`, `Login.tsx`, `Header`, `MobileFastAccessOverlay.tsx`, `WifiModule.tsx`, `ListItem.tsx`, `getModule.tsx`, `AttachmentPreviewScreen.native.tsx`, `WindowDragRegion.test.tsx`, `AppChip`, `CloudProvider.tsx`, `model/types.ts`, `Modal`, `OnlineProvider.tsx`, `ThemeProvider.tsx`, `AmbientBackground.tsx`, `SettingInfoButton.tsx`, `useTheme`, `useClipboardCopy`, `LeftSideBar.tsx`, `App.tsx`, `WebSpecific.tsx`, `ValuesType.ts`, `DevicesScreen.tsx`, `SearchShortcut.tsx`, `IdentityDetailScreen.tsx`, `PasswordGeneratorPanel.tsx`, `MenuItem`, `EditHistoryModal.tsx`, `errorBus.ts`, `GoogleDriveLoginButton.tsx`, `container/AnimatedOpacityContainer.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `ModulesEnum` be split into smaller, more focused modules?**
  _Cohesion score 0.02939166097060834 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `vaultRecovery.ts`, `AnalysisScreen.tsx`, `ToolsStack.tsx`, `HomeScreen.tsx`, `SettingsScreen.tsx`, `isTauri.ts`, `NoteModule.tsx`, `GlobalClipboardSnackbar.tsx`, `NoteFullscreenEditor.web.tsx`, `CreditCardModule.tsx`, `detectTauriEnvironment`, `UpdateManager.tsx`, `vitest`, `CustomTitlebar.tsx`, `LoginScreen.tsx`, `AnimatedLoginVisual.tsx`, `AttachmentModule.tsx`, `store.ts`, `CardItem.tsx`, `NavigationContainer.tsx`, `Sync.tsx`, `useSetting`, `EditScreen.tsx`, `logger.ts`, `Login.tsx`, `Header`, `MobileFastAccessOverlay.tsx`, `WifiModule.tsx`, `ListItem.tsx`, `getModule.tsx`, `AttachmentPreviewScreen.native.tsx`, `AppChip`, `model/types.ts`, `ref_react`, `Modal`, `AmbientBackground.tsx`, `ThemeProvider.tsx`, `SettingInfoButton.tsx`, `useClipboardCopy`, `LeftSideBar.tsx`, `App.tsx`, `DevicesScreen.tsx`, `ValuesType.ts`, `IdentityDetailScreen.tsx`, `PasswordGeneratorPanel.tsx`, `MenuItem`, `EditHistoryModal.tsx`, `errorBus.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `vaultRecovery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14264264264264265 - nodes in this community are weakly interconnected._