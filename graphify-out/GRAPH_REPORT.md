# Graph Report - ClavisPass  (2026-12-27)

## Corpus Check
- 680 files · ~395,814 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4417 nodes · 12989 edges · 220 communities (173 shown, 47 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 204 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a113e95a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Header
- dependencies
- getModule.tsx
- decryptVaultContent.ts
- package.json
- useTheme
- KeyGeneratorPanel.tsx
- BrowserBridgeWriteSync.tsx
- ListItem.tsx
- FastAccessPositionPicker.tsx
- TotpTesterScreen.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- @react-navigation/native-stack
- background/index.ts
- shared/bridge.ts
- AttachmentModule.tsx
- VaultDataType.ts
- FastAccess.ts
- FolderFilter.tsx
- expo
- ClavisPassHubClient.ts
- UpdateManager.tsx
- write.rs
- scripts
- VaultV2.ts
- manifest.json
- VaultProvider.tsx
- forms.ts
- lib.rs
- ClavisPass Native Messaging Bridge
- SecurityScreen.tsx
- native_host_registration.rs
- commands.rs
- LoginScreen.tsx
- AnalysisDetailScreen.tsx
- GoogleDriveLoginButton.tsx
- state.ts
- riskModel.ts
- DraggableModulesList.shared.tsx
- PinGeneratorPanel.tsx
- host.rs
- vault.rs
- store.ts
- release.js
- getModuleData
- useClipboardCopy.ts
- CardDetailsScreen.tsx
- ClavisPass Website Marketing Brief
- ThemeProvider.tsx
- pairing.rs
- mergeVaultData.ts
- Idee: Identity als persönlicher Hauptscreen
- verifyVaultV1Provider.ts
- domain.ts
- vite.config.ts
- devDependencies
- prepare-msix.js
- App.tsx
- Login.tsx
- protocol.rs
- ClavisPass
- useVault
- DeviceStorageClient.ts
- compilerOptions
- mapKdbxToClavisPass.ts
- webauthn.rs
- bitwarden.ts
- reactNativePaper.tsx
- MainApplication.kt
- hotkeyRecordingBus.ts
- vitest
- Datenschutzerklärung
- autofill-preferences.ts
- ToolsScreen.tsx
- Privacy Policy
- hotkeys.ts
- Nutzungsbedingungen
- Modal
- prepare-native-host-sidecar.js
- analysisEngine.ts
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- search_entries_by_domain
- ConverterScreen.tsx
- TemplateEnum
- rnSodiumProvider.ts
- Terms Of Use
- UI Context
- CreditCardModule.tsx
- check-tauri-version-sync.js
- prepare-sodium-16kb.js
- ClavisPass Product Strategy Roadmap
- PasswordGeneratorPanel.tsx
- bundle
- HashCalculatorScreen.tsx
- deriveIdentityClusters.ts
- GoogleDriveClient.ts
- SettingsQuickSelect.tsx
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- ProfileMenu.tsx
- plugins
- EditHistoryModal.tsx
- ValueIconsEnum
- ClavisPass Passkey Management Roadmap
- ref_react
- SettingsScreen.tsx
- Sync And Storage Context
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- PasswordStrengthLevel
- tsconfig.json
- Store Release Roadmap
- vcardExport.ts
- container/AnimatedOpacityContainer.tsx
- CloudProvider.tsx
- model/types.ts
- serve-webauthn-test-page.js
- ModulesEnum
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- AppChip
- DigitalCardModule.tsx
- BridgeStatusBadge.tsx
- useSetting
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
- AnalysisScreen.tsx
- Firefox Store Release Notes
- EditScreen.tsx
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- AddModuleModal.tsx
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- DocumentTypeEnum
- path.rs
- CLAUDE.md
- .claude/CLAUDE.md
- NoteFullscreenEditor.web.tsx
- AuthProvider.tsx
- GlobalClipboardSnackbar.tsx
- appScheme.test.ts
- Vault Modules Context
- Website presets
- dependencies
- QrGeneratorScreen.tsx
- tab-context.ts
- SettingInfoButton.tsx
- BrowserWriteKind
- RemoteFileContent.ts
- react-native
- Sync.tsx
- jwt.ts
- NoteModule.tsx
- react-i18next
- modulePolicy.ts
- Desktop And Tauri Context
- bridge_commands.rs
- expiry.ts
- pkce.web.ts
- TotpModule.tsx
- AndroidSpecific.tsx
- IosSpecific.tsx
- WebSpecific.tsx
- SearchShortcut.tsx
- ToolReorderRow.tsx
- UI Patterns Context
- Filter.tsx
- Screen Standardization Context

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 338 edges
2. `react-native` - 224 edges
3. `react-native-paper` - 154 edges
4. `react-i18next` - 134 edges
5. `ModulesEnum` - 120 edges
6. `AnimatedPressable` - 84 edges
7. `detectTauriEnvironment()` - 80 edges
8. `AppChip()` - 66 edges
9. `Modal()` - 65 edges
10. `useVault()` - 61 edges

## Surprising Connections (you probably didn't know these)
- `Master Password Lifetime` --references--> `AuthProvider()`  [INFERRED]
  docs/context/security.md → src/app/providers/AuthProvider.tsx
- `Implementation` --references--> `AuthProvider()`  [INFERRED]
  README.md → src/app/providers/AuthProvider.tsx
- `Tokens` --references--> `CloudProvider()`  [INFERRED]
  docs/context/sync-storage.md → src/app/providers/CloudProvider.tsx
- `Current Visual Direction` --references--> `ThemeProvider()`  [INFERRED]
  docs/context/ui-patterns.md → src/app/providers/ThemeProvider.tsx
- `Applying a preset` --references--> `buildFaviconUrl()`  [INFERRED]
  docs/website-presets.md → src/features/vault/utils/digitalCardTheme.ts

## Import Cycles
- None detected.

## Communities (220 total, 47 thin omitted)

### Community 0 - "Header"
Cohesion: 0.06
Nodes (63): Standard Screen Structure, expo-camera, @hello-pangea/dnd, react-native-draggable-flatlist, @react-navigation/native, HomeStackParamList, Stack, OverviewList() (+55 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "getModule.tsx"
Cohesion: 0.04
Nodes (85): zod, payload, FastAccessType, FastAccessTypeSchema, TaskModule(), AddressModuleType, AddressModuleTypeSchema, regex (+77 more)

### Community 3 - "decryptVaultContent.ts"
Cohesion: 0.17
Nodes (17): getEmptyData(), DecryptVaultContentResult, te, V1_AAD_OBJECT, VaultV1, VaultV1Schema, VaultV2, VaultV2Schema (+9 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (75): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+67 more)

### Community 5 - "useTheme"
Cohesion: 0.07
Nodes (57): SettingsStackParamList, Stack, useTheme(), Pattern(), Props, BrowserBridgePairingPrompt(), PairingAction, PromptButton() (+49 more)

### Community 6 - "KeyGeneratorPanel.tsx"
Cohesion: 0.11
Nodes (33): RFC-4226, RFC-4648, generateUuids(), MAX_UUID_COUNT, randomIntInRange(), RandomRangeResult, buildTotpUri(), formatSecretInBlocks() (+25 more)

### Community 7 - "BrowserBridgeWriteSync.tsx"
Cohesion: 0.22
Nodes (15): applyUpdateToEntry(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText(), pickFolder() (+7 more)

### Community 8 - "ListItem.tsx"
Cohesion: 0.08
Nodes (47): Interaction Polish, Item Surfaces, react-native-gesture-handler, extractFastAccessObject(), EditRowControlsContainer(), EditRowControlsContainerProps, NativeDragHandleScrollLockContext, WebDragHandlePropsContext (+39 more)

### Community 9 - "FastAccessPositionPicker.tsx"
Cohesion: 0.33
Nodes (6): Corner, CornerOption(), FastAccessPosition, FastAccessPositionPicker(), Props, StoreValueMap

### Community 10 - "TotpTesterScreen.tsx"
Cohesion: 0.25
Nodes (11): RFC-6238, computeTotp(), formatTotpCode(), TOTP_ALGORITHMS, TOTP_DIGITS, TOTP_PERIODS, TotpAlgorithm, TotpResult (+3 more)

### Community 11 - "content/index.ts"
Cohesion: 0.09
Nodes (47): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+39 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.06
Nodes (45): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, FillStateCardProps, ExtensionMessage, isExtensionMessage(), MessageMap (+37 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (44): registerContentFrame(), setupSavePromptListener(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution() (+36 more)

### Community 14 - "@react-navigation/native-stack"
Cohesion: 0.13
Nodes (44): @react-navigation/native-stack, ToolsStackParamList, Stack, PinGeneratorPanel(), ChipRowProps, InputProps, OutputProps, ToolButton() (+36 more)

### Community 15 - "background/index.ts"
Cohesion: 0.10
Nodes (51): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+43 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.07
Nodes (53): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizeFillData(), normalizePasskeyMetadata() (+45 more)

### Community 17 - "AttachmentModule.tsx"
Cohesion: 0.16
Nodes (21): expo-document-picker, @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, Import(), AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes() (+13 more)

### Community 18 - "VaultDataType.ts"
Cohesion: 0.10
Nodes (19): DEMO_MASTER_PASSWORD, demoVault, folders, ValuesListTypeSchema, VaultDataType, VaultDataTypeSchema, VaultEntryTombstone, VaultEntryTombstoneSchema (+11 more)

### Community 19 - "FastAccess.ts"
Cohesion: 0.10
Nodes (41): Fast Access, @tauri-apps/api, FastAccessSessionBridge(), MobileFastAccessOverlay(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT, FAST_ACCESS_READY_EVENT (+33 more)

### Community 20 - "FolderFilter.tsx"
Cohesion: 0.15
Nodes (17): FolderFilter(), Props, styles, HomeFilterMenu(), Props, MetaInformationModule(), MetaInformationModuleType, comparePinnedFirst() (+9 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.09
Nodes (45): @react-native-async-storage/async-storage, ClavisPassHubLoginButton(), calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile() (+37 more)

### Community 23 - "UpdateManager.tsx"
Cohesion: 0.10
Nodes (30): expo-updates, react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck() (+22 more)

### Community 24 - "write.rs"
Cohesion: 0.12
Nodes (31): as_io_error(), BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult, BrowserWriteResultStore, claim_pending_requests(), CLAIM_STALE_AFTER_MS, complete_request() (+23 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "VaultV2.ts"
Cohesion: 0.16
Nodes (26): decryptText(), encryptText(), CryptoProvider, decodeRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey() (+18 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "VaultProvider.tsx"
Cohesion: 0.09
Nodes (33): papaparse, VaultContext, VaultContextType, VaultData, PendingKdbxFile, Props, styles, decrypt() (+25 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (35): getPrimaryPasswordField(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+27 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.06
Nodes (29): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root, Chosen architecture (+21 more)

### Community 32 - "SecurityScreen.tsx"
Cohesion: 0.17
Nodes (14): riskScoreFromCached(), computeSecurityScore(), computeSecurityStats(), SecurityLevel, securityLevelForScore(), SecurityStats, Props, ScoreRing() (+6 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.19
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.05
Nodes (40): auth_reply(), AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system(), authenticate_with_system_impl(), AuthReplyBlock, AuthState, _Block_copy() (+32 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.10
Nodes (41): @expo/vector-icons, LoginStackParamList, Stack, useToken(), OnlineContext, OnlineContextType, Props, useOnline() (+33 more)

### Community 36 - "AnalysisDetailScreen.tsx"
Cohesion: 0.17
Nodes (18): canonicalizeForVariants(), fingerprintPassword(), getPasswordStrengthColor(), AnalysisDetailScreen(), AnalysisDetailScreenProps, analyzeCharacterComposition(), buildStrengthVsRiskExplanation(), buildWhyRisky() (+10 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.09
Nodes (34): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, randState(), SCOPES, ANDROID_AUTH_PROMPT_OPTIONS (+26 more)

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "riskModel.ts"
Cohesion: 0.13
Nodes (24): findSequentialTriples(), hasRepeatedChars(), strengthFromEntropyBits(), CHARSET_SIZES, EntropyOptions, estimateCharsetSize(), hasUnicodeProps, log2() (+16 more)

### Community 40 - "DraggableModulesList.shared.tsx"
Cohesion: 0.13
Nodes (23): dragDropAnimationConfig, DraggableModulesList(), DraggableModulesFooter(), DraggableModulesListProps, draggableModulesListStyles, FooterProps, reorderModules(), DraggableModulesListWeb() (+15 more)

### Community 41 - "PinGeneratorPanel.tsx"
Cohesion: 0.30
Nodes (8): LENGTHS, Props, clampPinLength(), DEFAULT_PIN_LENGTH, generatePin(), isWeakPin(), MAX_PIN_LENGTH, MIN_PIN_LENGTH

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.15
Nodes (22): domain_contains(), FolderRef, match_domain_score(), match_passkeys_for_request(), match_passkeys_for_request_filters_by_allowed_credentials_without_returning_ids(), MatchPasskeysForRequestResult, non_empty_option(), normalize_credential_id() (+14 more)

### Community 44 - "store.ts"
Cohesion: 0.16
Nodes (17): BooleanDef, DataKey, DEVICE_RESET_KEYS, EnumDef, get(), isModulesEnumValue(), JsonDef, listeners (+9 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "getModuleData"
Cohesion: 0.20
Nodes (14): Editor(), native, ValuesTypeSchema, getModuleData(), getCustomField(), getModules(), getTemplate(), modules() (+6 more)

### Community 47 - "useClipboardCopy.ts"
Cohesion: 0.12
Nodes (16): getClipboardText(), setClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText(), clipboardClearScheduler, ClipboardContentKind, clipboardOwnership (+8 more)

### Community 48 - "CardDetailsScreen.tsx"
Cohesion: 0.18
Nodes (21): expo-image, returnToOriginTab(), CardItem(), Props, styles, URLModule(), Props, buildFaviconUrl() (+13 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "ThemeProvider.tsx"
Cohesion: 0.11
Nodes (24): expo-linear-gradient, useDevMode(), Props, ThemeContext, ThemeContextType, AnalysisEntryGradient(), Props, CheckedType (+16 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.19
Nodes (21): addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy(), getConflictCopyBaseId() (+13 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "verifyVaultV1Provider.ts"
Cohesion: 0.18
Nodes (9): libsodium-wrappers-sumo, AAD, DecryptTextResult, getCryptoProvider(), verifyProviderInDev(), td, te, webSodiumProvider (+1 more)

### Community 55 - "domain.ts"
Cohesion: 0.24
Nodes (9): buildEntrySuggestions(), normalizeHost(), normalizeLookupHost(), normalizeRpHost(), safeUrl(), scoreUrlMatch(), searchEntries(), EntrySuggestion (+1 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "App.tsx"
Cohesion: 0.07
Nodes (46): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), MainWindowReadySignal(), withAlpha(), AuthProvider() (+38 more)

### Community 60 - "Login.tsx"
Cohesion: 0.10
Nodes (43): react-native-typewriter, Login(), Props, actionStyle, Props, VaultRecoveryDialog(), Props, styles (+35 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "useVault"
Cohesion: 0.13
Nodes (25): @react-navigation/bottom-tabs, AppTabsParamList, SecurityStackParamList, Stack, useVault(), IdentityEmailLogo(), IdentityEmailLogoProps, styles (+17 more)

### Community 64 - "DeviceStorageClient.ts"
Cohesion: 0.29
Nodes (15): cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey(), isVersionedRecoveryVault() (+7 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "mapKdbxToClavisPass.ts"
Cohesion: 0.15
Nodes (22): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+14 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.06
Nodes (39): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+31 more)

### Community 68 - "bitwarden.ts"
Cohesion: 0.20
Nodes (24): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+16 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "hotkeyRecordingBus.ts"
Cohesion: 0.50
Nodes (4): beginHotkeyRecording(), emit(), Listener, listeners

### Community 72 - "vitest"
Cohesion: 0.23
Nodes (10): react-test-renderer, vitest, verifyKey, Preview(), update, devices, setPlatform(), renderBare() (+2 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.26
Nodes (14): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, getInlineAutofillPreferenceForUrl(), normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore() (+6 more)

### Community 75 - "ToolsScreen.tsx"
Cohesion: 0.25
Nodes (14): OverviewEntry, addTool(), getAvailableTools(), getDefaultEnabledTools(), normalizeEnabledTools(), removeTool(), DEFAULT_ENABLED_TOOLS, isToolKey() (+6 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "hotkeys.ts"
Cohesion: 0.16
Nodes (18): HotkeyRecorderItem(), Props, ACTIONS, BLOCKED_HOTKEYS, DEFAULT_HOTKEYS, getDefaultHotkey(), getDefaultHotkeys(), getHotkeyConflict() (+10 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "Modal"
Cohesion: 0.11
Nodes (28): Props, TokenQRCodeModal(), AddValueModal(), Props, EntryTagsModal(), normalizeTags(), Props, splitKeepingRemainder() (+20 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "analysisEngine.ts"
Cohesion: 0.20
Nodes (11): expo-crypto, AnalysisFlags, AnalysisRef, CachedAnalysisItem, CacheResult, THRESH_BITS, fetchRange(), getPwnedCountForPassword() (+3 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.27
Nodes (8): expo-clipboard, i18next, initI18n(), resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.22
Nodes (7): BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "search_entries_by_domain"
Cohesion: 0.20
Nodes (17): entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), has_passkey(), login_entry(), normalize_domain(), passkey_hosts() (+9 more)

### Community 87 - "ConverterScreen.tsx"
Cohesion: 0.24
Nodes (10): CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64(), fromHex(), utf8Decode() (+2 more)

### Community 88 - "TemplateEnum"
Cohesion: 0.15
Nodes (13): TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 89 - "rnSodiumProvider.ts"
Cohesion: 0.22
Nodes (5): base64-js, react-native-sodium-jsi, rnSodiumProvider, td, te

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.29
Nodes (6): i18n, Important Files, Menus And Dropdowns, Platform Model, Related UI Context, UI Context

### Community 92 - "CreditCardModule.tsx"
Cohesion: 0.13
Nodes (23): @radix-ui/react-popover, CustomFieldInputType, EditCustomFieldModal(), Props, CreditCardModule(), CreditCardState, detectCardBrand(), digitsOnly() (+15 more)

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
Nodes (32): @react-native-assets/slider, PASSPHRASE_WORDS, PanelDivider(), PasswordGeneratorPanel(), Props, styles, clampPassphraseWords(), DEFAULT_PASSPHRASE_OPTIONS (+24 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "HashCalculatorScreen.tsx"
Cohesion: 0.21
Nodes (11): crypto-js, HASH_ALGORITHMS, HashAlgorithm, hashBytes(), HASHERS, HashResult, hashText(), HMACS (+3 more)

### Community 99 - "deriveIdentityClusters.ts"
Cohesion: 0.10
Nodes (25): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+17 more)

### Community 100 - "GoogleDriveClient.ts"
Cohesion: 0.10
Nodes (32): fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), buildMultipartBody(), escapeDriveQueryString(), fetchFile(), fetchUserInfo() (+24 more)

### Community 101 - "SettingsQuickSelect.tsx"
Cohesion: 0.29
Nodes (7): clampWidth(), Props, SettingsQuickSelect(), styles, QuickSelectItem, DraggableHandle(), HandleProps

### Community 102 - "tauri.conf.json"
Cohesion: 0.18
Nodes (10): app, macOSPrivateApi, security, windows, identifier, mainBinaryName, productName, $schema (+2 more)

### Community 103 - "withAndroidApplicationId.js"
Cohesion: 0.20
Nodes (4): fs, path, { withDangerousMod }, { withXcodeProject }

### Community 104 - "build-web-demo.js"
Cohesion: 0.20
Nodes (8): demoDotenvPath, demoEnv, env, fs, path, result, rewriteDemoPublicPaths(), { spawnSync }

### Community 105 - "ProfileMenu.tsx"
Cohesion: 0.09
Nodes (27): Props, ProtectedRoute(), styles, CustomBottomTab(), LeftSideTabBar(), sidebarWidth, styles, getFocusedRouteName() (+19 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "EditHistoryModal.tsx"
Cohesion: 0.16
Nodes (16): ACTION_ICON, Props, styles, Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry() (+8 more)

### Community 108 - "ValueIconsEnum"
Cohesion: 0.14
Nodes (13): ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 109 - "ClavisPass Passkey Management Roadmap"
Cohesion: 0.18
Nodes (10): ClavisPass Passkey Management Roadmap, Core Principles, Phase 0: Architecture Decision, Phase 1: Vault Passkey Module, Phase 3: Import And Export Preparation, Phase 5: Platform Integration, Phase 6: Security, UX, And Verification, Product Scope (+2 more)

### Community 110 - "ref_react"
Cohesion: 0.06
Nodes (27): BrandHeaderProps, InlineNoticeProps, react-native-reanimated, react-native-svg, simple-icons, Props, styles, ExpiryOverviewEntry (+19 more)

### Community 111 - "SettingsScreen.tsx"
Cohesion: 0.05
Nodes (69): Known Custom Screens, Titlebar And Chrome, expo-constants, @gorhom/bottom-sheet, @react-native-masked-view/masked-view, authenticateUser(), invokeTauriSystemAuth(), invokeTauriSystemAuthAvailable() (+61 more)

### Community 112 - "Sync And Storage Context"
Cohesion: 0.25
Nodes (7): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, StoreSchema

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

### Community 118 - "PasswordStrengthLevel"
Cohesion: 0.23
Nodes (9): FilterAnalysisModal(), Props, PasswordStrengthLevel, MEDIUM, STRONG, WEAK, getPasswordStrengthIcon(), Divider() (+1 more)

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "vcardExport.ts"
Cohesion: 0.30
Nodes (11): expo-file-system, expo-sharing, buildFormattedName(), buildVCard(), canExportVCard(), clean(), escapeVCardText(), exportVCard() (+3 more)

### Community 122 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 123 - "CloudProvider.tsx"
Cohesion: 0.19
Nodes (18): CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue, logout() (+10 more)

### Community 124 - "model/types.ts"
Cohesion: 0.13
Nodes (14): Fast Map, RootStackParamList, WalletStackParamList, NavigationWithParent, ParentNavigator, ReturnTab, HomeStack(), SecurityStack() (+6 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "ModulesEnum"
Cohesion: 0.08
Nodes (25): ModulesEnum, ADDRESS, ATTACHMENT, COMPANY, CREDIT_CARD, CUSTOM_FIELD, DIGITAL_CARD, DOCUMENT (+17 more)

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

### Community 137 - "AppChip"
Cohesion: 0.17
Nodes (18): GeneratorModal(), Props, Props, EmailModule(), styles, NoteSelector(), Props, styles (+10 more)

### Community 138 - "DigitalCardModule.tsx"
Cohesion: 0.26
Nodes (9): DigitalCardModule(), DigitalCardModuleProps, isDigitalCardType(), styles, DIGITAL_CARD_TYPES, DigitalCardType, DigitalCardModuleType, DigitalCardModuleTypeSchema (+1 more)

### Community 141 - "useSetting"
Cohesion: 0.09
Nodes (28): expo-notifications, DEFAULT_KEYS, loadSettingWithTimeout(), SettingsContext, SettingsContextValue, SettingsProvider(), SettingsState, useSetting() (+20 more)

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

### Community 174 - "AnalysisScreen.tsx"
Cohesion: 0.17
Nodes (21): useAuthMaster(), useVaultAnalysis(), buildAnalysisCache(), deriveAnalysisPepperFromMaster(), normalize(), filterValuesWithNonEmptySecrets(), AnalysisScreen(), AnalysisScreenProps (+13 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "EditScreen.tsx"
Cohesion: 0.14
Nodes (17): ClearCompletedTasksModal(), Props, ClearModulesModal(), Props, DeleteModuleModal(), Props, DiscardChangesModal(), Props (+9 more)

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "AddModuleModal.tsx"
Cohesion: 0.22
Nodes (9): AddModuleModalCompactFav(), defineModules(), IdsOf, MissingIds, ModuleCategory, ModuleMeta, Props, TinyFilterChip() (+1 more)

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

### Community 184 - "DocumentTypeEnum"
Cohesion: 0.33
Nodes (6): DocumentTypeEnum, BITWARDEN, CHROME, FIREFOX, KDBX, PCLOUD

### Community 185 - "path.rs"
Cohesion: 0.39
Nodes (8): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), write_result_store_path()

### Community 189 - "NoteFullscreenEditor.web.tsx"
Cohesion: 0.33
Nodes (5): @monaco-editor/react, MONACO_LANGUAGE_BY_NOTE_LANGUAGE, NoteFullscreenEditor(), Props, styles

### Community 190 - "AuthProvider.tsx"
Cohesion: 0.21
Nodes (9): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, Props, ScreenLockLogoutController, initScreenLockLogout(), ListenFn (+1 more)

### Community 191 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.38
Nodes (7): Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 192 - "appScheme.test.ts"
Cohesion: 0.36
Nodes (6): getMobileRedirectUri(), getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "Vault Modules Context"
Cohesion: 0.40
Nodes (4): Important Boundaries, Reorder Flows, Vault Modules Context, Verification

### Community 194 - "Website presets"
Cohesion: 0.40
Nodes (4): Applying a preset, Catalog, Verification, Website presets

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "QrGeneratorScreen.tsx"
Cohesion: 0.33
Nodes (7): react-qr-code, buildWifiPayload(), escapeWifiValue(), WIFI_SECURITIES, WifiQrOptions, WifiSecurity, Props

### Community 197 - "tab-context.ts"
Cohesion: 0.60
Nodes (5): getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost(), ActiveDomainContext

### Community 198 - "SettingInfoButton.tsx"
Cohesion: 0.15
Nodes (16): applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider(), useContentProtection(), ContentProtectionSettingsToggle(), Props (+8 more)

### Community 199 - "BrowserWriteKind"
Cohesion: 0.50
Nodes (4): BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser

### Community 201 - "react-native"
Cohesion: 0.08
Nodes (49): Shared Module UI, expo-linking, react-native, react-native-paper, ExpiryPickerModal(), Props, ModuleContainer(), ModuleContainerProps (+41 more)

### Community 202 - "Sync.tsx"
Cohesion: 0.15
Nodes (23): Core Files, Critical Rules, Crypto Context, Current Vault Format, Verification, Implementation Phases, Props, Sync() (+15 more)

### Community 203 - "jwt.ts"
Cohesion: 0.60
Nodes (3): decodeJwt(), decodeSegment(), JwtDecodeResult

### Community 204 - "NoteModule.tsx"
Cohesion: 0.10
Nodes (23): JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview(), parseInline() (+15 more)

### Community 205 - "react-i18next"
Cohesion: 0.18
Nodes (14): react-i18next, EmailAliasPanel(), Props, Props, UsernameGeneratorPanel(), buildPlusAddress(), generateAliasTag(), generateUsername() (+6 more)

### Community 206 - "modulePolicy.ts"
Cohesion: 0.05
Nodes (41): Always Know, ClavisPass Agent Context, Commands, Context Routing, graphify, High-Risk Rules, Core Files, Master Password Lifetime (+33 more)

### Community 207 - "Desktop And Tauri Context"
Cohesion: 0.33
Nodes (5): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Runtime Model, Tauri Responsibilities

### Community 208 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 209 - "expiry.ts"
Cohesion: 0.47
Nodes (4): ExpiryStatus, formatRelative(), getRelativeInfo(), RelativeExpiryInfo

### Community 210 - "pkce.web.ts"
Cohesion: 0.80
Nodes (4): base64Url(), createPkcePair(), randomBytes(), toCodeChallenge()

### Community 211 - "TotpModule.tsx"
Cohesion: 0.16
Nodes (14): otpauth, react-native-circular-progress, AnalysisEntry(), Props, styles, Totp(), TotpModule(), TotpModuleModuleProps (+6 more)

### Community 216 - "ToolReorderRow.tsx"
Cohesion: 0.29
Nodes (9): Props, ToolListItem, ToolReorderRow(), dragDropAnimationConfig, Props, ToolsReorderList(), Props, ToolsReorderList() (+1 more)

### Community 217 - "UI Patterns Context"
Cohesion: 0.25
Nodes (7): Chips, Compact Search Behavior, Content Panels, Current Visual Direction, Headers, UI Patterns Context, Verification

### Community 219 - "Filter.tsx"
Cohesion: 0.29
Nodes (6): FilterItem, FiltersNarrow, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles

### Community 222 - "Screen Standardization Context"
Cohesion: 0.40
Nodes (4): Common Refactor Targets, Files To Check First, Screen Standardization Context, Standard Checklist

## Knowledge Gaps
- **134 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1827 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `getModule.tsx`, `decryptVaultContent.ts`, `package.json`, `KeyGeneratorPanel.tsx`, `AppChip`, `TotpTesterScreen.tsx`, `passwordPolicy.ts`, `VaultDataType.ts`, `FolderFilter.tsx`, `ClavisPassHubClient.ts`, `VaultProvider.tsx`, `SecurityScreen.tsx`, `GoogleDriveLoginButton.tsx`, `riskModel.ts`, `DraggableModulesList.shared.tsx`, `PinGeneratorPanel.tsx`, `withIosGoogleOAuthScheme.js`, `store.ts`, `getModuleData`, `verifyVaultV1Provider.ts`, `domain.ts`, `vite.config.ts`, `App.tsx`, `Login.tsx`, `DeviceStorageClient.ts`, `appScheme.test.ts`, `bitwarden.ts`, `QrGeneratorScreen.tsx`, `Sync.tsx`, `ToolsScreen.tsx`, `jwt.ts`, `react-i18next`, `modulePolicy.ts`, `hotkeys.ts`, `ConverterScreen.tsx`, `PasswordGeneratorPanel.tsx`, `HashCalculatorScreen.tsx`, `deriveIdentityClusters.ts`, `GoogleDriveClient.ts`, `SettingsScreen.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Header` be split into smaller, more focused modules?**
  _Cohesion score 0.05742296918767507 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `Header`, `getModule.tsx`, `KeyGeneratorPanel.tsx`, `ListItem.tsx`, `FastAccessPositionPicker.tsx`, `AppChip`, `DigitalCardModule.tsx`, `TotpTesterScreen.tsx`, `useSetting`, `@react-navigation/native-stack`, `AttachmentModule.tsx`, `FastAccess.ts`, `FolderFilter.tsx`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `VaultProvider.tsx`, `SecurityScreen.tsx`, `LoginScreen.tsx`, `AnalysisDetailScreen.tsx`, `AnalysisScreen.tsx`, `CardDetailsScreen.tsx`, `EditScreen.tsx`, `ThemeProvider.tsx`, `AddModuleModal.tsx`, `App.tsx`, `Login.tsx`, `NoteFullscreenEditor.web.tsx`, `useVault`, `GlobalClipboardSnackbar.tsx`, `QrGeneratorScreen.tsx`, `SettingInfoButton.tsx`, `vitest`, `react-native`, `Sync.tsx`, `ToolsScreen.tsx`, `NoteModule.tsx`, `hotkeys.ts`, `Modal`, `TotpModule.tsx`, `ToolReorderRow.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `HashCalculatorScreen.tsx`, `GoogleDriveClient.ts`, `SettingsQuickSelect.tsx`, `ProfileMenu.tsx`, `EditHistoryModal.tsx`, `ref_react`, `SettingsScreen.tsx`, `PasswordStrengthLevel`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react-native` to `Header`, `package.json`, `useTheme`, `KeyGeneratorPanel.tsx`, `ListItem.tsx`, `FastAccessPositionPicker.tsx`, `AppChip`, `DigitalCardModule.tsx`, `TotpTesterScreen.tsx`, `useSetting`, `@react-navigation/native-stack`, `AttachmentModule.tsx`, `FastAccess.ts`, `FolderFilter.tsx`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `VaultProvider.tsx`, `SecurityScreen.tsx`, `LoginScreen.tsx`, `AnalysisDetailScreen.tsx`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `PinGeneratorPanel.tsx`, `AnalysisScreen.tsx`, `CardDetailsScreen.tsx`, `EditScreen.tsx`, `ThemeProvider.tsx`, `AddModuleModal.tsx`, `App.tsx`, `Login.tsx`, `NoteFullscreenEditor.web.tsx`, `AuthProvider.tsx`, `useVault`, `GlobalClipboardSnackbar.tsx`, `QrGeneratorScreen.tsx`, `SettingInfoButton.tsx`, `Sync.tsx`, `ToolsScreen.tsx`, `NoteModule.tsx`, `hotkeys.ts`, `react-i18next`, `Modal`, `TotpModule.tsx`, `AndroidSpecific.tsx`, `IosSpecific.tsx`, `WebSpecific.tsx`, `ConverterScreen.tsx`, `ToolReorderRow.tsx`, `SearchShortcut.tsx`, `Filter.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `GoogleDriveClient.ts`, `SettingsQuickSelect.tsx`, `ProfileMenu.tsx`, `EditHistoryModal.tsx`, `ref_react`, `SettingsScreen.tsx`, `PasswordStrengthLevel`, `vcardExport.ts`, `container/AnimatedOpacityContainer.tsx`, `CloudProvider.tsx`, `model/types.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `getModule.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.042587680518715004 - nodes in this community are weakly interconnected._