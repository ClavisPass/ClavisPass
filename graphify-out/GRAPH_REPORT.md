# Graph Report - ClavisPass  (2026-12-26)

## Corpus Check
- 634 files · ~383,554 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4243 nodes · 12163 edges · 204 communities (156 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 182 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c16bb4b2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- model/types.ts
- dependencies
- ModulesEnum
- vaultRecovery.ts
- package.json
- AnalysisScreen.tsx
- HashCalculatorScreen.tsx
- bitwarden.ts
- Header
- SettingsScreen.tsx
- useTheme
- content/index.ts
- shared/types.ts
- popup/App.tsx
- TotpTesterScreen.tsx
- background/index.ts
- shared/bridge.ts
- mapKdbxToClavisPass.ts
- react-native-reanimated
- detectTauriEnvironment
- search_entries_by_domain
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
- AnimatedContainer
- native_host_registration.rs
- commands.rs
- LoginScreen.tsx
- DeviceStorageClient.ts
- CloudProvider.tsx
- state.ts
- DraggableModulesList.shared.tsx
- vcardExport.ts
- store.ts
- host.rs
- vault.rs
- hotkeys.ts
- release.js
- getModuleData
- isTauri.ts
- WalletScreen.tsx
- ClavisPass Website Marketing Brief
- ThemeProvider.tsx
- pairing.rs
- mergeVaultData.ts
- Idee: Identity als persönlicher Hauptscreen
- VaultFileOpenHandler.tsx
- domain.ts
- vite.config.ts
- devDependencies
- prepare-msix.js
- logger.ts
- Login.tsx
- IdentityDetailScreen.tsx
- ClavisPass
- AttachmentModule.tsx
- EditScreen.tsx
- compilerOptions
- AttachmentPreviewScreen.native.tsx
- webauthn.rs
- NavigationContainer.tsx
- reactNativePaper.tsx
- MainApplication.kt
- Vault V2 Key Envelope Roadmap
- protocol.rs
- Datenschutzerklärung
- autofill-preferences.ts
- HomeScreen.tsx
- Privacy Policy
- ConverterScreen.tsx
- Nutzungsbedingungen
- TemplateEnum
- prepare-native-host-sidecar.js
- BrowserExtensionsScreen.tsx
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- Sync And Storage Context
- App.tsx
- ClavisPass Passkey Management Roadmap
- rnSodiumProvider.ts
- Terms Of Use
- UI Context
- CreditCardModule.tsx
- check-tauri-version-sync.js
- prepare-sodium-16kb.js
- ClavisPass Product Strategy Roadmap
- PasswordGeneratorPanel.tsx
- bundle
- KeyGeneratorPanel.tsx
- Identity Management Concept
- GoogleDriveClient.ts
- useSetting
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- react-native-paper
- plugins
- WebsitePresetSuggestions.render.test.tsx
- AddValueModal.tsx
- screen_lock.rs
- reservePasskeyAssertion.ts
- distribution.ts
- ValuesType.ts
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- GoogleDriveLoginButton.tsx
- tsconfig.json
- Store Release Roadmap
- mobileUpdater.ts
- QrGeneratorScreen.tsx
- ref_react
- VaultProvider.tsx
- serve-webauthn-test-page.js
- errorBus.ts
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- NoteModule.tsx
- GlobalClipboardSnackbar.tsx
- BridgeStatusBadge.tsx
- bridge_commands.rs
- linux
- asyncStorage.ts
- ClavisPass Browser Extension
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
- DocumentTypeEnum
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- Website presets
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- totp.ts
- CLAUDE.md
- .claude/CLAUDE.md
- ClavisPass Agent Context
- appScheme.test.ts
- Security And Vault Context
- ClavisPass Project Context
- dependencies
- Crypto Context
- ContentProtectionProvider.tsx
- AppWithNavigation
- RemoteFileContent.ts
- react-native
- Vault Modules Context
- CustomTitlebar.tsx
- BrandHeader.tsx
- InlineNotice.tsx
- DropdownLayer.web.tsx
- expoVectorIcons.tsx

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 313 edges
2. `react-native` - 206 edges
3. `react-native-paper` - 143 edges
4. `react-i18next` - 120 edges
5. `ModulesEnum` - 119 edges
6. `detectTauriEnvironment()` - 80 edges
7. `AnimatedPressable` - 80 edges
8. `Modal()` - 63 edges
9. `useVault()` - 59 edges
10. `SettingsScreen()` - 59 edges

## Surprising Connections (you probably didn't know these)
- `Master Password Lifetime` --references--> `AuthProvider()`  [INFERRED]
  docs/context/security.md → src/app/providers/AuthProvider.tsx
- `Implementation` --references--> `AuthProvider()`  [INFERRED]
  README.md → src/app/providers/AuthProvider.tsx
- `Tokens` --references--> `CloudProvider()`  [INFERRED]
  docs/context/sync-storage.md → src/app/providers/CloudProvider.tsx
- `High-Risk Rules` --references--> `VaultProvider()`  [INFERRED]
  AGENTS.md → src/app/providers/VaultProvider.tsx
- `Applying a preset` --references--> `buildFaviconUrl()`  [INFERRED]
  docs/website-presets.md → src/features/vault/utils/digitalCardTheme.ts

## Import Cycles
- None detected.

## Communities (204 total, 48 thin omitted)

### Community 0 - "model/types.ts"
Cohesion: 0.05
Nodes (52): Fast Map, expo-camera, @react-navigation/bottom-tabs, @react-navigation/native, @react-navigation/native-stack, LeftSideTabBar(), AppTabsParamList, HomeStackParamList (+44 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesEnum"
Cohesion: 0.03
Nodes (98): zod, AddressModuleType, AddressModuleTypeSchema, regex, CompanyModuleType, CompanyModuleTypeSchema, regex, CreditCardModuleType (+90 more)

### Community 3 - "vaultRecovery.ts"
Cohesion: 0.11
Nodes (35): VaultDataTypeSchema, getEmptyData(), decryptVaultContent(), DecryptVaultContentResult, DEFAULT_ENCRYPT_MODE, EncryptMode, EncryptVaultContentResult, getCryptoProvider() (+27 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (73): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+65 more)

### Community 5 - "AnalysisScreen.tsx"
Cohesion: 0.05
Nodes (71): expo-crypto, @react-native-masked-view/masked-view, useAuthMaster(), FiltersNarrow, FilterAnalysisModal(), Props, AnalysisFlags, AnalysisRef (+63 more)

### Community 6 - "HashCalculatorScreen.tsx"
Cohesion: 0.20
Nodes (12): crypto-js, ToolOutput(), HASH_ALGORITHMS, HashAlgorithm, HASHERS, HashResult, hashText(), HMACS (+4 more)

### Community 7 - "bitwarden.ts"
Cohesion: 0.20
Nodes (24): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+16 more)

### Community 8 - "Header"
Cohesion: 0.10
Nodes (25): Standard Checklist, Headers, Standard Screen Structure, Titlebar And Chrome, isMacWebRuntime(), resolveWindowControlsSide(), WindowControlsSide, WindowControlsStyle (+17 more)

### Community 9 - "SettingsScreen.tsx"
Cohesion: 0.10
Nodes (29): expo-constants, expo-linear-gradient, react-native-vector-icons, simple-icons, useContentProtection(), useDevMode(), useVault(), saveAuthentication() (+21 more)

### Community 10 - "useTheme"
Cohesion: 0.08
Nodes (54): Item Surfaces, Shared Module UI, useTheme(), Pattern(), Props, MobileFastAccessOverlay(), FastAccessType, FastAccessTypeSchema (+46 more)

### Community 11 - "content/index.ts"
Cohesion: 0.09
Nodes (49): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+41 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (50): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost() (+42 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (44): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+36 more)

### Community 14 - "TotpTesterScreen.tsx"
Cohesion: 0.16
Nodes (18): RFC-6238, ChipRowProps, InputProps, OutputProps, ToolChipRow(), ToolInput(), computeTotp(), formatTotpCode() (+10 more)

### Community 15 - "background/index.ts"
Cohesion: 0.09
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.07
Nodes (52): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizePasskeyMetadata(), normalizePasskeyRequestCandidates() (+44 more)

### Community 17 - "mapKdbxToClavisPass.ts"
Cohesion: 0.15
Nodes (22): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+14 more)

### Community 18 - "react-native-reanimated"
Cohesion: 0.05
Nodes (52): @expo/vector-icons, @gorhom/bottom-sheet, react-native-reanimated, CustomBottomTab(), sidebarWidth, styles, ProfileMenu(), Props (+44 more)

### Community 19 - "detectTauriEnvironment"
Cohesion: 0.09
Nodes (47): getCurrentWindowSafe(), @tauri-apps/api, DevModeProvider(), invokeTauriSystemAuth(), invokeTauriSystemAuthAvailable(), BrowserBridgeSessionSync(), FastAccessSessionBridge(), FAST_ACCESS_NOTIFICATION_CATEGORY (+39 more)

### Community 20 - "search_entries_by_domain"
Cohesion: 0.20
Nodes (17): entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), has_passkey(), login_entry(), normalize_domain(), passkey_hosts() (+9 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.09
Nodes (45): expo-linking, ClavisPassHubLoginButton(), calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile() (+37 more)

### Community 23 - "UpdateManager.tsx"
Cohesion: 0.20
Nodes (13): expo-updates, react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck() (+5 more)

### Community 24 - "write.rs"
Cohesion: 0.10
Nodes (36): write_result_store_path(), as_io_error(), BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser, BrowserWriteRequest, BrowserWriteRequestStore (+28 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "CryptoProvider"
Cohesion: 0.11
Nodes (28): libsodium-wrappers-sumo, CryptoProvider, getCryptoProvider(), verifyProviderInDev(), td, te, webSodiumProvider, decodeRecoveryKey() (+20 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "vitest"
Cohesion: 0.27
Nodes (8): react-test-renderer, vitest, verifyKey, update, devices, setPlatform(), renderWithAppProviders(), textContent()

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (34): setupSavePromptListener(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+26 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.08
Nodes (22): Chosen architecture, Chromium and Edge registration, ClavisPass Native Messaging Bridge, Example usage, Expected failure cases, Future hardening, Local development, Managing allowed_origins (+14 more)

### Community 32 - "AnimatedContainer"
Cohesion: 0.13
Nodes (25): @hello-pangea/dnd, react-native-draggable-flatlist, OverviewEntry, Props, Props, ToolScreen(), ModulesType, KeyGeneratorScreen() (+17 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.19
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.05
Nodes (40): auth_reply(), AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system(), authenticate_with_system_impl(), AuthReplyBlock, AuthState, _Block_copy() (+32 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.13
Nodes (35): LoginStackParamList, useToken(), OnlineContext, OnlineContextType, Props, useOnline(), UseOnlineResult, useAccountInfo() (+27 more)

### Community 36 - "DeviceStorageClient.ts"
Cohesion: 0.27
Nodes (16): @react-native-async-storage/async-storage, cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey() (+8 more)

### Community 37 - "CloudProvider.tsx"
Cohesion: 0.19
Nodes (18): CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue, logout() (+10 more)

### Community 38 - "state.ts"
Cohesion: 0.11
Nodes (16): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+8 more)

### Community 39 - "DraggableModulesList.shared.tsx"
Cohesion: 0.16
Nodes (20): NativeDragHandleScrollLockProvider(), WebDragHandlePropsProvider(), dragDropAnimationConfig, DraggableModulesList(), DraggableModulesFooter(), DraggableModulesListProps, draggableModulesListStyles, FooterProps (+12 more)

### Community 40 - "vcardExport.ts"
Cohesion: 0.30
Nodes (11): expo-file-system, expo-sharing, buildFormattedName(), buildVCard(), canExportVCard(), clean(), escapeVCardText(), exportVCard() (+3 more)

### Community 41 - "store.ts"
Cohesion: 0.09
Nodes (28): DEFAULT_KEYS, loadSettingWithTimeout(), SettingsContext, SettingsContextValue, SettingsState, Corner, CornerOption(), FastAccessPosition (+20 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.15
Nodes (22): domain_contains(), FolderRef, match_domain_score(), match_passkeys_for_request(), match_passkeys_for_request_filters_by_allowed_credentials_without_returning_ids(), MatchPasskeysForRequestResult, non_empty_option(), normalize_credential_id() (+14 more)

### Community 44 - "hotkeys.ts"
Cohesion: 0.17
Nodes (13): ACTIONS, BLOCKED_HOTKEYS, DEFAULT_HOTKEYS, getDefaultHotkeys(), HotkeyAction, hotkeyFromKeyboardEvent(), HotkeyPlatform, HotkeySettings (+5 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "getModuleData"
Cohesion: 0.19
Nodes (15): Editor(), native, ValuesTypeSchema, getModuleData(), getCustomField(), getModules(), getTemplate(), modules() (+7 more)

### Community 47 - "isTauri.ts"
Cohesion: 0.11
Nodes (19): getClipboardText(), setClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText(), clipboardClearScheduler, ClipboardContentKind, clipboardOwnership (+11 more)

### Community 48 - "WalletScreen.tsx"
Cohesion: 0.20
Nodes (18): @shopify/flash-list, CardItem(), buildFaviconUrl(), DigitalCardPalette, extractUrlFromEntry(), getHostnameLabel(), getReadableTextColor(), hexToRgb() (+10 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "ThemeProvider.tsx"
Cohesion: 0.08
Nodes (27): react-native-circular-progress, Props, styles, Props, ThemeContext, ThemeContextType, AnalysisEntry(), Props (+19 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.12
Nodes (27): addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy(), getConflictCopyBaseId() (+19 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "VaultFileOpenHandler.tsx"
Cohesion: 0.15
Nodes (20): createVaultDeviceId(), DeviceIdentity, getCurrentVaultDeviceId(), getDeviceDisplayName(), getPlatformString(), normalizeDeviceIdentityPart(), tryGetTauriDeviceIdentity(), daysBetween() (+12 more)

### Community 55 - "domain.ts"
Cohesion: 0.22
Nodes (11): loadPasskeyCandidatesForWebAuthnRequest(), buildEntrySuggestions(), normalizeHost(), normalizeLookupHost(), normalizeRpHost(), safeUrl(), scoreUrlMatch(), searchEntries() (+3 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "logger.ts"
Cohesion: 0.09
Nodes (24): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, Props, useAuth(), ScreenLockLogoutController, ListenFn (+16 more)

### Community 60 - "Login.tsx"
Cohesion: 0.10
Nodes (42): PasswordStrengthLevel, MEDIUM, STRONG, WEAK, passwordEntropy(), Login(), Props, actionStyle (+34 more)

### Community 61 - "IdentityDetailScreen.tsx"
Cohesion: 0.11
Nodes (30): SecurityStackParamList, SecurityStack(), Stack, IdentityEmailLogo(), IdentityEmailLogoProps, styles, buildPasswordUseCounts(), deriveIdentityClusters() (+22 more)

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "AttachmentModule.tsx"
Cohesion: 0.14
Nodes (23): @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, Import(), AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes(), getAttachmentIcon() (+15 more)

### Community 64 - "EditScreen.tsx"
Cohesion: 0.04
Nodes (98): returnToOriginTab(), extractFastAccessObject(), Props, EditRowControlsContainerProps, NativeDragHandleScrollLockContext, WebDragHandlePropsContext, FolderFilter(), Props (+90 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "AttachmentPreviewScreen.native.tsx"
Cohesion: 0.18
Nodes (16): expo-image, react-native-pdf, getAttachmentPreview(), AttachmentPreviewScreen(), AttachmentPreviewScreenProps, getDataUri(), getExtension(), iframeStyle (+8 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "NavigationContainer.tsx"
Cohesion: 0.24
Nodes (10): ProtectedRoute(), getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, LoginStack(), Handler, handlers, requestHandlers (+2 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.18
Nodes (10): Current V1 Behavior, Envelope Design Notes, Goal, Implementation Phases, Master Password Change, Migration Strategy, Non-Goals, Testing Plan (+2 more)

### Community 72 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.28
Nodes (12): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore(), setInlineAutofillDisabledForHost() (+4 more)

### Community 75 - "HomeScreen.tsx"
Cohesion: 0.09
Nodes (29): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, authenticateUser(), isSystemAuthenticationAvailable(), HomeFilterMenu(), ExpiryStatus (+21 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "ConverterScreen.tsx"
Cohesion: 0.24
Nodes (10): CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64(), fromHex(), utf8Decode() (+2 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "TemplateEnum"
Cohesion: 0.15
Nodes (13): TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "BrowserExtensionsScreen.tsx"
Cohesion: 0.11
Nodes (31): SettingsStackParamList, SettingsStack(), Stack, BrowserBridgePairingPrompt(), actOnBrowserExtensionPairing(), BrowserExtensionPairingChangeListener, buildBrowserClientKey(), listBrowserExtensionPairings() (+23 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.16
Nodes (14): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), BridgeSessionSnapshot (+6 more)

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "Sync And Storage Context"
Cohesion: 0.25
Nodes (7): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, StoreSchema

### Community 87 - "App.tsx"
Cohesion: 0.10
Nodes (27): AppShell(), DemoBootstrap(), MainWindowReadySignal(), withAlpha(), AuthProvider(), DevModeContext, DevModeContextType, Props (+19 more)

### Community 88 - "ClavisPass Passkey Management Roadmap"
Cohesion: 0.18
Nodes (10): ClavisPass Passkey Management Roadmap, Core Principles, Phase 0: Architecture Decision, Phase 1: Vault Passkey Module, Phase 3: Import And Export Preparation, Phase 5: Platform Integration, Phase 6: Security, UX, And Verification, Product Scope (+2 more)

### Community 89 - "rnSodiumProvider.ts"
Cohesion: 0.22
Nodes (5): base64-js, react-native-sodium-jsi, rnSodiumProvider, td, te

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
Nodes (34): PASSPHRASE_WORDS, PanelDivider(), PasswordGeneratorPanel(), Props, styles, clampPassphraseWords(), DEFAULT_PASSPHRASE_OPTIONS, estimatePassphraseEntropyBits() (+26 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "KeyGeneratorPanel.tsx"
Cohesion: 0.19
Nodes (21): RFC-4648, @react-native-assets/slider, KeyGeneratorPanel(), PanelDivider(), Props, styles, clampKeyLength(), DEFAULT_KEY_OPTIONS (+13 more)

### Community 99 - "Identity Management Concept"
Cohesion: 0.13
Nodes (14): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+6 more)

### Community 100 - "GoogleDriveClient.ts"
Cohesion: 0.09
Nodes (36): fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), buildMultipartBody(), escapeDriveQueryString(), fetchFile(), fetchUserInfo() (+28 more)

### Community 101 - "useSetting"
Cohesion: 0.14
Nodes (21): expo-notifications, useSetting(), AppearanceSettingsSection(), Props, DarkModeSwitch(), GlassAppearanceSettings(), Preview(), SettingsDropdownItem() (+13 more)

### Community 102 - "tauri.conf.json"
Cohesion: 0.18
Nodes (10): app, macOSPrivateApi, security, windows, identifier, mainBinaryName, productName, $schema (+2 more)

### Community 103 - "withAndroidApplicationId.js"
Cohesion: 0.20
Nodes (4): fs, path, { withDangerousMod }, { withXcodeProject }

### Community 104 - "build-web-demo.js"
Cohesion: 0.20
Nodes (8): demoDotenvPath, demoEnv, env, fs, path, result, rewriteDemoPublicPaths(), { spawnSync }

### Community 105 - "react-native-paper"
Cohesion: 0.05
Nodes (60): react-native-paper, react-qr-code, Props, styles, Props, Props, Props, SettingInfo (+52 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "WebsitePresetSuggestions.render.test.tsx"
Cohesion: 0.23
Nodes (12): Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry(), EditHistoryMeta, HistoryEntry, HistoryState (+4 more)

### Community 108 - "AddValueModal.tsx"
Cohesion: 0.12
Nodes (15): AddValueModal(), Props, ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT (+7 more)

### Community 109 - "screen_lock.rs"
Cohesion: 0.11
Nodes (8): DeviceIdentity, get_device_identity(), CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 110 - "reservePasskeyAssertion.ts"
Cohesion: 0.29
Nodes (7): normalizeCredentialId(), normalizeRpId(), reservePasskeyAssertion(), ReservePasskeyAssertionPayload, payload, validCounter(), PasskeyModuleTypeSchema

### Community 111 - "distribution.ts"
Cohesion: 0.31
Nodes (8): AppDistribution, getAppDistribution(), getMobileDistribution(), isStoreDistribution(), MobileDistribution, readDistributionEnv(), readMobileDistributionEnv(), shouldUseDesktopUpdater()

### Community 112 - "ValuesType.ts"
Cohesion: 0.19
Nodes (12): expo-document-picker, papaparse, PendingKdbxFile, Props, styles, decrypt(), FolderSchema, EntryExternalRefsSchema (+4 more)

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
Cohesion: 0.14
Nodes (25): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, randState(), SCOPES, ANDROID_AUTH_PROMPT_OPTIONS (+17 more)

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "mobileUpdater.ts"
Cohesion: 0.33
Nodes (9): shouldUseMobileBinaryUpdater(), checkMobileBinaryUpdate(), compareVersions(), getAppVersion(), getManifestDownloadUrl(), getMobileUpdateManifestUrl(), MobileBinaryUpdate, MobileUpdateManifest (+1 more)

### Community 122 - "QrGeneratorScreen.tsx"
Cohesion: 0.39
Nodes (6): buildWifiPayload(), escapeWifiValue(), WIFI_SECURITIES, WifiQrOptions, WifiSecurity, Props

### Community 123 - "ref_react"
Cohesion: 0.04
Nodes (31): @kichiyaki/react-native-barcode-generator, @monaco-editor/react, react-native-svg, Props, styles, PairingAction, PromptButton(), styles (+23 more)

### Community 124 - "VaultProvider.tsx"
Cohesion: 0.10
Nodes (26): Vault Session Boundary, Session Boundary, VaultContext, VaultContextType, VaultData, VaultProvider(), VaultDataType, VaultEntryTombstone (+18 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "errorBus.ts"
Cohesion: 0.42
Nodes (6): Listener, listeners, subscribeGlobalError(), unsubscribeGlobalError(), GlobalErrorPayload, GlobalErrorSnackbar()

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
Nodes (26): JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview(), parseInline() (+18 more)

### Community 138 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.38
Nodes (7): Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 141 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "ClavisPass Browser Extension"
Cohesion: 0.29
Nodes (7): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root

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
Cohesion: 0.33
Nodes (11): applyUpdateToEntry(), BrowserBridgeWriteSync(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText() (+3 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "DocumentTypeEnum"
Cohesion: 0.33
Nodes (6): DocumentTypeEnum, BITWARDEN, CHROME, FIREFOX, KDBX, PCLOUD

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "Website presets"
Cohesion: 0.40
Nodes (4): Applying a preset, Catalog, Verification, Website presets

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

### Community 191 - "ClavisPass Agent Context"
Cohesion: 0.29
Nodes (6): Always Know, ClavisPass Agent Context, Commands, Context Routing, graphify, High-Risk Rules

### Community 192 - "appScheme.test.ts"
Cohesion: 0.36
Nodes (6): getMobileRedirectUri(), getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "Security And Vault Context"
Cohesion: 0.33
Nodes (5): Core Files, Master Password Lifetime, Module Policy, Security And Vault Context, UI-Safe Metadata

### Community 194 - "ClavisPass Project Context"
Cohesion: 0.33
Nodes (5): ClavisPass Project Context, Context Files, Core Mental Model, First Runtime Files, High-Risk Areas

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 197 - "Crypto Context"
Cohesion: 0.33
Nodes (5): Core Files, Critical Rules, Crypto Context, Current Vault Format, Verification

### Community 198 - "ContentProtectionProvider.tsx"
Cohesion: 0.32
Nodes (6): expo-screen-capture, applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider()

### Community 199 - "AppWithNavigation"
Cohesion: 0.16
Nodes (14): App(), AppWithNavigation(), Chips, Compact Search Behavior, Content Panels, Current Visual Direction, UI Patterns Context, Verification (+6 more)

### Community 201 - "react-native"
Cohesion: 0.12
Nodes (29): react-i18next, react-native, ModuleContainerProps, moduleStyles, AddressState, CompanyState, CustomFieldInputType, DigitalCardModuleProps (+21 more)

### Community 203 - "Vault Modules Context"
Cohesion: 0.40
Nodes (4): Important Boundaries, Reorder Flows, Vault Modules Context, Verification

### Community 207 - "CustomTitlebar.tsx"
Cohesion: 0.12
Nodes (18): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Fast Access, Runtime Model, Tauri Responsibilities, showMainWindow(), StartBehavior (+10 more)

## Knowledge Gaps
- **133 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+128 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1774 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `vaultRecovery.ts`, `package.json`, `HashCalculatorScreen.tsx`, `bitwarden.ts`, `Header`, `TotpTesterScreen.tsx`, `ClavisPassHubClient.ts`, `DeviceStorageClient.ts`, `DraggableModulesList.shared.tsx`, `store.ts`, `withIosGoogleOAuthScheme.js`, `hotkeys.ts`, `getModuleData`, `mergeVaultData.ts`, `VaultFileOpenHandler.tsx`, `domain.ts`, `vite.config.ts`, `Login.tsx`, `EditScreen.tsx`, `appScheme.test.ts`, `react-native`, `HomeScreen.tsx`, `ConverterScreen.tsx`, `App.tsx`, `PasswordGeneratorPanel.tsx`, `KeyGeneratorPanel.tsx`, `GoogleDriveClient.ts`, `WebsitePresetSuggestions.render.test.tsx`, `reservePasskeyAssertion.ts`, `ValuesType.ts`, `GoogleDriveLoginButton.tsx`, `QrGeneratorScreen.tsx`, `VaultProvider.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _133 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `model/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.054414414414414414 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `model/types.ts`, `AnalysisScreen.tsx`, `HashCalculatorScreen.tsx`, `Header`, `SettingsScreen.tsx`, `NoteModule.tsx`, `GlobalClipboardSnackbar.tsx`, `TotpTesterScreen.tsx`, `react-native-reanimated`, `detectTauriEnvironment`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `vitest`, `AnimatedContainer`, `LoginScreen.tsx`, `store.ts`, `WalletScreen.tsx`, `ThemeProvider.tsx`, `VaultFileOpenHandler.tsx`, `logger.ts`, `Login.tsx`, `IdentityDetailScreen.tsx`, `AttachmentModule.tsx`, `EditScreen.tsx`, `AttachmentPreviewScreen.native.tsx`, `NavigationContainer.tsx`, `react-native`, `HomeScreen.tsx`, `CustomTitlebar.tsx`, `BrowserExtensionsScreen.tsx`, `App.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `KeyGeneratorPanel.tsx`, `useSetting`, `react-native-paper`, `ValuesType.ts`, `QrGeneratorScreen.tsx`, `ref_react`, `errorBus.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react-native` to `model/types.ts`, `package.json`, `AnalysisScreen.tsx`, `Header`, `SettingsScreen.tsx`, `useTheme`, `NoteModule.tsx`, `GlobalClipboardSnackbar.tsx`, `TotpTesterScreen.tsx`, `react-native-reanimated`, `detectTauriEnvironment`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `AnimatedContainer`, `LoginScreen.tsx`, `CloudProvider.tsx`, `DraggableModulesList.shared.tsx`, `vcardExport.ts`, `store.ts`, `isTauri.ts`, `WalletScreen.tsx`, `ThemeProvider.tsx`, `VaultFileOpenHandler.tsx`, `logger.ts`, `Login.tsx`, `IdentityDetailScreen.tsx`, `AttachmentModule.tsx`, `EditScreen.tsx`, `AttachmentPreviewScreen.native.tsx`, `ContentProtectionProvider.tsx`, `AppWithNavigation`, `HomeScreen.tsx`, `ConverterScreen.tsx`, `CustomTitlebar.tsx`, `BrowserExtensionsScreen.tsx`, `App.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `KeyGeneratorPanel.tsx`, `useSetting`, `react-native-paper`, `AddValueModal.tsx`, `distribution.ts`, `ValuesType.ts`, `GoogleDriveLoginButton.tsx`, `mobileUpdater.ts`, `QrGeneratorScreen.tsx`, `ref_react`, `errorBus.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `ModulesEnum` be split into smaller, more focused modules?**
  _Cohesion score 0.031720645075303214 - nodes in this community are weakly interconnected._