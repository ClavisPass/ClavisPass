# Graph Report - ClavisPass  (2026-12-27)

## Corpus Check
- 641 files · ~386,473 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4267 nodes · 12299 edges · 205 communities (158 shown, 47 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 182 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `26d58761`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- model/types.ts
- dependencies
- getModule.tsx
- vaultRecovery.ts
- package.json
- AnalysisScreen.tsx
- EditScreen.tsx
- ModulesEnum
- IdentitiesScreen.tsx
- ProfileMenu.tsx
- TotpModule.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- react-i18next
- background/index.ts
- shared/bridge.ts
- AttachmentModule.tsx
- AppChip
- detectTauriEnvironment
- CloseBehaviorState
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
- CloudProvider.tsx
- native_host_registration.rs
- commands.rs
- LoginScreen.tsx
- VaultDataType.ts
- GoogleDriveLoginButton.tsx
- state.ts
- DraggableModulesList.shared.tsx
- FolderFilter.tsx
- SettingsProvider.tsx
- host.rs
- vault.rs
- store.ts
- release.js
- getModuleData
- useClipboardCopy.ts
- AnimatedPressable
- ClavisPass Website Marketing Brief
- ref_react
- pairing.rs
- mergeVaultData.ts
- Idee: Identity als persönlicher Hauptscreen
- vaultDevices.ts
- domain.ts
- vite.config.ts
- devDependencies
- prepare-msix.js
- App.tsx
- Login.tsx
- protocol.rs
- ClavisPass
- DocumentTypeEnum
- AppIcon
- compilerOptions
- mapKdbxToClavisPass.ts
- webauthn.rs
- bitwarden.ts
- reactNativePaper.tsx
- MainApplication.kt
- Vault V2 Key Envelope Roadmap
- ListItem.tsx
- Datenschutzerklärung
- autofill-preferences.ts
- ExpiryModule.tsx
- Privacy Policy
- Website presets
- Nutzungsbedingungen
- TemplateEnum
- prepare-native-host-sidecar.js
- BrandHeader.tsx
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- InlineNotice.tsx
- AmbientBackground.tsx
- ClavisPass Passkey Management Roadmap
- verifyVaultV1Provider.ts
- Terms Of Use
- UI Context
- CreditCardModule.tsx
- check-tauri-version-sync.js
- prepare-sodium-16kb.js
- ClavisPass Product Strategy Roadmap
- PasswordGeneratorPanel.tsx
- bundle
- ObjcId
- deriveIdentityClusters.ts
- CloudStorageClient.ts
- hotkeys.ts
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- ModalSurface
- plugins
- editHistory.ts
- ValueIconsEnum
- screen_lock.rs
- expoVectorIcons.tsx
- SettingsScreen.tsx
- HomeScreen.tsx
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- Button.tsx
- tsconfig.json
- Store Release Roadmap
- mobileUpdater.ts
- NavigationContainer.tsx
- AnimatedLogo.tsx
- TabNavigator.tsx
- serve-webauthn-test-page.js
- WifiModule.tsx
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- useTheme
- GlobalClipboardSnackbar.tsx
- BridgeStatusBadge.tsx
- bridge_commands.rs
- linux
- asyncStorage.ts
- MobileFastAccessOverlay.tsx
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
- match_passkeys_for_request
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- analysisEngine.ts
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- hashText.ts
- Sync And Storage Context
- CLAUDE.md
- .claude/CLAUDE.md
- ContentProtectionProvider.tsx
- ClavisPass Browser Extension
- ClavisPass Agent Context
- appScheme.test.ts
- Security And Vault Context
- VaultProvider.tsx
- dependencies
- qrPayload.ts
- pinnedEntries.ts
- CloudStorageClient.test.ts
- UI Patterns Context
- RemoteFileContent.ts
- ModuleContainer
- DropdownLayer.web.tsx
- Desktop And Tauri Context
- AuthReplyBlock

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 321 edges
2. `react-native` - 211 edges
3. `react-native-paper` - 147 edges
4. `react-i18next` - 120 edges
5. `ModulesEnum` - 120 edges
6. `AnimatedPressable` - 84 edges
7. `detectTauriEnvironment()` - 80 edges
8. `Modal()` - 63 edges
9. `useVault()` - 61 edges
10. `SettingsScreen()` - 60 edges

## Surprising Connections (you probably didn't know these)
- `Master Password Lifetime` --references--> `AuthProvider()`  [INFERRED]
  docs/context/security.md → src/app/providers/AuthProvider.tsx
- `Implementation` --references--> `AuthProvider()`  [INFERRED]
  README.md → src/app/providers/AuthProvider.tsx
- `Tokens` --references--> `CloudProvider()`  [INFERRED]
  docs/context/sync-storage.md → src/app/providers/CloudProvider.tsx
- `Current Visual Direction` --references--> `ThemeProvider()`  [INFERRED]
  docs/context/ui-patterns.md → src/app/providers/ThemeProvider.tsx
- `High-Risk Rules` --references--> `VaultProvider()`  [INFERRED]
  AGENTS.md → src/app/providers/VaultProvider.tsx

## Import Cycles
- None detected.

## Communities (205 total, 47 thin omitted)

### Community 0 - "model/types.ts"
Cohesion: 0.06
Nodes (68): Standard Screen Structure, expo-camera, @hello-pangea/dnd, react-native-draggable-flatlist, @react-navigation/native, @react-navigation/native-stack, HomeStackParamList, RootStackParamList (+60 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "getModule.tsx"
Cohesion: 0.05
Nodes (72): zod, PasswordModule(), styles, UsernameModule(), CompanyModuleType, CompanyModuleTypeSchema, regex, CreditCardModuleType (+64 more)

### Community 3 - "vaultRecovery.ts"
Cohesion: 0.19
Nodes (19): VaultDataTypeSchema, DecryptVaultContentResult, getCryptoProvider(), VaultV1Schema, VaultV2, VaultV2Schema, cloneBytes(), cloneSession() (+11 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (74): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+66 more)

### Community 5 - "AnalysisScreen.tsx"
Cohesion: 0.05
Nodes (63): SecurityStackParamList, Stack, useAuthMaster(), FilterAnalysisModal(), Props, useVaultAnalysis(), AnalysisFlags, AnalysisRef (+55 more)

### Community 6 - "EditScreen.tsx"
Cohesion: 0.09
Nodes (25): NavigationWithParent, ParentNavigator, ReturnTab, returnToOriginTab(), ClearCompletedTasksModal(), Props, ClearModulesModal(), Props (+17 more)

### Community 7 - "ModulesEnum"
Cohesion: 0.05
Nodes (48): papaparse, normalizeCredentialId(), normalizeRpId(), reservePasskeyAssertion(), payload, validCounter(), decrypt(), PasskeyModuleType (+40 more)

### Community 8 - "IdentitiesScreen.tsx"
Cohesion: 0.06
Nodes (35): Standard Checklist, Headers, Titlebar And Chrome, IdentityEmailLogo(), IdentityEmailLogoProps, styles, getDefaultIdentityName(), AddModuleModalCompactFav() (+27 more)

### Community 9 - "ProfileMenu.tsx"
Cohesion: 0.21
Nodes (12): @expo/vector-icons, ProfileMenu(), Props, PROVIDER_LABEL, AccountAvatar(), Props, getAccountInitial(), Handler (+4 more)

### Community 10 - "TotpModule.tsx"
Cohesion: 0.29
Nodes (8): otpauth, styles, Totp(), TotpModule(), TotpModuleModuleProps, codeFromUri(), parseOtpauth(), TotpAlgo

### Community 11 - "content/index.ts"
Cohesion: 0.09
Nodes (49): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+41 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (50): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost() (+42 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (44): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+36 more)

### Community 14 - "react-i18next"
Cohesion: 0.14
Nodes (28): RFC-6238, react-i18next, ToolsStackParamList, Stack, ChipRowProps, InputProps, OutputProps, ToolChipRow() (+20 more)

### Community 15 - "background/index.ts"
Cohesion: 0.09
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.07
Nodes (52): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizePasskeyMetadata(), normalizePasskeyRequestCandidates() (+44 more)

### Community 17 - "AttachmentModule.tsx"
Cohesion: 0.10
Nodes (33): expo-file-system, expo-sharing, @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes() (+25 more)

### Community 18 - "AppChip"
Cohesion: 0.10
Nodes (26): FilterItem, FiltersNarrow, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles, WifiQRCodeModal(), NoteFullscreenEditor() (+18 more)

### Community 19 - "detectTauriEnvironment"
Cohesion: 0.11
Nodes (38): getCurrentWindowSafe(), @tauri-apps/api, invokeTauriSystemAuth(), invokeTauriSystemAuthAvailable(), BrowserBridgePairingPrompt(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT (+30 more)

### Community 20 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.09
Nodes (42): calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile(), fetchUserInfo(), getConfiguredHostUrl() (+34 more)

### Community 23 - "UpdateManager.tsx"
Cohesion: 0.22
Nodes (13): expo-updates, react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck() (+5 more)

### Community 24 - "write.rs"
Cohesion: 0.10
Nodes (34): as_io_error(), BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser, BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult (+26 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "VaultV2.ts"
Cohesion: 0.15
Nodes (25): CryptoProvider, decodeRecoveryKey(), generateRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey(), assertPositiveSafeInteger() (+17 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "vitest"
Cohesion: 0.26
Nodes (9): react-test-renderer, vitest, verifyKey, update, devices, setPlatform(), renderBare(), renderWithAppProviders() (+1 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (34): setupSavePromptListener(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+26 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.08
Nodes (22): Chosen architecture, Chromium and Edge registration, ClavisPass Native Messaging Bridge, Example usage, Expected failure cases, Future hardening, Local development, Managing allowed_origins (+14 more)

### Community 32 - "CloudProvider.tsx"
Cohesion: 0.13
Nodes (32): @react-native-async-storage/async-storage, CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue (+24 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.21
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.09
Nodes (12): AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system(), BLOCK_HAS_SIGNATURE, BlockDescriptor, CF_UNICODETEXT_FORMAT, get_main_window_hwnd(), LAPOLICY_DEVICE_OWNER_AUTHENTICATION (+4 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.12
Nodes (40): LoginStackParamList, useToken(), OnlineContext, OnlineContextType, Props, useOnline(), UseOnlineResult, useAccountInfo() (+32 more)

### Community 36 - "VaultDataType.ts"
Cohesion: 0.09
Nodes (25): DEMO_MASTER_PASSWORD, demoVault, folders, ValuesListTypeSchema, VaultDataType, VaultEntryTombstoneSchema, VaultDeviceSchema, VaultDeviceType (+17 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.10
Nodes (33): expo-auth-session, expo-constants, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, getMobileRedirectUri(), randState() (+25 more)

### Community 38 - "state.ts"
Cohesion: 0.11
Nodes (16): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+8 more)

### Community 39 - "DraggableModulesList.shared.tsx"
Cohesion: 0.12
Nodes (24): Important Boundaries, Reorder Flows, Shared Module UI, Vault Modules Context, Verification, dragDropAnimationConfig, DraggableModulesList(), DraggableModulesFooter() (+16 more)

### Community 40 - "FolderFilter.tsx"
Cohesion: 0.11
Nodes (25): FolderFilter(), Props, styles, ExpiryOverviewEntry, Props, Props, styles, FILTERABLE_MODULES (+17 more)

### Community 41 - "SettingsProvider.tsx"
Cohesion: 0.17
Nodes (13): App(), AppWithNavigation(), DEFAULT_KEYS, loadSettingWithTimeout(), SettingsContext, SettingsContextValue, SettingsProvider(), SettingsState (+5 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.15
Nodes (26): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+18 more)

### Community 44 - "store.ts"
Cohesion: 0.11
Nodes (24): configureMobileFastAccess(), clampWidth(), Props, SettingsQuickSelect(), styles, QuickSelectItem, BooleanDef, DataKey (+16 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "getModuleData"
Cohesion: 0.31
Nodes (9): Editor(), native, ValuesTypeSchema, getModuleData(), getCustomField(), getModules(), getTemplate(), modules() (+1 more)

### Community 47 - "useClipboardCopy.ts"
Cohesion: 0.15
Nodes (14): expo-clipboard, getClipboardText(), setClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText(), ClipboardContentKind, clipboardOwnership (+6 more)

### Community 48 - "AnimatedPressable"
Cohesion: 0.07
Nodes (53): Item Surfaces, expo-image, @kichiyaki/react-native-barcode-generator, react-qr-code, WalletStackParamList, Stack, EditRowControlsContainer(), CardItem() (+45 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "ref_react"
Cohesion: 0.03
Nodes (77): react-native, react-native-circular-progress, react-native-gesture-handler, react-native-paper, react-native-reanimated, Props, styles, Props (+69 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.16
Nodes (23): folder, VaultEntryTombstone, addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint() (+15 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "vaultDevices.ts"
Cohesion: 0.22
Nodes (8): daysBetween(), DEFAULT_DEVICE_UI_POLICY, DeviceUiPolicy, DeviceUiStatus, earliestIso(), hasSameDeviceIdentity(), normalizeDeviceIdentityPart(), parseIso()

### Community 55 - "domain.ts"
Cohesion: 0.22
Nodes (11): loadPasskeyCandidatesForWebAuthnRequest(), buildEntrySuggestions(), normalizeHost(), normalizeLookupHost(), normalizeRpHost(), safeUrl(), scoreUrlMatch(), searchEntries() (+3 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "App.tsx"
Cohesion: 0.06
Nodes (56): AppShell(), DemoBootstrap(), MainWindowReadySignal(), withAlpha(), expo-notifications, @tauri-apps/plugin-global-shortcut, AuthContext, AuthContextType (+48 more)

### Community 60 - "Login.tsx"
Cohesion: 0.09
Nodes (50): Core Files, Critical Rules, Crypto Context, Current Vault Format, Verification, Implementation Phases, expo-document-picker, Login() (+42 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "DocumentTypeEnum"
Cohesion: 0.33
Nodes (6): DocumentTypeEnum, BITWARDEN, CHROME, FIREFOX, KDBX, PCLOUD

### Community 64 - "AppIcon"
Cohesion: 0.10
Nodes (31): Props, SettingsContainer(), styles, SubItem(), CategoryItem(), dragDropAnimationConfig, DraggableFolderList(), FolderDragHandle() (+23 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "mapKdbxToClavisPass.ts"
Cohesion: 0.15
Nodes (22): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+14 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "bitwarden.ts"
Cohesion: 0.20
Nodes (24): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+16 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.20
Nodes (9): Current V1 Behavior, Envelope Design Notes, Goal, Master Password Change, Migration Strategy, Non-Goals, Testing Plan, V2 Behavior (+1 more)

### Community 72 - "ListItem.tsx"
Cohesion: 0.15
Nodes (19): extractFastAccessObject(), ellipsize(), failedFaviconUrls, ListItem(), maskPassword(), Props, styles, DeleteModal() (+11 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.28
Nodes (12): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore(), setInlineAutofillDisabledForHost() (+4 more)

### Community 75 - "ExpiryModule.tsx"
Cohesion: 0.22
Nodes (9): ExpiryModule(), styles, ExpiryStatus, ExpiryModuleType, ExpiryModuleTypeSchema, regex, formatRelative(), getRelativeInfo() (+1 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "Website presets"
Cohesion: 0.40
Nodes (4): Applying a preset, Catalog, Verification, Website presets

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "TemplateEnum"
Cohesion: 0.15
Nodes (13): TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.18
Nodes (11): i18next, I18nBridge(), initI18n(), resources, de, en, DEFAULT_NS, TranslationSchema (+3 more)

### Community 84 - "session.rs"
Cohesion: 0.14
Nodes (16): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), write_result_store_path() (+8 more)

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 87 - "AmbientBackground.tsx"
Cohesion: 0.33
Nodes (8): AmbientBackground(), AmbientWash(), Props, styles, withAlpha(), DEFAULT_GLASS_APPEARANCE, glassLayerOpacity(), normalizeGlassAppearance()

### Community 88 - "ClavisPass Passkey Management Roadmap"
Cohesion: 0.18
Nodes (10): ClavisPass Passkey Management Roadmap, Core Principles, Phase 0: Architecture Decision, Phase 1: Vault Passkey Module, Phase 3: Import And Export Preparation, Phase 5: Platform Integration, Phase 6: Security, UX, And Verification, Product Scope (+2 more)

### Community 89 - "verifyVaultV1Provider.ts"
Cohesion: 0.14
Nodes (11): base64-js, react-native-sodium-jsi, getCryptoProvider(), rnSodiumProvider, td, te, verifyProviderInDev(), td (+3 more)

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.25
Nodes (7): i18n, Important Files, Interaction Polish, Menus And Dropdowns, Platform Model, Related UI Context, UI Context

### Community 92 - "CreditCardModule.tsx"
Cohesion: 0.27
Nodes (13): CreditCardModule(), CreditCardState, detectCardBrand(), digitsOnly(), formatCardNumber(), maskCardNumber(), passesLuhn(), PinModule() (+5 more)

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
Nodes (66): RFC-4648, @react-native-assets/slider, CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64() (+58 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "ObjcId"
Cohesion: 0.22
Nodes (15): authenticate_with_system_impl(), _Block_copy(), _Block_release(), check_system_auth_available(), cstring(), new_la_context(), _NSConcreteStackBlock, objc_class() (+7 more)

### Community 99 - "deriveIdentityClusters.ts"
Cohesion: 0.11
Nodes (25): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+17 more)

### Community 100 - "CloudStorageClient.ts"
Cohesion: 0.07
Nodes (45): pendingVaultOperation, fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), buildMultipartBody(), escapeDriveQueryString(), fetchFile() (+37 more)

### Community 101 - "hotkeys.ts"
Cohesion: 0.16
Nodes (15): ACTIONS, BLOCKED_HOTKEYS, DEFAULT_HOTKEYS, getDefaultHotkey(), getDefaultHotkeys(), getHotkeyConflict(), hotkeyFromKeyboardEvent(), HotkeyPlatform (+7 more)

### Community 102 - "tauri.conf.json"
Cohesion: 0.18
Nodes (10): app, macOSPrivateApi, security, windows, identifier, mainBinaryName, productName, $schema (+2 more)

### Community 103 - "withAndroidApplicationId.js"
Cohesion: 0.20
Nodes (4): fs, path, { withDangerousMod }, { withXcodeProject }

### Community 104 - "build-web-demo.js"
Cohesion: 0.20
Nodes (8): demoDotenvPath, demoEnv, env, fs, path, result, rewriteDemoPublicPaths(), { spawnSync }

### Community 105 - "ModalSurface"
Cohesion: 0.11
Nodes (24): react-native-paper-dates, ACTION_ICON, EditHistoryModal(), Props, styles, EntryTagsModal(), normalizeTags(), Props (+16 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "editHistory.ts"
Cohesion: 0.21
Nodes (13): Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry(), EditHistoryActionType, EditHistoryMeta, EditSessionLogEntry (+5 more)

### Community 108 - "ValueIconsEnum"
Cohesion: 0.14
Nodes (13): ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 109 - "screen_lock.rs"
Cohesion: 0.11
Nodes (8): DeviceIdentity, get_device_identity(), CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 111 - "SettingsScreen.tsx"
Cohesion: 0.06
Nodes (50): simple-icons, useContentProtection(), AppearanceSettingsSection(), Props, ContentProtectionSettingsToggle(), Props, HotkeyRecorderItem(), Props (+42 more)

### Community 112 - "HomeScreen.tsx"
Cohesion: 0.07
Nodes (29): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, @gorhom/bottom-sheet, @react-native-masked-view/masked-view, isSystemAuthenticationAvailable(), saveAuthentication() (+21 more)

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

### Community 118 - "Button.tsx"
Cohesion: 0.18
Nodes (13): expo-linear-gradient, DevModeContext, DevModeContextType, Props, useDevMode(), SettingsFooter(), PasswordGeneratorModal(), Props (+5 more)

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "mobileUpdater.ts"
Cohesion: 0.33
Nodes (9): shouldUseMobileBinaryUpdater(), checkMobileBinaryUpdate(), compareVersions(), getAppVersion(), getManifestDownloadUrl(), getMobileUpdateManifestUrl(), MobileBinaryUpdate, MobileUpdateManifest (+1 more)

### Community 122 - "NavigationContainer.tsx"
Cohesion: 0.20
Nodes (12): ProtectedRoute(), getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, LoginStack(), Stack, TabNavigator(), Handler (+4 more)

### Community 123 - "AnimatedLogo.tsx"
Cohesion: 0.25
Nodes (5): react-native-svg, AnimatedLogo(), AnimatedRect, styles, Logo()

### Community 124 - "TabNavigator.tsx"
Cohesion: 0.20
Nodes (12): @react-navigation/bottom-tabs, CustomBottomTab(), LeftSideTabBar(), sidebarWidth, styles, AppTabsParamList, HomeStack(), SecurityStack() (+4 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "WifiModule.tsx"
Cohesion: 0.23
Nodes (11): CustomFieldInputType, EditCustomFieldModal(), Props, CustomFieldInputType, CustomFieldModule(), WifiModule(), CustomFieldModuleType, CustomFieldModuleTypeSchema (+3 more)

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

### Community 137 - "useTheme"
Cohesion: 0.07
Nodes (44): @monaco-editor/react, SettingsStackParamList, SettingsStack(), Stack, useTheme(), PairingAction, PromptButton(), styles (+36 more)

### Community 138 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.25
Nodes (8): clipboardClearScheduler, Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 141 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "MobileFastAccessOverlay.tsx"
Cohesion: 0.24
Nodes (11): FastAccessSessionBridge(), FastAccessPayload, cleanupFastAccessOnStartup(), dismissPresentedFastAccessNotifications(), syncFastAccessSession(), emit(), hideMobileFastAccess(), Listener (+3 more)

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
Cohesion: 0.30
Nodes (13): applyUpdateToEntry(), BrowserBridgeWriteSync(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText() (+5 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "match_passkeys_for_request"
Cohesion: 0.18
Nodes (13): match_passkeys_for_request(), match_passkeys_for_request_filters_by_allowed_credentials_without_returning_ids(), non_empty_option(), normalize_credential_id(), normalize_rp_id(), passkey_assertion_material_for_request(), passkey_assertion_material_for_request_returns_native_only_secret_fields(), passkey_metadata_for_entry() (+5 more)

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "analysisEngine.ts"
Cohesion: 0.10
Nodes (33): expo-crypto, buildAnalysisCache(), canonicalizeForVariants(), findSequentialTriples(), fingerprintPassword(), hasRepeatedChars(), normalize(), strengthFromEntropyBits() (+25 more)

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

### Community 184 - "hashText.ts"
Cohesion: 0.22
Nodes (8): crypto-js, HASH_ALGORITHMS, HashAlgorithm, HASHERS, HashResult, hashText(), HMACS, WEAK_HASH_ALGORITHMS

### Community 185 - "Sync And Storage Context"
Cohesion: 0.25
Nodes (7): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, StoreSchema

### Community 189 - "ContentProtectionProvider.tsx"
Cohesion: 0.32
Nodes (6): expo-screen-capture, applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider()

### Community 190 - "ClavisPass Browser Extension"
Cohesion: 0.29
Nodes (7): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root

### Community 191 - "ClavisPass Agent Context"
Cohesion: 0.25
Nodes (7): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, High-Risk Rules

### Community 192 - "appScheme.test.ts"
Cohesion: 0.60
Nodes (3): Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "Security And Vault Context"
Cohesion: 0.29
Nodes (6): Core Files, Master Password Lifetime, Module Policy, Security And Vault Context, UI-Safe Metadata, Vault Session Boundary

### Community 194 - "VaultProvider.tsx"
Cohesion: 0.12
Nodes (16): ClavisPass Project Context, Context Files, Core Mental Model, First Runtime Files, High-Risk Areas, Session Boundary, VaultContext, VaultContextType (+8 more)

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "qrPayload.ts"
Cohesion: 0.43
Nodes (5): buildWifiPayload(), escapeWifiValue(), WIFI_SECURITIES, WifiQrOptions, WifiSecurity

### Community 197 - "pinnedEntries.ts"
Cohesion: 0.60
Nodes (4): comparePinnedFirst(), isPinnedEntry(), orderPinnedFirst(), sortPinnedFirst()

### Community 198 - "CloudStorageClient.test.ts"
Cohesion: 0.50
Nodes (3): target, v2, v3

### Community 199 - "UI Patterns Context"
Cohesion: 0.29
Nodes (6): Chips, Compact Search Behavior, Content Panels, Current Visual Direction, UI Patterns Context, Verification

### Community 201 - "ModuleContainer"
Cohesion: 0.07
Nodes (54): expo-linking, FastAccessType, FastAccessTypeSchema, ModuleContainer(), ModuleContainerProps, moduleStyles, AddressModule(), AddressState (+46 more)

### Community 207 - "Desktop And Tauri Context"
Cohesion: 0.29
Nodes (6): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Fast Access, Runtime Model, Tauri Responsibilities

### Community 208 - "AuthReplyBlock"
Cohesion: 0.40
Nodes (3): auth_reply(), AuthReplyBlock, AuthState

## Knowledge Gaps
- **133 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+128 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1782 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `vaultRecovery.ts`, `package.json`, `AnalysisScreen.tsx`, `ModulesEnum`, `IdentitiesScreen.tsx`, `react-i18next`, `ClavisPassHubClient.ts`, `CloudProvider.tsx`, `VaultDataType.ts`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `withIosGoogleOAuthScheme.js`, `store.ts`, `getModuleData`, `ref_react`, `mergeVaultData.ts`, `vaultDevices.ts`, `domain.ts`, `hashText.ts`, `vite.config.ts`, `appScheme.test.ts`, `bitwarden.ts`, `qrPayload.ts`, `pinnedEntries.ts`, `CloudStorageClient.test.ts`, `AmbientBackground.tsx`, `PasswordGeneratorPanel.tsx`, `CloudStorageClient.ts`, `hotkeys.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _133 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `model/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.058771929824561406 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `model/types.ts`, `getModule.tsx`, `AnalysisScreen.tsx`, `EditScreen.tsx`, `IdentitiesScreen.tsx`, `ProfileMenu.tsx`, `TotpModule.tsx`, `GlobalClipboardSnackbar.tsx`, `react-i18next`, `MobileFastAccessOverlay.tsx`, `AttachmentModule.tsx`, `AppChip`, `detectTauriEnvironment`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `LoginScreen.tsx`, `FolderFilter.tsx`, `store.ts`, `AnimatedPressable`, `ref_react`, `analysisEngine.ts`, `App.tsx`, `Login.tsx`, `AppIcon`, `VaultProvider.tsx`, `ListItem.tsx`, `ModuleContainer`, `ExpiryModule.tsx`, `AmbientBackground.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `CloudStorageClient.ts`, `ModalSurface`, `SettingsScreen.tsx`, `HomeScreen.tsx`, `Button.tsx`, `NavigationContainer.tsx`, `TabNavigator.tsx`, `WifiModule.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `model/types.ts`, `getModule.tsx`, `package.json`, `AnalysisScreen.tsx`, `EditScreen.tsx`, `IdentitiesScreen.tsx`, `ProfileMenu.tsx`, `useTheme`, `TotpModule.tsx`, `GlobalClipboardSnackbar.tsx`, `react-i18next`, `MobileFastAccessOverlay.tsx`, `AttachmentModule.tsx`, `AppChip`, `detectTauriEnvironment`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `CloudProvider.tsx`, `LoginScreen.tsx`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `FolderFilter.tsx`, `SettingsProvider.tsx`, `store.ts`, `AnimatedPressable`, `analysisEngine.ts`, `App.tsx`, `Login.tsx`, `ContentProtectionProvider.tsx`, `AppIcon`, `VaultProvider.tsx`, `ListItem.tsx`, `ModuleContainer`, `ExpiryModule.tsx`, `AmbientBackground.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `CloudStorageClient.ts`, `ModalSurface`, `SettingsScreen.tsx`, `HomeScreen.tsx`, `Button.tsx`, `mobileUpdater.ts`, `AnimatedLogo.tsx`, `TabNavigator.tsx`, `WifiModule.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `getModule.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.046286555859457186 - nodes in this community are weakly interconnected._