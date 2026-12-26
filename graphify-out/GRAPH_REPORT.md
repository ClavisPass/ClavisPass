# Graph Report - ClavisPass  (2026-12-26)

## Corpus Check
- 634 files · ~384,068 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4245 nodes · 12175 edges · 201 communities (153 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 182 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `038a7f4e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AnalysisScreen.tsx
- dependencies
- ModulesType.ts
- vaultRecovery.ts
- package.json
- AnalysisDetailScreen.tsx
- CloudProvider.tsx
- ModulesEnum
- SettingsScreen.tsx
- ProfileMenu.tsx
- TotpModule.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- TotpTesterScreen.tsx
- background/index.ts
- shared/bridge.ts
- AttachmentModule.tsx
- ref_react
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
- DeviceStorageClient.ts
- native_host_registration.rs
- commands.rs
- LoginScreen.tsx
- VaultDataType.ts
- GoogleDriveLoginButton.tsx
- state.ts
- DraggableModulesList.shared.tsx
- riskModel.ts
- useSetting
- host.rs
- vault.rs
- store.ts
- release.js
- getModuleData
- useClipboardCopy.ts
- ValuesType.ts
- ClavisPass Website Marketing Brief
- ThemeProvider.tsx
- pairing.rs
- mergeVaultData.ts
- Idee: Identity als persönlicher Hauptscreen
- vaultDevices.ts
- domain.ts
- vite.config.ts
- devDependencies
- prepare-msix.js
- AuthProvider.tsx
- Login.tsx
- protocol.rs
- ClavisPass
- Import.tsx
- ListItem.tsx
- compilerOptions
- container/AnimatedOpacityContainer.tsx
- webauthn.rs
- VaultV1.ts
- reactNativePaper.tsx
- MainApplication.kt
- Vault V2 Key Envelope Roadmap
- AnalysisScreen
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
- App.tsx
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
- FilterAnalysisModal.tsx
- deriveIdentityClusters.ts
- CloudStorageClient.ts
- vaultIdentity.ts
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- react-i18next
- plugins
- editHistory.ts
- AddValueModal.tsx
- screen_lock.rs
- expoVectorIcons.tsx
- isTauri.ts
- HomeScreen.tsx
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- tsconfig.json
- Store Release Roadmap
- mobileUpdater.ts
- ScanScreen.tsx
- AnimatedLogo.tsx
- modulePolicy.ts
- serve-webauthn-test-page.js
- getModule.tsx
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
- CachedAnalysisItem.ts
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
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- VaultRecoveryDialog.tsx
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- path.rs
- CLAUDE.md
- .claude/CLAUDE.md
- WindowDragRegion.test.tsx
- analysisEngine.ts
- ClavisPass Agent Context
- appScheme.test.ts
- Security And Vault Context
- ClavisPass Project Context
- dependencies
- AppHandle
- Crypto Context
- UI Patterns Context
- RemoteFileContent.ts
- ModulesEnum.ts
- VaultProvider
- showMainWindow
- AuthState

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 313 edges
2. `react-native` - 206 edges
3. `react-native-paper` - 143 edges
4. `react-i18next` - 120 edges
5. `ModulesEnum` - 119 edges
6. `detectTauriEnvironment()` - 80 edges
7. `AnimatedPressable` - 80 edges
8. `Modal()` - 63 edges
9. `SettingsScreen()` - 60 edges
10. `useVault()` - 59 edges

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

## Communities (201 total, 48 thin omitted)

### Community 0 - "AnalysisScreen.tsx"
Cohesion: 0.05
Nodes (89): Standard Screen Structure, expo-camera, @hello-pangea/dnd, react-native-draggable-flatlist, @react-navigation/native, @react-navigation/native-stack, HomeStackParamList, RootStackParamList (+81 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesType.ts"
Cohesion: 0.04
Nodes (65): zod, AddressModuleType, AddressModuleTypeSchema, regex, AttachmentFileSchema, AttachmentModuleType, AttachmentModuleTypeSchema, CompanyModuleType (+57 more)

### Community 3 - "vaultRecovery.ts"
Cohesion: 0.17
Nodes (22): getEmptyData(), DecryptVaultContentResult, getCryptoProvider(), webSodiumProvider, generateRecoveryKey(), VaultV1Schema, VaultV2, VaultV2Schema (+14 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (74): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+66 more)

### Community 5 - "AnalysisDetailScreen.tsx"
Cohesion: 0.17
Nodes (18): useAuthMaster(), deriveAnalysisPepperFromMaster(), getPasswordStrengthColor(), AnalysisDetailScreen(), AnalysisDetailScreenProps, analyzeCharacterComposition(), buildStrengthVsRiskExplanation(), buildWhyRisky() (+10 more)

### Community 6 - "CloudProvider.tsx"
Cohesion: 0.23
Nodes (16): CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue, isUsingAuthentication() (+8 more)

### Community 7 - "ModulesEnum"
Cohesion: 0.07
Nodes (29): payload, PasskeyModuleType, PasskeyModuleTypeSchema, regex, ModulesEnum, ADDRESS, ATTACHMENT, COMPANY (+21 more)

### Community 8 - "SettingsScreen.tsx"
Cohesion: 0.07
Nodes (41): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, Standard Checklist, Titlebar And Chrome, expo-constants, react-native-vector-icons (+33 more)

### Community 9 - "ProfileMenu.tsx"
Cohesion: 0.07
Nodes (38): @expo/vector-icons, @react-navigation/bottom-tabs, Props, ProtectedRoute(), styles, CustomBottomTab(), LeftSideTabBar(), sidebarWidth (+30 more)

### Community 10 - "TotpModule.tsx"
Cohesion: 0.20
Nodes (11): otpauth, styles, Totp(), TotpModule(), TotpModuleModuleProps, regex, TotpModuleType, TotpModuleTypeSchema (+3 more)

### Community 11 - "content/index.ts"
Cohesion: 0.08
Nodes (49): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+41 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (51): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost() (+43 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (43): registerContentFrame(), setupSavePromptListener(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution() (+35 more)

### Community 14 - "TotpTesterScreen.tsx"
Cohesion: 0.06
Nodes (47): RFC-6238, crypto-js, ToolsStackParamList, Stack, ToolChipRow(), ToolInput(), ToolOutput(), CONVERT_FORMATS (+39 more)

### Community 15 - "background/index.ts"
Cohesion: 0.10
Nodes (51): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+43 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.07
Nodes (51): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizeFillData(), normalizePasskeyMetadata() (+43 more)

### Community 17 - "AttachmentModule.tsx"
Cohesion: 0.05
Nodes (74): expo-file-system, expo-sharing, kdbxweb, addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules() (+66 more)

### Community 18 - "ref_react"
Cohesion: 0.04
Nodes (66): react-native, react-native-reanimated, FilterItem, FiltersNarrow, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles (+58 more)

### Community 19 - "detectTauriEnvironment"
Cohesion: 0.10
Nodes (46): @tauri-apps/api, invokeTauriSystemAuth(), invokeTauriSystemAuthAvailable(), FastAccessSessionBridge(), MobileFastAccessOverlay(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT (+38 more)

### Community 20 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.10
Nodes (43): calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile(), fetchUserInfo(), getConfiguredHostUrl() (+35 more)

### Community 23 - "UpdateManager.tsx"
Cohesion: 0.20
Nodes (13): expo-updates, react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck() (+5 more)

### Community 24 - "write.rs"
Cohesion: 0.10
Nodes (35): as_io_error(), BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser, BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult (+27 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "VaultV2.ts"
Cohesion: 0.15
Nodes (24): CryptoProvider, decodeRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey(), assertPositiveSafeInteger(), decryptVaultV1() (+16 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "vitest"
Cohesion: 0.24
Nodes (9): react-test-renderer, vitest, verifyKey, folder, update, devices, setPlatform(), renderWithAppProviders() (+1 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (35): getPrimaryPasswordField(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+27 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.06
Nodes (29): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root, Chosen architecture (+21 more)

### Community 32 - "DeviceStorageClient.ts"
Cohesion: 0.29
Nodes (15): cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey(), isVersionedRecoveryVault() (+7 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.18
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.09
Nodes (23): auth_reply(), AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system_impl(), AuthReplyBlock, _Block_copy(), BLOCK_HAS_SIGNATURE, _Block_release() (+15 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.11
Nodes (41): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, useToken(), OnlineContext, OnlineContextType, Props (+33 more)

### Community 36 - "VaultDataType.ts"
Cohesion: 0.16
Nodes (13): FolderSchema, ValuesListTypeSchema, VaultDataType, VaultDataTypeSchema, VaultEntryTombstone, VaultEntryTombstoneSchema, VaultDeviceSchema, VaultDeviceType (+5 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.10
Nodes (37): ANDROID_AUTH_PROMPT_OPTIONS, DESKTOP_OAUTH_PORTS, getMobileRedirectUri(), GoogleDriveLoginButtonContent(), randState(), readTokenResponse(), SCOPES, base64Url() (+29 more)

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "DraggableModulesList.shared.tsx"
Cohesion: 0.11
Nodes (28): Important Boundaries, Reorder Flows, Shared Module UI, Vault Modules Context, Verification, NativeDragHandleScrollLockProvider(), WebDragHandlePropsProvider(), dragDropAnimationConfig (+20 more)

### Community 40 - "riskModel.ts"
Cohesion: 0.33
Nodes (8): findSequentialTriples(), hasRepeatedChars(), evaluatePasswordForDetail(), IssueKey, riskScoreFromCached(), Severity, severityForRiskScore(), WEIGHTS

### Community 41 - "useSetting"
Cohesion: 0.09
Nodes (26): expo-notifications, DEFAULT_KEYS, loadSettingWithTimeout(), SettingsContext, SettingsContextValue, SettingsState, useSetting(), AppearanceSettingsSection() (+18 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.11
Nodes (39): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+31 more)

### Community 44 - "store.ts"
Cohesion: 0.07
Nodes (41): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, @react-native-async-storage/async-storage, ACTIONS (+33 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "getModuleData"
Cohesion: 0.20
Nodes (15): Editor(), native, ValuesTypeSchema, getModuleData(), getCustomField(), getModules(), getTemplate(), modules() (+7 more)

### Community 47 - "useClipboardCopy.ts"
Cohesion: 0.13
Nodes (11): setClipboardText(), clipboardClearScheduler, ClipboardContentKind, clipboardOwnership, fingerprintValue(), OwnedClipboardRecord, TrackClipboardCopyOptions, copyWithAutoClear() (+3 more)

### Community 48 - "ValuesType.ts"
Cohesion: 0.07
Nodes (44): Item Surfaces, expo-image, @kichiyaki/react-native-barcode-generator, papaparse, react-qr-code, NavigationWithParent, ParentNavigator, ReturnTab (+36 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "ThemeProvider.tsx"
Cohesion: 0.06
Nodes (44): expo-linear-gradient, react-native-circular-progress, react-native-gesture-handler, react-native-paper, Props, ThemeContext, ThemeContextType, AnalysisEntry() (+36 more)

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
Cohesion: 0.24
Nodes (9): buildEntrySuggestions(), normalizeHost(), normalizeLookupHost(), normalizeRpHost(), safeUrl(), scoreUrlMatch(), searchEntries(), EntrySuggestion (+1 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "AuthProvider.tsx"
Cohesion: 0.10
Nodes (21): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, AuthProvider(), Props, ScreenLockLogoutController, initScreenLockLogout() (+13 more)

### Community 60 - "Login.tsx"
Cohesion: 0.11
Nodes (50): Current Vault Format, Implementation Phases, useAuth(), useVault(), VaultContext, VaultData, Login(), Props (+42 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "Import.tsx"
Cohesion: 0.17
Nodes (11): expo-document-picker, VaultContextType, DocumentTypeEnum, BITWARDEN, CHROME, FIREFOX, KDBX, PCLOUD (+3 more)

### Community 64 - "ListItem.tsx"
Cohesion: 0.07
Nodes (48): extractFastAccessObject(), IdentityEmailLogoProps, styles, Props, styles, SubItem(), FolderFilter(), Props (+40 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "VaultV1.ts"
Cohesion: 0.38
Nodes (4): makeV1AadBytes(), te, V1_AAD_OBJECT, VaultV1

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.20
Nodes (9): Current V1 Behavior, Envelope Design Notes, Goal, Master Password Change, Migration Strategy, Non-Goals, Testing Plan, V2 Behavior (+1 more)

### Community 72 - "AnalysisScreen"
Cohesion: 0.28
Nodes (9): AnalysisScreen(), filterValuesWithNonEmptySecrets(), getItemRisk(), matchesQualityBucket(), matchesRiskBucket(), riskProgress(), sortByRiskThenTitle(), sortByStrengthThenTitle() (+1 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.26
Nodes (14): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, getInlineAutofillPreferenceForUrl(), normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore() (+6 more)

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
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.24
Nodes (8): session_store_path(), BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 87 - "App.tsx"
Cohesion: 0.07
Nodes (39): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), withAlpha(), expo-screen-capture, applyNativeContentProtection() (+31 more)

### Community 88 - "ClavisPass Passkey Management Roadmap"
Cohesion: 0.18
Nodes (10): ClavisPass Passkey Management Roadmap, Core Principles, Phase 0: Architecture Decision, Phase 1: Vault Passkey Module, Phase 3: Import And Export Preparation, Phase 5: Platform Integration, Phase 6: Security, UX, And Verification, Product Scope (+2 more)

### Community 89 - "verifyVaultV1Provider.ts"
Cohesion: 0.14
Nodes (10): base64-js, react-native-sodium-jsi, getCryptoProvider(), rnSodiumProvider, td, te, verifyProviderInDev(), td (+2 more)

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.25
Nodes (7): i18n, Important Files, Interaction Polish, Menus And Dropdowns, Platform Model, Related UI Context, UI Context

### Community 92 - "CreditCardModule.tsx"
Cohesion: 0.22
Nodes (15): CreditCardModule(), CreditCardState, detectCardBrand(), digitsOnly(), formatCardNumber(), maskCardNumber(), passesLuhn(), CreditCardModuleType (+7 more)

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
Nodes (66): RFC-4648, @react-native-assets/slider, useContentProtection(), ContentProtectionSettingsToggle(), Props, Props, SettingInfo, SettingInfoButton() (+58 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "FilterAnalysisModal.tsx"
Cohesion: 0.27
Nodes (8): FilterAnalysisModal(), Props, PasswordStrengthLevel, MEDIUM, STRONG, WEAK, getPasswordStrengthIcon(), Divider()

### Community 99 - "deriveIdentityClusters.ts"
Cohesion: 0.11
Nodes (25): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+17 more)

### Community 100 - "CloudStorageClient.ts"
Cohesion: 0.09
Nodes (34): @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, Import(), assertUnchangedVault(), pendingVaultOperation, target, v2, v3 (+26 more)

### Community 101 - "vaultIdentity.ts"
Cohesion: 0.29
Nodes (6): createVaultId(), ensureVaultId(), normalizeVaultId(), resolveMergedVaultId(), VaultData, VaultIdentityMismatchError

### Community 102 - "tauri.conf.json"
Cohesion: 0.18
Nodes (10): app, macOSPrivateApi, security, windows, identifier, mainBinaryName, productName, $schema (+2 more)

### Community 103 - "withAndroidApplicationId.js"
Cohesion: 0.20
Nodes (4): fs, path, { withDangerousMod }, { withXcodeProject }

### Community 104 - "build-web-demo.js"
Cohesion: 0.20
Nodes (8): demoDotenvPath, demoEnv, env, fs, path, result, rewriteDemoPublicPaths(), { spawnSync }

### Community 105 - "react-i18next"
Cohesion: 0.05
Nodes (70): react-i18next, Props, styles, VaultRecoverySetupDialog(), Props, AddModuleModalCompactFav(), defineModules(), IdsOf (+62 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "editHistory.ts"
Cohesion: 0.26
Nodes (11): Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry(), EditHistoryMeta, HistoryEntry, HistoryState (+3 more)

### Community 108 - "AddValueModal.tsx"
Cohesion: 0.11
Nodes (18): CategoryItem(), Props, AddValueModal(), Props, ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD (+10 more)

### Community 109 - "screen_lock.rs"
Cohesion: 0.11
Nodes (8): DeviceIdentity, get_device_identity(), CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 111 - "isTauri.ts"
Cohesion: 0.09
Nodes (32): BrowserBridgeSessionSync(), getClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText(), detectBrowserWebEnvironment(), isBrowserWebEnvironment(), isMacWebRuntime() (+24 more)

### Community 112 - "HomeScreen.tsx"
Cohesion: 0.09
Nodes (21): @react-native-masked-view/masked-view, comparePinnedFirst(), isPinnedEntry(), orderPinnedFirst(), sortPinnedFirst(), Handler, handlers, requestHandlers (+13 more)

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

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "mobileUpdater.ts"
Cohesion: 0.33
Nodes (9): shouldUseMobileBinaryUpdater(), checkMobileBinaryUpdate(), compareVersions(), getAppVersion(), getManifestDownloadUrl(), getMobileUpdateManifestUrl(), MobileBinaryUpdate, MobileUpdateManifest (+1 more)

### Community 122 - "ScanScreen.tsx"
Cohesion: 0.21
Nodes (9): LoginStackParamList, Stack, Props, refreshAccessToken(), SessionQrPayload, ScanScreen(), ScanScreenProps, styles (+1 more)

### Community 123 - "AnimatedLogo.tsx"
Cohesion: 0.25
Nodes (5): react-native-svg, AnimatedLogo(), AnimatedRect, styles, Logo()

### Community 124 - "modulePolicy.ts"
Cohesion: 0.17
Nodes (13): buildEntryMeta(), EntryMeta, firstModule(), firstValue(), getSecretFor(), isManagedModule(), MANAGED_MODULE_VALUES, ManagedModules (+5 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "getModule.tsx"
Cohesion: 0.09
Nodes (41): ModuleContainer(), AddressModule(), CompanyModule(), CustomFieldModule(), DocumentModule(), EmailModule(), KeyModule(), NoteMarkdownPreview() (+33 more)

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
Cohesion: 0.05
Nodes (70): @gorhom/bottom-sheet, @monaco-editor/react, useTheme(), BrowserBridgePairingPrompt(), PairingAction, PromptButton(), styles, Corner (+62 more)

### Community 138 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.38
Nodes (7): Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 141 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "CachedAnalysisItem.ts"
Cohesion: 0.36
Nodes (4): AnalysisFlags, AnalysisRef, CachedAnalysisItem, CacheResult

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

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "VaultRecoveryDialog.tsx"
Cohesion: 0.18
Nodes (15): strengthFromEntropyBits(), CHARSET_SIZES, EntropyOptions, estimateCharsetSize(), hasUnicodeProps, log2(), passwordEntropy(), passwordEntropyBits() (+7 more)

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

### Community 185 - "path.rs"
Cohesion: 0.43
Nodes (7): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), write_request_store_path(), write_result_store_path()

### Community 190 - "analysisEngine.ts"
Cohesion: 0.27
Nodes (11): expo-crypto, buildAnalysisCache(), canonicalizeForVariants(), fingerprintPassword(), normalize(), THRESH_BITS, fetchRange(), getPwnedCountForPassword() (+3 more)

### Community 191 - "ClavisPass Agent Context"
Cohesion: 0.25
Nodes (7): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, ToolsStack()

### Community 192 - "appScheme.test.ts"
Cohesion: 0.43
Nodes (5): getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "Security And Vault Context"
Cohesion: 0.33
Nodes (5): Core Files, Master Password Lifetime, Module Policy, Security And Vault Context, UI-Safe Metadata

### Community 194 - "ClavisPass Project Context"
Cohesion: 0.33
Nodes (5): ClavisPass Project Context, Context Files, Core Mental Model, First Runtime Files, High-Risk Areas

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "AppHandle"
Cohesion: 0.33
Nodes (6): authenticate_with_system(), get_main_window_hwnd(), reset_window_size(), set_content_protection(), TrayMenuLabels, update_tray_menu()

### Community 197 - "Crypto Context"
Cohesion: 0.40
Nodes (4): Core Files, Critical Rules, Crypto Context, Verification

### Community 199 - "UI Patterns Context"
Cohesion: 0.25
Nodes (7): Chips, Compact Search Behavior, Content Panels, Current Visual Direction, Headers, UI Patterns Context, Verification

### Community 201 - "ModulesEnum.ts"
Cohesion: 0.14
Nodes (21): expo-linking, FastAccessType, FastAccessTypeSchema, ModuleContainerProps, moduleStyles, AddressState, CompanyState, CustomFieldInputType (+13 more)

### Community 202 - "VaultProvider"
Cohesion: 0.50
Nodes (4): High-Risk Rules, Vault Session Boundary, Session Boundary, VaultProvider()

### Community 207 - "showMainWindow"
Cohesion: 0.17
Nodes (9): MainWindowReadySignal(), Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Fast Access, Runtime Model, Tauri Responsibilities, showMainWindow() (+1 more)

## Knowledge Gaps
- **133 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+128 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1774 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `vaultRecovery.ts`, `package.json`, `ModulesEnum`, `TotpTesterScreen.tsx`, `AttachmentModule.tsx`, `ClavisPassHubClient.ts`, `DeviceStorageClient.ts`, `VaultDataType.ts`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `withIosGoogleOAuthScheme.js`, `store.ts`, `getModuleData`, `ValuesType.ts`, `ThemeProvider.tsx`, `vaultDevices.ts`, `domain.ts`, `vite.config.ts`, `WindowDragRegion.test.tsx`, `appScheme.test.ts`, `ModulesEnum.ts`, `App.tsx`, `PasswordGeneratorPanel.tsx`, `CloudStorageClient.ts`, `vaultIdentity.ts`, `HomeScreen.tsx`, `modulePolicy.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _133 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AnalysisScreen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05319776009431182 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `AnalysisScreen.tsx`, `AnalysisDetailScreen.tsx`, `SettingsScreen.tsx`, `ProfileMenu.tsx`, `TotpModule.tsx`, `GlobalClipboardSnackbar.tsx`, `TotpTesterScreen.tsx`, `AttachmentModule.tsx`, `ref_react`, `detectTauriEnvironment`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `LoginScreen.tsx`, `ValuesType.ts`, `ThemeProvider.tsx`, `VaultRecoveryDialog.tsx`, `Login.tsx`, `Import.tsx`, `ListItem.tsx`, `AnalysisScreen`, `ModulesEnum.ts`, `ExpiryModule.tsx`, `App.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `FilterAnalysisModal.tsx`, `CloudStorageClient.ts`, `react-i18next`, `AddValueModal.tsx`, `isTauri.ts`, `HomeScreen.tsx`, `ScanScreen.tsx`, `getModule.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `AnalysisScreen.tsx`, `package.json`, `AnalysisDetailScreen.tsx`, `CloudProvider.tsx`, `SettingsScreen.tsx`, `ProfileMenu.tsx`, `useTheme`, `TotpModule.tsx`, `GlobalClipboardSnackbar.tsx`, `TotpTesterScreen.tsx`, `AttachmentModule.tsx`, `detectTauriEnvironment`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `LoginScreen.tsx`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `useSetting`, `useClipboardCopy.ts`, `ValuesType.ts`, `ThemeProvider.tsx`, `VaultRecoveryDialog.tsx`, `AuthProvider.tsx`, `Login.tsx`, `WindowDragRegion.test.tsx`, `Import.tsx`, `ListItem.tsx`, `container/AnimatedOpacityContainer.tsx`, `ModulesEnum.ts`, `ExpiryModule.tsx`, `App.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `FilterAnalysisModal.tsx`, `CloudStorageClient.ts`, `react-i18next`, `AddValueModal.tsx`, `isTauri.ts`, `HomeScreen.tsx`, `mobileUpdater.ts`, `ScanScreen.tsx`, `AnimatedLogo.tsx`, `getModule.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `ModulesType.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04490777866880513 - nodes in this community are weakly interconnected._