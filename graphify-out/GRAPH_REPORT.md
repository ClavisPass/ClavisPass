# Graph Report - ClavisPass  (2026-12-27)

## Corpus Check
- 670 files · ~394,187 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4387 nodes · 12836 edges · 208 communities (162 shown, 46 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 204 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `137ff411`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useTheme
- dependencies
- ModulesEnum
- vaultRecovery.ts
- package.json
- AnalysisScreen.tsx
- KeyGeneratorPanel.tsx
- ValuesType.ts
- IdentityDetailScreen.tsx
- ProfileMenu.tsx
- TotpTesterScreen.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- ToolsStack.tsx
- background/index.ts
- shared/bridge.ts
- AttachmentModule.tsx
- NoteModule.tsx
- FastAccess.ts
- CloseBehaviorState
- expo
- ClavisPassHubClient.ts
- UpdateManager.tsx
- write.rs
- scripts
- CryptoProvider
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
- Vault Modules Context
- FolderFilter.tsx
- PinGeneratorScreen.tsx
- host.rs
- vault.rs
- store.ts
- release.js
- getModuleData
- GlobalClipboardSnackbar.tsx
- WalletScreen.tsx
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
- EditScreen.tsx
- compilerOptions
- mapKdbxToClavisPass.ts
- webauthn.rs
- bitwarden.ts
- reactNativePaper.tsx
- MainApplication.kt
- Vault V2 Key Envelope Roadmap
- isTauri.ts
- Datenschutzerklärung
- autofill-preferences.ts
- ToolsScreen.tsx
- Privacy Policy
- Website presets
- Nutzungsbedingungen
- SettingInfoButton.tsx
- prepare-native-host-sidecar.js
- modulePolicy.ts
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- deriveIdentityClusters.ts
- GlassAppearanceSettings.tsx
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
- Identity Management Concept
- CloudStorageClient.ts
- hotkeys.ts
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- Modal
- plugins
- editHistory.ts
- ValueIconsEnum
- screen_lock.rs
- TotpSecretGeneratorScreen.tsx
- SettingsScreen.tsx
- HomeScreen.tsx
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- vaultIdentity.ts
- tsconfig.json
- Store Release Roadmap
- WindowDragRegion.test.tsx
- container/AnimatedOpacityContainer.tsx
- AnimatedLoginVisual.tsx
- model/types.ts
- serve-webauthn-test-page.js
- complete_request
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- BrowserExtensionsScreen.tsx
- ExpiryNotificationScheduler.tsx
- BridgeStatusBadge.tsx
- bridge_commands.rs
- linux
- asyncStorage.ts
- passwordPolicy.ts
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
- VaultV1.ts
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- AnalysisDetailScreen.tsx
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- hashText.ts
- Sync And Storage Context
- CLAUDE.md
- .claude/CLAUDE.md
- KeyModule.tsx
- ClavisPass Browser Extension
- ClavisPass Agent Context
- appScheme.test.ts
- AuthProvider.tsx
- ClavisPass Project Context
- dependencies
- QrGeneratorScreen.tsx
- tab-context.ts
- NoteFullscreenEditor.web.tsx
- UI Patterns Context
- RemoteFileContent.ts
- react-i18next
- Crypto Context
- jwt.ts
- hotkeyRecordingBus.ts
- serialize
- Desktop And Tauri Context
- AuthState

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 338 edges
2. `react-native` - 218 edges
3. `react-native-paper` - 153 edges
4. `react-i18next` - 130 edges
5. `ModulesEnum` - 120 edges
6. `AnimatedPressable` - 84 edges
7. `detectTauriEnvironment()` - 80 edges
8. `Modal()` - 63 edges
9. `useVault()` - 61 edges
10. `SettingsScreen()` - 60 edges

## Surprising Connections (you probably didn't know these)
- `Implementation` --references--> `AuthProvider()`  [INFERRED]
  README.md → src/app/providers/AuthProvider.tsx
- `Tokens` --references--> `CloudProvider()`  [INFERRED]
  docs/context/sync-storage.md → src/app/providers/CloudProvider.tsx
- `Current Visual Direction` --references--> `ThemeProvider()`  [INFERRED]
  docs/context/ui-patterns.md → src/app/providers/ThemeProvider.tsx
- `High-Risk Rules` --references--> `VaultProvider()`  [INFERRED]
  AGENTS.md → src/app/providers/VaultProvider.tsx
- `Applying a preset` --references--> `buildFaviconUrl()`  [INFERRED]
  docs/website-presets.md → src/features/vault/utils/digitalCardTheme.ts

## Import Cycles
- None detected.

## Communities (208 total, 46 thin omitted)

### Community 0 - "useTheme"
Cohesion: 0.06
Nodes (80): Standard Screen Structure, expo-camera, @hello-pangea/dnd, react-native-draggable-flatlist, @react-navigation/native-stack, HomeStackParamList, Stack, useTheme() (+72 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesEnum"
Cohesion: 0.03
Nodes (126): zod, payload, EditRowControlsContainerProps, NativeDragHandleScrollLockContext, NativeDragHandleScrollLockProvider(), WebDragHandlePropsContext, WebDragHandlePropsProvider(), dragDropAnimationConfig (+118 more)

### Community 3 - "vaultRecovery.ts"
Cohesion: 0.14
Nodes (30): VaultDataTypeSchema, DecryptVaultContentResult, getCryptoProvider(), generateRecoveryKey(), VaultV1Schema, makeV2KeywrapAadBytes(), makeV2PayloadAadBytes(), te (+22 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (76): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+68 more)

### Community 5 - "AnalysisScreen.tsx"
Cohesion: 0.07
Nodes (37): expo-linear-gradient, @react-native-masked-view/masked-view, FiltersNarrow, AnalysisFlags, CachedAnalysisItem, riskScoreFromCached(), computeSecurityStats(), SecurityLevel (+29 more)

### Community 6 - "KeyGeneratorPanel.tsx"
Cohesion: 0.12
Nodes (29): RFC-4648, CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64(), fromHex() (+21 more)

### Community 7 - "ValuesType.ts"
Cohesion: 0.12
Nodes (17): expo-document-picker, papaparse, react-native-crypto-js, VaultContextType, PendingKdbxFile, Props, styles, decrypt() (+9 more)

### Community 8 - "IdentityDetailScreen.tsx"
Cohesion: 0.16
Nodes (16): SecurityStackParamList, SecurityStack(), Stack, IdentityEmailLogo(), IdentityEmailLogoProps, styles, getDefaultIdentityName(), countIdentityDomains() (+8 more)

### Community 9 - "ProfileMenu.tsx"
Cohesion: 0.10
Nodes (25): @expo/vector-icons, Props, ProtectedRoute(), styles, getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, ProfileMenu() (+17 more)

### Community 10 - "TotpTesterScreen.tsx"
Cohesion: 0.16
Nodes (16): RFC-6238, otpauth, computeTotp(), formatTotpCode(), TOTP_ALGORITHMS, TOTP_DIGITS, TOTP_PERIODS, TotpAlgorithm (+8 more)

### Community 11 - "content/index.ts"
Cohesion: 0.09
Nodes (49): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+41 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.06
Nodes (46): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, FillStateCardProps, ExtensionMessage, MessageMap, MessageType (+38 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (45): registerContentFrame(), setupSavePromptListener(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution() (+37 more)

### Community 14 - "ToolsStack.tsx"
Cohesion: 0.12
Nodes (45): ToolsStackParamList, Stack, ChipRowProps, InputProps, OutputProps, ToolButton(), ToolChipRow(), ToolHint() (+37 more)

### Community 15 - "background/index.ts"
Cohesion: 0.09
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.07
Nodes (49): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizePasskeyMetadata(), normalizePasskeyRequestCandidates() (+41 more)

### Community 17 - "AttachmentModule.tsx"
Cohesion: 0.12
Nodes (29): expo-file-system, expo-sharing, @tauri-apps/plugin-dialog, AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes(), getAttachmentIcon() (+21 more)

### Community 18 - "NoteModule.tsx"
Cohesion: 0.11
Nodes (22): JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview(), parseInline() (+14 more)

### Community 19 - "FastAccess.ts"
Cohesion: 0.10
Nodes (36): FastAccessSessionBridge(), MobileFastAccessOverlay(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT, FAST_ACCESS_READY_EVENT, FAST_ACCESS_UPDATE_EVENT, FastAccessPayload (+28 more)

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
Cohesion: 0.11
Nodes (29): expo-updates, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck(), unsubscribeUpdateCheck() (+21 more)

### Community 24 - "write.rs"
Cohesion: 0.10
Nodes (34): as_io_error(), BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser, BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult (+26 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "CryptoProvider"
Cohesion: 0.20
Nodes (16): AAD, decryptText(), DecryptTextResult, encryptText(), CryptoProvider, decodeRecoveryKey(), makeV3PayloadAad(), recoveryAad() (+8 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "vitest"
Cohesion: 0.19
Nodes (12): react-test-renderer, vitest, verifyKey, update, target, v2, v3, devices (+4 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (33): AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField(), ClassifiedField (+25 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.06
Nodes (29): Chosen architecture, Chromium and Edge registration, ClavisPass Native Messaging Bridge, Edge verification, Example usage, Expected failure cases, Future hardening, Local development (+21 more)

### Community 32 - "CloudProvider.tsx"
Cohesion: 0.25
Nodes (15): CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue, removeAuthentication() (+7 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.19
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.09
Nodes (12): AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system(), BLOCK_HAS_SIGNATURE, BlockDescriptor, CF_UNICODETEXT_FORMAT, get_main_window_hwnd(), LAPOLICY_DEVICE_OWNER_AUTHENTICATION (+4 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.10
Nodes (44): expo-web-browser, LoginStackParamList, Stack, useToken(), OnlineContext, OnlineContextType, Props, useOnline() (+36 more)

### Community 36 - "VaultDataType.ts"
Cohesion: 0.15
Nodes (14): DEMO_MASTER_PASSWORD, demoVault, folders, folder, VaultDataType, VaultEntryTombstone, VaultEntryTombstoneSchema, VaultDeviceSchema (+6 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.09
Nodes (34): expo-auth-session, expo-random, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, DESKTOP_OAUTH_PORTS, getMobileRedirectUri(), GoogleDriveLoginButtonContent(), randState() (+26 more)

### Community 38 - "state.ts"
Cohesion: 0.11
Nodes (16): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+8 more)

### Community 39 - "Vault Modules Context"
Cohesion: 0.40
Nodes (4): Important Boundaries, Reorder Flows, Vault Modules Context, Verification

### Community 40 - "FolderFilter.tsx"
Cohesion: 0.19
Nodes (13): clampWidth(), Props, SettingsQuickSelect(), styles, QuickSelectItem, FolderFilter(), Props, styles (+5 more)

### Community 41 - "PinGeneratorScreen.tsx"
Cohesion: 0.12
Nodes (20): buildPlusAddress(), generateAliasTag(), generateUsername(), PlusAddressResult, UsernameStyle, clampPinLength(), DEFAULT_PIN_LENGTH, generatePin() (+12 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.11
Nodes (39): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+31 more)

### Community 44 - "store.ts"
Cohesion: 0.15
Nodes (16): BooleanDef, DataKey, DEVICE_RESET_KEYS, EnumDef, get(), isModulesEnumValue(), JsonDef, listeners (+8 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "getModuleData"
Cohesion: 0.11
Nodes (26): Editor(), native, TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT (+18 more)

### Community 47 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.09
Nodes (21): getClipboardText(), setClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText(), clipboardClearScheduler, ClipboardContentKind, clipboardOwnership (+13 more)

### Community 48 - "WalletScreen.tsx"
Cohesion: 0.12
Nodes (29): Item Surfaces, expo-image, @kichiyaki/react-native-barcode-generator, returnToOriginTab(), CardItem(), Props, styles, Props (+21 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "ref_react"
Cohesion: 0.03
Nodes (72): BrandHeaderProps, InlineNoticeProps, @gorhom/bottom-sheet, react-native, react-native-circular-progress, react-native-gesture-handler, react-native-paper, Props (+64 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.19
Nodes (21): addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy(), getConflictCopyBaseId() (+13 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "vaultDevices.ts"
Cohesion: 0.24
Nodes (9): daysBetween(), DEFAULT_DEVICE_UI_POLICY, DeviceUiPolicy, DeviceUiStatus, earliestIso(), hasSameDeviceIdentity(), normalizeDeviceIdentityPart(), parseIso() (+1 more)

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
Cohesion: 0.05
Nodes (73): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), MainWindowReadySignal(), withAlpha(), Fast Access (+65 more)

### Community 60 - "Login.tsx"
Cohesion: 0.13
Nodes (43): Current Vault Format, Implementation Phases, useAuth(), useVault(), VaultContext, VaultData, Login(), Props (+35 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "DocumentTypeEnum"
Cohesion: 0.33
Nodes (6): DocumentTypeEnum, BITWARDEN, CHROME, FIREFOX, KDBX, PCLOUD

### Community 64 - "EditScreen.tsx"
Cohesion: 0.06
Nodes (65): @react-navigation/native, extractFastAccessObject(), Props, Props, StrengthSegment, CategoryItem(), ellipsize(), failedFaviconUrls (+57 more)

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

### Community 72 - "isTauri.ts"
Cohesion: 0.15
Nodes (20): @tauri-apps/plugin-fs, AppearanceSettingsSection(), Props, SettingsDropdownItem(), ensureDesktop(), fetchFile(), fetchUserInfo(), getFileName() (+12 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.28
Nodes (12): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore(), setInlineAutofillDisabledForHost() (+4 more)

### Community 75 - "ToolsScreen.tsx"
Cohesion: 0.23
Nodes (17): OverviewEntry, addTool(), getAvailableTools(), getDefaultEnabledTools(), moveTool(), normalizeEnabledTools(), removeTool(), DEFAULT_ENABLED_TOOLS (+9 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "Website presets"
Cohesion: 0.40
Nodes (4): Applying a preset, Catalog, Verification, Website presets

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "SettingInfoButton.tsx"
Cohesion: 0.23
Nodes (11): useContentProtection(), ContentProtectionSettingsToggle(), Props, Props, SettingInfo, SettingInfoButton(), styles, Props (+3 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "modulePolicy.ts"
Cohesion: 0.17
Nodes (12): EntryMeta, firstModule(), firstValue(), getSecretFor(), isManagedModule(), MANAGED_MODULE_VALUES, ManagedModules, MetaExtractor (+4 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.24
Nodes (8): session_store_path(), BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "deriveIdentityClusters.ts"
Cohesion: 0.29
Nodes (11): buildPasswordUseCounts(), deriveIdentityClusters(), entryHasSimplePasswordRisk(), getEntryDomains(), getEntryModuleTypes(), getEntryPasswordValues(), getEntrySignals(), getModuleValue() (+3 more)

### Community 87 - "GlassAppearanceSettings.tsx"
Cohesion: 0.36
Nodes (7): @react-native-assets/slider, GlassAppearanceSettings(), Preview(), DEFAULT_GLASS_APPEARANCE, GlassAppearance, glassLayerOpacity(), normalizeGlassAppearance()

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
Cohesion: 0.26
Nodes (13): CreditCardModule(), CreditCardState, detectCardBrand(), digitsOnly(), formatCardNumber(), maskCardNumber(), passesLuhn(), Props (+5 more)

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
Cohesion: 0.12
Nodes (31): PASSPHRASE_WORDS, PanelDivider(), PasswordGeneratorPanel(), Props, styles, clampPassphraseWords(), DEFAULT_PASSPHRASE_OPTIONS, estimatePassphraseEntropyBits() (+23 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "ObjcId"
Cohesion: 0.19
Nodes (17): auth_reply(), authenticate_with_system_impl(), AuthReplyBlock, _Block_copy(), _Block_release(), check_system_auth_available(), cstring(), new_la_context() (+9 more)

### Community 99 - "Identity Management Concept"
Cohesion: 0.13
Nodes (14): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+6 more)

### Community 100 - "CloudStorageClient.ts"
Cohesion: 0.07
Nodes (50): @react-native-async-storage/async-storage, assertUnchangedVault(), pendingVaultOperation, cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey() (+42 more)

### Community 101 - "hotkeys.ts"
Cohesion: 0.16
Nodes (17): Props, ACTIONS, BLOCKED_HOTKEYS, DEFAULT_HOTKEYS, getDefaultHotkey(), getDefaultHotkeys(), getHotkeyConflict(), HotkeyAction (+9 more)

### Community 102 - "tauri.conf.json"
Cohesion: 0.18
Nodes (10): app, macOSPrivateApi, security, windows, identifier, mainBinaryName, productName, $schema (+2 more)

### Community 103 - "withAndroidApplicationId.js"
Cohesion: 0.20
Nodes (4): fs, path, { withDangerousMod }, { withXcodeProject }

### Community 104 - "build-web-demo.js"
Cohesion: 0.20
Nodes (8): demoDotenvPath, demoEnv, env, fs, path, result, rewriteDemoPublicPaths(), { spawnSync }

### Community 105 - "Modal"
Cohesion: 0.05
Nodes (58): Props, styles, VaultRecoverySetupDialog(), BrowserExtensionsModal(), Props, Props, TokenQRCodeModal(), AddValueModal() (+50 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "editHistory.ts"
Cohesion: 0.23
Nodes (12): Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry(), EditHistoryActionType, EditHistoryMeta, HistoryEntry (+4 more)

### Community 108 - "ValueIconsEnum"
Cohesion: 0.14
Nodes (13): ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 109 - "screen_lock.rs"
Cohesion: 0.13
Nodes (6): CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 110 - "TotpSecretGeneratorScreen.tsx"
Cohesion: 0.32
Nodes (8): RFC-4226, buildTotpUri(), formatSecretInBlocks(), generateTotpSecret(), TOTP_SECRET_BYTES, buildOtpauth(), Props, TotpSecretGeneratorScreen()

### Community 111 - "SettingsScreen.tsx"
Cohesion: 0.05
Nodes (59): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, Standard Checklist, Titlebar And Chrome, expo-constants, @react-navigation/bottom-tabs (+51 more)

### Community 112 - "HomeScreen.tsx"
Cohesion: 0.08
Nodes (36): react-native-reanimated, @shopify/flash-list, isSystemAuthenticationAvailable(), ExpiryOverviewItem(), HomeFilterMenu(), Props, ExpiryOverviewModal(), MetaInformationModule() (+28 more)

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

### Community 118 - "vaultIdentity.ts"
Cohesion: 0.31
Nodes (8): getEmptyData(), createVaultId(), ensureVaultId(), normalizeVaultId(), resolveMergedVaultId(), VaultData, VaultIdentityMismatchError, testVault()

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 122 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 123 - "AnimatedLoginVisual.tsx"
Cohesion: 0.20
Nodes (8): react-native-svg, AnimatedLoginVisual(), Props, styles, AnimatedLogo(), AnimatedRect, styles, Logo()

### Community 124 - "model/types.ts"
Cohesion: 0.11
Nodes (19): AppTabsParamList, RootStackParamList, SettingsStackParamList, WalletStackParamList, NavigationWithParent, ParentNavigator, ReturnTab, HomeStack() (+11 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "complete_request"
Cohesion: 0.39
Nodes (8): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), write_request_store_path(), write_result_store_path(), complete_request()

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

### Community 137 - "BrowserExtensionsScreen.tsx"
Cohesion: 0.16
Nodes (22): BrowserBridgePairingPrompt(), PairingAction, PromptButton(), styles, actOnBrowserExtensionPairing(), BrowserExtensionPairingChangeListener, buildBrowserClientKey(), listBrowserExtensionPairings() (+14 more)

### Community 138 - "ExpiryNotificationScheduler.tsx"
Cohesion: 0.39
Nodes (7): expo-notifications, buildPendingExpiryReminders(), cancelScheduledExpiryReminders(), configureNotificationHandler(), ExpiryNotificationScheduler(), getReminderDate(), PendingExpiryReminder

### Community 141 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "passwordPolicy.ts"
Cohesion: 0.39
Nodes (6): checkPolicy(), DEFAULT_POLICY, longestRun(), PasswordPolicy, PolicyRuleId, PolicyRuleResult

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
Nodes (15): applyUpdateToEntry(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText(), pickFolder() (+7 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "VaultV1.ts"
Cohesion: 0.36
Nodes (6): makeV1AadBytes(), te, V1_AAD_OBJECT, assertPositiveSafeInteger(), decryptVaultV1(), VaultV1

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "AnalysisDetailScreen.tsx"
Cohesion: 0.05
Nodes (70): expo-crypto, useAuthMaster(), FilterAnalysisModal(), Props, useVaultAnalysis(), CacheResult, PasswordStrengthLevel, MEDIUM (+62 more)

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
Cohesion: 0.24
Nodes (8): HASH_ALGORITHMS, HashAlgorithm, hashBytes(), HASHERS, HashResult, hashText(), HMACS, WEAK_HASH_ALGORITHMS

### Community 185 - "Sync And Storage Context"
Cohesion: 0.25
Nodes (7): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, StoreSchema

### Community 189 - "KeyModule.tsx"
Cohesion: 0.48
Nodes (4): KeyGeneratorModal(), Props, KeyModule(), identifyKeyType()

### Community 190 - "ClavisPass Browser Extension"
Cohesion: 0.29
Nodes (7): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root

### Community 191 - "ClavisPass Agent Context"
Cohesion: 0.22
Nodes (8): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, High-Risk Rules, ToolsStack()

### Community 192 - "appScheme.test.ts"
Cohesion: 0.60
Nodes (3): Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "AuthProvider.tsx"
Cohesion: 0.10
Nodes (20): Core Files, Master Password Lifetime, Module Policy, Security And Vault Context, UI-Safe Metadata, Vault Session Boundary, Core Mental Model, Session Boundary (+12 more)

### Community 194 - "ClavisPass Project Context"
Cohesion: 0.40
Nodes (4): ClavisPass Project Context, Context Files, First Runtime Files, High-Risk Areas

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "QrGeneratorScreen.tsx"
Cohesion: 0.33
Nodes (7): react-qr-code, buildWifiPayload(), escapeWifiValue(), WIFI_SECURITIES, WifiQrOptions, WifiSecurity, Props

### Community 197 - "tab-context.ts"
Cohesion: 0.60
Nodes (5): getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost(), ActiveDomainContext

### Community 198 - "NoteFullscreenEditor.web.tsx"
Cohesion: 0.33
Nodes (5): @monaco-editor/react, MONACO_LANGUAGE_BY_NOTE_LANGUAGE, NoteFullscreenEditor(), Props, styles

### Community 199 - "UI Patterns Context"
Cohesion: 0.25
Nodes (7): Chips, Compact Search Behavior, Content Panels, Current Visual Direction, Headers, UI Patterns Context, Verification

### Community 201 - "react-i18next"
Cohesion: 0.08
Nodes (62): Shared Module UI, expo-linking, react-i18next, FastAccessType, FastAccessTypeSchema, EditRowControlsContainer(), ModuleContainer(), ModuleContainerProps (+54 more)

### Community 202 - "Crypto Context"
Cohesion: 0.40
Nodes (4): Core Files, Critical Rules, Crypto Context, Verification

### Community 203 - "jwt.ts"
Cohesion: 0.60
Nodes (3): decodeJwt(), decodeSegment(), JwtDecodeResult

### Community 204 - "hotkeyRecordingBus.ts"
Cohesion: 0.50
Nodes (4): beginHotkeyRecording(), emit(), Listener, listeners

### Community 207 - "Desktop And Tauri Context"
Cohesion: 0.33
Nodes (5): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Runtime Model, Tauri Responsibilities

## Knowledge Gaps
- **134 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1817 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `ModulesEnum`, `vaultRecovery.ts`, `package.json`, `AnalysisScreen.tsx`, `KeyGeneratorPanel.tsx`, `ValuesType.ts`, `TotpTesterScreen.tsx`, `passwordPolicy.ts`, `ClavisPassHubClient.ts`, `CryptoProvider`, `VaultDataType.ts`, `GoogleDriveLoginButton.tsx`, `PinGeneratorScreen.tsx`, `withIosGoogleOAuthScheme.js`, `store.ts`, `getModuleData`, `AnalysisDetailScreen.tsx`, `vaultDevices.ts`, `domain.ts`, `hashText.ts`, `vite.config.ts`, `appScheme.test.ts`, `bitwarden.ts`, `QrGeneratorScreen.tsx`, `ToolsScreen.tsx`, `jwt.ts`, `modulePolicy.ts`, `deriveIdentityClusters.ts`, `GlassAppearanceSettings.tsx`, `PasswordGeneratorPanel.tsx`, `CloudStorageClient.ts`, `hotkeys.ts`, `TotpSecretGeneratorScreen.tsx`, `HomeScreen.tsx`, `WindowDragRegion.test.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useTheme` be split into smaller, more focused modules?**
  _Cohesion score 0.06251213356629781 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `useTheme`, `ModulesEnum`, `package.json`, `AnalysisScreen.tsx`, `KeyGeneratorPanel.tsx`, `ValuesType.ts`, `IdentityDetailScreen.tsx`, `ProfileMenu.tsx`, `BrowserExtensionsScreen.tsx`, `ExpiryNotificationScheduler.tsx`, `TotpTesterScreen.tsx`, `ToolsStack.tsx`, `AttachmentModule.tsx`, `NoteModule.tsx`, `FastAccess.ts`, `UpdateManager.tsx`, `CloudProvider.tsx`, `LoginScreen.tsx`, `GoogleDriveLoginButton.tsx`, `FolderFilter.tsx`, `GlobalClipboardSnackbar.tsx`, `WalletScreen.tsx`, `AnalysisDetailScreen.tsx`, `App.tsx`, `Login.tsx`, `KeyModule.tsx`, `EditScreen.tsx`, `AuthProvider.tsx`, `QrGeneratorScreen.tsx`, `NoteFullscreenEditor.web.tsx`, `isTauri.ts`, `react-i18next`, `ToolsScreen.tsx`, `SettingInfoButton.tsx`, `GlassAppearanceSettings.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `CloudStorageClient.ts`, `hotkeys.ts`, `Modal`, `TotpSecretGeneratorScreen.tsx`, `SettingsScreen.tsx`, `HomeScreen.tsx`, `WindowDragRegion.test.tsx`, `container/AnimatedOpacityContainer.tsx`, `AnimatedLoginVisual.tsx`, `model/types.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `ModulesEnum`, `AnalysisScreen.tsx`, `KeyGeneratorPanel.tsx`, `ValuesType.ts`, `IdentityDetailScreen.tsx`, `ProfileMenu.tsx`, `BrowserExtensionsScreen.tsx`, `TotpTesterScreen.tsx`, `ToolsStack.tsx`, `AttachmentModule.tsx`, `NoteModule.tsx`, `FastAccess.ts`, `UpdateManager.tsx`, `ClavisPass Native Messaging Bridge`, `LoginScreen.tsx`, `FolderFilter.tsx`, `GlobalClipboardSnackbar.tsx`, `WalletScreen.tsx`, `ref_react`, `AnalysisDetailScreen.tsx`, `App.tsx`, `Login.tsx`, `KeyModule.tsx`, `EditScreen.tsx`, `QrGeneratorScreen.tsx`, `NoteFullscreenEditor.web.tsx`, `react-i18next`, `ToolsScreen.tsx`, `SettingInfoButton.tsx`, `GlassAppearanceSettings.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `CloudStorageClient.ts`, `hotkeys.ts`, `Modal`, `TotpSecretGeneratorScreen.tsx`, `SettingsScreen.tsx`, `HomeScreen.tsx`, `AnimatedLoginVisual.tsx`, `model/types.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `ModulesEnum` be split into smaller, more focused modules?**
  _Cohesion score 0.02535107169253511 - nodes in this community are weakly interconnected._