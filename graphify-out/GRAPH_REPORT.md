# Graph Report - ClavisPass  (2026-12-04)

## Corpus Check
- 602 files · ~370,429 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 37 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4075 nodes · 11472 edges · 198 communities (150 shown, 48 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 178 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a1da3f41`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vaultRecovery.ts
- dependencies
- getModule.tsx
- VaultRecoverySetupDialog.tsx
- package.json
- EditScreen.tsx
- CustomTitlebar.tsx
- bitwarden.ts
- HomeScreen.tsx
- AnalysisScreen.tsx
- SearchHeader.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- EditRowControlsContainer.tsx
- background/index.ts
- shared/bridge.ts
- mapKdbxToClavisPass.ts
- VaultDataType.ts
- FastAccess.ts
- mergeVaultData.ts
- expo
- ClavisPassHubClient.ts
- UpdateManager.tsx
- write.rs
- scripts
- CryptoProvider
- manifest.json
- FastAccessPositionPicker.tsx
- forms.ts
- lib.rs
- ClavisPass Native Messaging Bridge
- SettingsScreen.tsx
- ModulesEnum
- commands.rs
- LoginScreen.tsx
- DeviceStorageClient.ts
- CloseBehaviorState
- state.ts
- DraggableModulesList.shared.tsx
- AttachmentModule.tsx
- ClavisPass Passkey Management Roadmap
- host.rs
- vault.rs
- IdentityDetailScreen.tsx
- release.js
- ModulesEnum.ts
- detectTauriEnvironment
- screen_lock.rs
- ClavisPass Website Marketing Brief
- BrowserExtensionsScreen.tsx
- pairing.rs
- appScheme.test.ts
- Idee: Identity als persönlicher Hauptscreen
- Login.tsx
- react-native
- vite.config.ts
- devDependencies
- prepare-msix.js
- ObjcId
- verifyVaultV1Provider.ts
- search_entries_by_domain
- ClavisPass
- AuthProvider.tsx
- AnimatedPressable
- compilerOptions
- mobileUpdater.ts
- webauthn.rs
- NavigationContainer.tsx
- reactNativePaper.tsx
- MainApplication.kt
- Vault V2 Key Envelope Roadmap
- model/types.ts
- Datenschutzerklärung
- autofill-preferences.ts
- VaultV2.test.ts
- Privacy Policy
- protocol.rs
- Nutzungsbedingungen
- vcardExport.ts
- prepare-native-host-sidecar.js
- BrowserBridgeWriteSync.tsx
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- AppChip
- App.tsx
- store.ts
- bridge_commands.rs
- Terms Of Use
- UI Context
- @react-navigation/native-stack
- check-tauri-version-sync.js
- prepare-sodium-16kb.js
- ClavisPass Product Strategy Roadmap
- generatePassword.ts
- bundle
- vitest
- Identity Management Concept
- CloudStorageClient.ts
- SettingsProvider.tsx
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- ref_react
- plugins
- editHistory.ts
- ValueIconsEnum
- AuthReplyBlock
- CardItem.tsx
- VaultV1.ts
- DocumentTypeEnum
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- GoogleDriveLoginButton.tsx
- tsconfig.json
- Store Release Roadmap
- native_host_registration.rs
- logger.ts
- container/AnimatedOpacityContainer.tsx
- domain.ts
- serve-webauthn-test-page.js
- expiry.ts
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- NoteModule.tsx
- serialize
- BridgeStatusBadge.tsx
- Modal
- linux
- asyncStorage.ts
- useTheme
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
- ExpiryNotificationScheduler.tsx
- Firefox Store Release Notes
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- DevicesScreen.tsx
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- Vault Modules Context
- Desktop And Tauri Context
- CLAUDE.md
- .claude/CLAUDE.md
- GlobalClipboardSnackbar.tsx
- GlobalErrorSnackbar.tsx
- dependencies
- Crypto Context
- RemoteFileContent.ts
- digitalCardTheme.ts
- BrandHeader.tsx
- InlineNotice.tsx
- DropdownLayer.web.tsx
- expoVectorIcons.tsx

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 283 edges
2. `react-native` - 190 edges
3. `react-native-paper` - 135 edges
4. `ModulesEnum` - 118 edges
5. `react-i18next` - 107 edges
6. `detectTauriEnvironment()` - 80 edges
7. `AnimatedPressable` - 80 edges
8. `Modal()` - 61 edges
9. `useVault()` - 57 edges
10. `SettingsScreen()` - 57 edges

## Surprising Connections (you probably didn't know these)
- `Implementation` --references--> `AuthProvider()`  [INFERRED]
  README.md → src/app/providers/AuthProvider.tsx
- `Tokens` --references--> `CloudProvider()`  [INFERRED]
  docs/context/sync-storage.md → src/app/providers/CloudProvider.tsx
- `Current Visual Direction` --references--> `ThemeProvider()`  [INFERRED]
  docs/context/ui-patterns.md → src/app/providers/ThemeProvider.tsx
- `Edge verification` --references--> `getStatus()`  [INFERRED]
  docs/browser-extension/native-messaging.md → src/features/vault/utils/expiry.ts
- `Reorder Flows` --references--> `Header()`  [INFERRED]
  docs/context/vault-modules.md → src/shared/components/Header.tsx

## Import Cycles
- None detected.

## Communities (198 total, 48 thin omitted)

### Community 0 - "vaultRecovery.ts"
Cohesion: 0.18
Nodes (22): VaultDataTypeSchema, DecryptVaultContentResult, getCryptoProvider(), VaultV1Schema, decryptVaultV2(), KeyEnvelope, VaultV2, VaultV2Schema (+14 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "getModule.tsx"
Cohesion: 0.04
Nodes (77): zod, AddressModuleType, AddressModuleTypeSchema, regex, CompanyModuleType, CompanyModuleTypeSchema, regex, CreditCardModuleType (+69 more)

### Community 3 - "VaultRecoverySetupDialog.tsx"
Cohesion: 0.25
Nodes (8): Props, styles, VaultRecoverySetupDialog(), Props, QuickSelect(), styles, CopyOptions, useClipboardCopy()

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (77): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+69 more)

### Community 5 - "EditScreen.tsx"
Cohesion: 0.13
Nodes (24): extractFastAccessObject(), ClearCompletedTasksModal(), Props, ClearModulesModal(), Props, DeleteModal(), Props, DeleteModuleModal() (+16 more)

### Community 6 - "CustomTitlebar.tsx"
Cohesion: 0.11
Nodes (21): MainWindowReadySignal(), showMainWindow(), StartBehavior, CustomTitlebar(), Props, styles, TitlebarHeight(), WindowControls() (+13 more)

### Community 7 - "bitwarden.ts"
Cohesion: 0.20
Nodes (24): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+16 more)

### Community 8 - "HomeScreen.tsx"
Cohesion: 0.06
Nodes (37): @expo/vector-icons, @gorhom/bottom-sheet, @react-navigation/bottom-tabs, CustomBottomTab(), getActiveRouteName(), getActiveRouteName(), LeftSideTabBar(), sidebarWidth (+29 more)

### Community 9 - "AnalysisScreen.tsx"
Cohesion: 0.05
Nodes (77): expo-crypto, expo-linear-gradient, @react-native-masked-view/masked-view, useAuthMaster(), FiltersNarrow, FilterAnalysisModal(), Props, AnalysisFlags (+69 more)

### Community 10 - "SearchHeader.tsx"
Cohesion: 0.10
Nodes (16): Common Refactor Targets, Files To Check First, Screen Standardization Context, Standard Checklist, Chips, Compact Search Behavior, Content Panels, Current Visual Direction (+8 more)

### Community 11 - "content/index.ts"
Cohesion: 0.08
Nodes (53): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+45 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (51): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost() (+43 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.07
Nodes (40): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+32 more)

### Community 14 - "EditRowControlsContainer.tsx"
Cohesion: 0.11
Nodes (16): Item Surfaces, Shared Module UI, otpauth, react-native-gesture-handler, Pattern(), Props, EditRowControlsContainer(), EditRowControlsContainerProps (+8 more)

### Community 15 - "background/index.ts"
Cohesion: 0.09
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.07
Nodes (49): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizePasskeyMetadata(), normalizePasskeyRequestCandidates() (+41 more)

### Community 17 - "mapKdbxToClavisPass.ts"
Cohesion: 0.10
Nodes (28): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+20 more)

### Community 18 - "VaultDataType.ts"
Cohesion: 0.12
Nodes (18): folder, FolderSchema, ValuesListTypeSchema, VaultDataType, VaultEntryTombstone, VaultEntryTombstoneSchema, VaultDeviceSchema, VaultDeviceType (+10 more)

### Community 19 - "FastAccess.ts"
Cohesion: 0.10
Nodes (36): @tauri-apps/api, invokeTauriSystemAuth(), invokeTauriSystemAuthAvailable(), FastAccessSessionBridge(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT, FAST_ACCESS_READY_EVENT (+28 more)

### Community 20 - "mergeVaultData.ts"
Cohesion: 0.19
Nodes (21): addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy(), getConflictCopyBaseId() (+13 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.10
Nodes (43): calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile(), fetchUserInfo(), getConfiguredHostUrl() (+35 more)

### Community 23 - "UpdateManager.tsx"
Cohesion: 0.22
Nodes (13): expo-updates, react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck() (+5 more)

### Community 24 - "write.rs"
Cohesion: 0.10
Nodes (34): as_io_error(), BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser, BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult (+26 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "CryptoProvider"
Cohesion: 0.21
Nodes (17): CryptoProvider, decodeRecoveryKey(), generateRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey(), decryptVaultV1() (+9 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "FastAccessPositionPicker.tsx"
Cohesion: 0.40
Nodes (5): Corner, CornerOption(), FastAccessPosition, FastAccessPositionPicker(), Props

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (34): setupSavePromptListener(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+26 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.06
Nodes (30): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root, Chosen architecture (+22 more)

### Community 32 - "SettingsScreen.tsx"
Cohesion: 0.09
Nodes (27): Known Custom Screens, expo-linking, simple-icons, @tauri-apps/plugin-shell, useContentProtection(), useDevMode(), isSystemAuthenticationAvailable(), BackupImportButton() (+19 more)

### Community 33 - "ModulesEnum"
Cohesion: 0.07
Nodes (26): ModulesEnum, ADDRESS, ATTACHMENT, COMPANY, CREDIT_CARD, CUSTOM_FIELD, DIGITAL_CARD, DOCUMENT (+18 more)

### Community 34 - "commands.rs"
Cohesion: 0.10
Nodes (10): AUTH_REPLY_SIGNATURE, authenticate_with_system(), BLOCK_HAS_SIGNATURE, CF_UNICODETEXT_FORMAT, get_main_window_hwnd(), LAPOLICY_DEVICE_OWNER_AUTHENTICATION, reset_window_size(), set_content_protection() (+2 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.12
Nodes (34): react-native-svg, useToken(), useOnline(), useSetting(), AnimatedLoginVisual(), Auth(), Props, FirstOpened() (+26 more)

### Community 36 - "DeviceStorageClient.ts"
Cohesion: 0.27
Nodes (16): @react-native-async-storage/async-storage, cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey() (+8 more)

### Community 37 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "DraggableModulesList.shared.tsx"
Cohesion: 0.16
Nodes (20): NativeDragHandleScrollLockProvider(), WebDragHandlePropsProvider(), dragDropAnimationConfig, DraggableModulesList(), DraggableModulesFooter(), DraggableModulesListProps, draggableModulesListStyles, FooterProps (+12 more)

### Community 40 - "AttachmentModule.tsx"
Cohesion: 0.29
Nodes (13): AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes(), getAttachmentIcon(), getFileExtension(), getFileNameFromPath(), getSafeFileName() (+5 more)

### Community 41 - "ClavisPass Passkey Management Roadmap"
Cohesion: 0.18
Nodes (10): ClavisPass Passkey Management Roadmap, Core Principles, Phase 0: Architecture Decision, Phase 1: Vault Passkey Module, Phase 3: Import And Export Preparation, Phase 5: Platform Integration, Phase 6: Security, UX, And Verification, Product Scope (+2 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.15
Nodes (22): domain_contains(), FolderRef, match_domain_score(), match_passkeys_for_request(), match_passkeys_for_request_filters_by_allowed_credentials_without_returning_ids(), MatchPasskeysForRequestResult, non_empty_option(), normalize_credential_id() (+14 more)

### Community 44 - "IdentityDetailScreen.tsx"
Cohesion: 0.19
Nodes (17): IdentityStackParamList, Stack, IdentityEmailLogo(), getDefaultIdentityName(), countIdentityDomains(), IdentitiesScreen(), IdentitiesScreenProps, includesQuery() (+9 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "ModulesEnum.ts"
Cohesion: 0.08
Nodes (35): papaparse, VaultContextType, buildPasswordUseCounts(), deriveIdentityClusters(), entryHasSimplePasswordRisk(), getEntryDomains(), getEntryModuleTypes(), getEntryPasswordValues() (+27 more)

### Community 47 - "detectTauriEnvironment"
Cohesion: 0.11
Nodes (22): applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider(), BrowserBridgeSessionSync(), getClipboardText(), setClipboardText() (+14 more)

### Community 48 - "screen_lock.rs"
Cohesion: 0.14
Nodes (6): CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "BrowserExtensionsScreen.tsx"
Cohesion: 0.16
Nodes (22): BrowserBridgePairingPrompt(), actOnBrowserExtensionPairing(), BrowserExtensionPairingChangeListener, buildBrowserClientKey(), listBrowserExtensionPairings(), notifyBrowserExtensionPairingChanges(), PairedClient, pairingChangeListeners (+14 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "appScheme.test.ts"
Cohesion: 0.43
Nodes (5): getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "Login.tsx"
Cohesion: 0.09
Nodes (57): Current Vault Format, Implementation Phases, useAuth(), useVault(), VaultContext, VaultData, Login(), Props (+49 more)

### Community 55 - "react-native"
Cohesion: 0.04
Nodes (50): @monaco-editor/react, react-native, react-native-circular-progress, react-native-paper, DevModeContext, DevModeContextType, Props, Props (+42 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "ObjcId"
Cohesion: 0.23
Nodes (15): authenticate_with_system_impl(), _Block_copy(), _Block_release(), check_system_auth_available(), cstring(), new_la_context(), _NSConcreteStackBlock, objc_class() (+7 more)

### Community 60 - "verifyVaultV1Provider.ts"
Cohesion: 0.18
Nodes (8): base64-js, react-native-sodium-jsi, getCryptoProvider(), rnSodiumProvider, td, te, verifyProviderInDev(), TEST_PAYLOAD

### Community 61 - "search_entries_by_domain"
Cohesion: 0.20
Nodes (17): entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), has_passkey(), login_entry(), normalize_domain(), passkey_hosts() (+9 more)

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "AuthProvider.tsx"
Cohesion: 0.21
Nodes (8): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, Props, ScreenLockLogoutController, ListenFn, ScreenLockPayload

### Community 64 - "AnimatedPressable"
Cohesion: 0.07
Nodes (53): Interaction Polish, IdentityEmailLogoProps, styles, Props, styles, SubItem(), FolderFilter(), Props (+45 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "mobileUpdater.ts"
Cohesion: 0.33
Nodes (9): shouldUseMobileBinaryUpdater(), checkMobileBinaryUpdate(), compareVersions(), getAppVersion(), getManifestDownloadUrl(), getMobileUpdateManifestUrl(), MobileBinaryUpdate, MobileUpdateManifest (+1 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "NavigationContainer.tsx"
Cohesion: 0.17
Nodes (15): ProtectedRoute(), getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, LoginStack(), TabNavigator(), suppressNextSystemAuthAutoUnlock(), subscribeHotkeyRecording() (+7 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.06
Nodes (30): Always Know, ClavisPass Agent Context, Context Routing, Fast Map, graphify, High-Risk Rules, Core Files, Master Password Lifetime (+22 more)

### Community 72 - "model/types.ts"
Cohesion: 0.07
Nodes (30): AddTriggerStackParamList, AnalysisStackParamList, AppTabsParamList, LoginStackParamList, LogoutStackParamList, RootStackParamList, SettingsStackParamList, AddTriggerStack() (+22 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.27
Nodes (12): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore(), updateAutofillPolicyForHost() (+4 more)

### Community 75 - "VaultV2.test.ts"
Cohesion: 0.18
Nodes (9): libsodium-wrappers-sumo, td, te, webSodiumProvider, makeV2KeywrapAadBytes(), makeV2PayloadAadBytes(), te, V2_KEYWRAP_AAD_OBJECT (+1 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "vcardExport.ts"
Cohesion: 0.30
Nodes (11): expo-file-system, expo-sharing, buildFormattedName(), buildVCard(), canExportVCard(), clean(), escapeVCardText(), exportVCard() (+3 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "BrowserBridgeWriteSync.tsx"
Cohesion: 0.15
Nodes (19): applyUpdateToEntry(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText(), pickFolder() (+11 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.14
Nodes (16): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), write_result_store_path() (+8 more)

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "AppChip"
Cohesion: 0.12
Nodes (19): Props, styles, QuickSelectItem, AddModuleModalCompactFav(), defineModules(), IdsOf, MissingIds, ModuleCategory (+11 more)

### Community 87 - "App.tsx"
Cohesion: 0.10
Nodes (32): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), withAlpha(), DevModeProvider(), OnlineProvider() (+24 more)

### Community 88 - "store.ts"
Cohesion: 0.06
Nodes (50): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, HotkeyRecorderItem(), Props (+42 more)

### Community 89 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.25
Nodes (7): i18n, Important Files, Menus And Dropdowns, Platform Model, Related UI Context, Titlebar And Chrome, UI Context

### Community 92 - "@react-navigation/native-stack"
Cohesion: 0.08
Nodes (52): expo-camera, expo-image, @hello-pangea/dnd, react-native-draggable-flatlist, @react-navigation/native, @react-navigation/native-stack, HomeStackParamList, Stack (+44 more)

### Community 93 - "check-tauri-version-sync.js"
Cohesion: 0.24
Nodes (11): collectMismatches(), fs, getMajorMinor(), getNpmLockVersion(), mismatches, parseCargoLockVersions(), path, readJson() (+3 more)

### Community 94 - "prepare-sodium-16kb.js"
Cohesion: 0.15
Nodes (12): download(), findEndOfCentralDirectory(), fs, https, main(), os, path, readZipEntries() (+4 more)

### Community 95 - "ClavisPass Product Strategy Roadmap"
Cohesion: 0.11
Nodes (17): 1. Browser Extension Polish, 2. Passkeys, 3. Emergency Access / Trusted Contact, 4. Optional Web App, 5. Separate Secrets Sharing SaaS, Bitwarden Gaps To Treat As Strategic, ClavisPass Personal, ClavisPass Product Strategy Roadmap (+9 more)

### Community 96 - "generatePassword.ts"
Cohesion: 0.29
Nodes (5): generatePassword(), LOWERCASE_CHAR_CODES, NUMBER_CHAR_CODES, SYMBOL_CHAR_CODES, UPPERCASE_CHAR_CODES

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "vitest"
Cohesion: 0.08
Nodes (39): react-test-renderer, vitest, verifyKey, Editor(), native, update, TemplateEnum, BANK_ACCOUNT (+31 more)

### Community 99 - "Identity Management Concept"
Cohesion: 0.13
Nodes (14): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+6 more)

### Community 100 - "CloudStorageClient.ts"
Cohesion: 0.09
Nodes (39): @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, Import(), Props, UserInfoProps, saveDesktopAttachment(), assertUnchangedVault(), pendingVaultOperation (+31 more)

### Community 101 - "SettingsProvider.tsx"
Cohesion: 0.11
Nodes (20): DEFAULT_KEYS, loadSettingWithTimeout(), SettingsContext, SettingsContextValue, SettingsState, AppearanceSettingsSection(), Props, DarkModeSwitch() (+12 more)

### Community 102 - "tauri.conf.json"
Cohesion: 0.18
Nodes (10): app, macOSPrivateApi, security, windows, identifier, mainBinaryName, productName, $schema (+2 more)

### Community 103 - "withAndroidApplicationId.js"
Cohesion: 0.20
Nodes (4): fs, path, { withDangerousMod }, { withXcodeProject }

### Community 104 - "build-web-demo.js"
Cohesion: 0.20
Nodes (8): demoDotenvPath, demoEnv, env, fs, path, result, rewriteDemoPublicPaths(), { spawnSync }

### Community 105 - "ref_react"
Cohesion: 0.06
Nodes (45): react-native-reanimated, Props, styles, FilterItem, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles (+37 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "editHistory.ts"
Cohesion: 0.21
Nodes (13): Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry(), EditHistoryActionType, EditHistoryMeta, EditSessionLogEntry (+5 more)

### Community 108 - "ValueIconsEnum"
Cohesion: 0.14
Nodes (13): ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 109 - "AuthReplyBlock"
Cohesion: 0.25
Nodes (5): auth_reply(), AUTH_REPLY_DESCRIPTOR, AuthReplyBlock, AuthState, BlockDescriptor

### Community 110 - "CardItem.tsx"
Cohesion: 0.29
Nodes (6): @kichiyaki/react-native-barcode-generator, react-qr-code, Props, styles, DIGITAL_CARD_TYPES, DigitalCardType

### Community 111 - "VaultV1.ts"
Cohesion: 0.33
Nodes (5): makeV1AadBytes(), te, V1_AAD_OBJECT, assertPositiveSafeInteger(), VaultV1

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
Cohesion: 0.08
Nodes (39): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, getMobileRedirectUri(), randState(), SCOPES (+31 more)

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "native_host_registration.rs"
Cohesion: 0.19
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 122 - "logger.ts"
Cohesion: 0.14
Nodes (21): CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue, OnlineContext (+13 more)

### Community 123 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 124 - "domain.ts"
Cohesion: 0.24
Nodes (10): buildEntrySuggestions(), normalizeHost(), normalizeLookupHost(), normalizeRpHost(), safeUrl(), scoreUrlMatch(), searchEntries(), validateWebAuthnRpId() (+2 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "expiry.ts"
Cohesion: 0.47
Nodes (4): ExpiryStatus, formatRelative(), getRelativeInfo(), RelativeExpiryInfo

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
Cohesion: 0.11
Nodes (22): JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview(), parseInline() (+14 more)

### Community 141 - "Modal"
Cohesion: 0.06
Nodes (55): @react-native-assets/slider, actionStyle, Props, Props, TokenQRCodeModal(), Props, SettingInfoButton(), styles (+47 more)

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "useTheme"
Cohesion: 0.07
Nodes (69): react-i18next, useTheme(), MobileFastAccessOverlay(), FastAccessType, FastAccessTypeSchema, subscribeMobileFastAccess(), PasswordGeneratorModal(), ModuleContainer() (+61 more)

### Community 171 - "withIosGoogleOAuthScheme.js"
Cohesion: 0.43
Nodes (5): ensureUrlScheme(), normalizeClientId(), {
  ensureUrlScheme,
  toReverseClientIdScheme,
}, toReverseClientIdScheme(), { withInfoPlist }

### Community 172 - "browser-extension/package.json"
Cohesion: 0.17
Nodes (11): react, react-dom, tldts, @types/react, @types/react-dom, typescript, name, private (+3 more)

### Community 174 - "ExpiryNotificationScheduler.tsx"
Cohesion: 0.39
Nodes (7): expo-notifications, buildPendingExpiryReminders(), cancelScheduledExpiryReminders(), configureNotificationHandler(), ExpiryNotificationScheduler(), getReminderDate(), PendingExpiryReminder

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "DevicesScreen.tsx"
Cohesion: 0.17
Nodes (16): daysBetween(), DEFAULT_DEVICE_UI_POLICY, deriveDeviceUiStatus(), DeviceUiPolicy, DeviceUiStatus, earliestIso(), hasSameDeviceIdentity(), normalizeDeviceIdentityPart() (+8 more)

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

### Community 184 - "Vault Modules Context"
Cohesion: 0.40
Nodes (4): Important Boundaries, Reorder Flows, Vault Modules Context, Verification

### Community 185 - "Desktop And Tauri Context"
Cohesion: 0.29
Nodes (6): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Fast Access, Runtime Model, Tauri Responsibilities

### Community 189 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.20
Nodes (9): clipboardClearScheduler, Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, ClipboardLifecycleCleanup(), GlobalClipboardSnackbar() (+1 more)

### Community 192 - "GlobalErrorSnackbar.tsx"
Cohesion: 0.53
Nodes (4): subscribeGlobalError(), unsubscribeGlobalError(), GlobalErrorPayload, GlobalErrorSnackbar()

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 197 - "Crypto Context"
Cohesion: 0.40
Nodes (4): Core Files, Critical Rules, Crypto Context, Verification

### Community 201 - "digitalCardTheme.ts"
Cohesion: 0.19
Nodes (17): Applying a preset, Catalog, Verification, Website presets, CardItem(), buildFaviconUrl(), DigitalCardPalette, extractUrlFromEntry() (+9 more)

## Knowledge Gaps
- **132 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+127 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1731 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `vaultRecovery.ts`, `package.json`, `bitwarden.ts`, `HomeScreen.tsx`, `VaultDataType.ts`, `ClavisPassHubClient.ts`, `DeviceStorageClient.ts`, `DraggableModulesList.shared.tsx`, `withIosGoogleOAuthScheme.js`, `ModulesEnum.ts`, `DevicesScreen.tsx`, `appScheme.test.ts`, `vite.config.ts`, `model/types.ts`, `VaultV2.test.ts`, `BrowserBridgeWriteSync.tsx`, `App.tsx`, `store.ts`, `generatePassword.ts`, `CloudStorageClient.ts`, `GoogleDriveLoginButton.tsx`, `domain.ts`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _132 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `getModule.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04492670854749667 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react-native` to `VaultRecoverySetupDialog.tsx`, `package.json`, `EditScreen.tsx`, `CustomTitlebar.tsx`, `HomeScreen.tsx`, `AnalysisScreen.tsx`, `NoteModule.tsx`, `SearchHeader.tsx`, `Modal`, `EditRowControlsContainer.tsx`, `useTheme`, `FastAccess.ts`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `FastAccessPositionPicker.tsx`, `SettingsScreen.tsx`, `LoginScreen.tsx`, `DraggableModulesList.shared.tsx`, `AttachmentModule.tsx`, `IdentityDetailScreen.tsx`, `ModulesEnum.ts`, `detectTauriEnvironment`, `ExpiryNotificationScheduler.tsx`, `BrowserExtensionsScreen.tsx`, `DevicesScreen.tsx`, `Login.tsx`, `GlobalClipboardSnackbar.tsx`, `AuthProvider.tsx`, `AnimatedPressable`, `GlobalErrorSnackbar.tsx`, `mobileUpdater.ts`, `NavigationContainer.tsx`, `model/types.ts`, `vcardExport.ts`, `AppChip`, `App.tsx`, `store.ts`, `@react-navigation/native-stack`, `ref_react`, `CardItem.tsx`, `GoogleDriveLoginButton.tsx`, `logger.ts`, `container/AnimatedOpacityContainer.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.02564102564102564 - nodes in this community are weakly interconnected._