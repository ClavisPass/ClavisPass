# Graph Report - ClavisPass  (2026-12-23)

## Corpus Check
- 634 files · ~383,095 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4241 nodes · 12159 edges · 216 communities (168 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 182 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dac161b4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Header
- dependencies
- ModulesEnum
- vaultRecovery.ts
- package.json
- AnalysisDetailScreen.tsx
- HashCalculatorScreen.tsx
- bitwarden.ts
- isTauri.ts
- SettingsScreen.tsx
- AnalysisScreen.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- TotpTesterScreen.tsx
- background/index.ts
- shared/bridge.ts
- mapKdbxToClavisPass.ts
- react-native-reanimated
- detectTauriEnvironment
- VaultProvider.tsx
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
- ModuleReorderScreen.tsx
- native_host_registration.rs
- commands.rs
- LoginScreen.tsx
- DeviceStorageClient.ts
- CloudProvider.tsx
- state.ts
- ModulesList.tsx
- vcardExport.ts
- store.ts
- host.rs
- vault.rs
- hotkeys.ts
- release.js
- getModuleData
- isTauriEnvironment
- CardDetailsScreen.tsx
- ClavisPass Website Marketing Brief
- DarkModeSwitch.tsx
- pairing.rs
- mergeVaultData.ts
- Idee: Identity als persönlicher Hauptscreen
- useVault
- analysisEngine.ts
- vite.config.ts
- devDependencies
- prepare-msix.js
- AuthProvider.tsx
- Login.tsx
- IdentityDetailScreen.tsx
- ClavisPass
- AttachmentModule.tsx
- useTheme
- compilerOptions
- AttachmentPreviewScreen.native.tsx
- webauthn.rs
- SettingsProvider.tsx
- reactNativePaper.tsx
- MainApplication.kt
- Vault V2 Key Envelope Roadmap
- model/types.ts
- Datenschutzerklärung
- autofill-cache.ts
- HomeScreen.tsx
- Privacy Policy
- authenticateUser.ts
- Nutzungsbedingungen
- FilterAnalysisModal.tsx
- prepare-native-host-sidecar.js
- BrowserExtensionsScreen.tsx
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- Sync And Storage Context
- App.tsx
- CachedAnalysisItem.ts
- encryptVaultContent.ts
- Terms Of Use
- UI Context
- Backup.tsx
- check-tauri-version-sync.js
- prepare-sodium-16kb.js
- ClavisPass Product Strategy Roadmap
- PasswordGeneratorPanel.tsx
- bundle
- GlassAppearanceSettings.tsx
- Identity Management Concept
- GoogleDriveClient.ts
- ExpiryNotificationScheduler.tsx
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- ref_react
- plugins
- editHistory.ts
- ValueIconsEnum
- screen_lock.rs
- CloseBehaviorState
- hibp.ts
- ValuesType.ts
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- GoogleDriveLoginButton.tsx
- tsconfig.json
- Store Release Roadmap
- ObjcId
- FastAccessPositionPicker.tsx
- container/AnimatedOpacityContainer.tsx
- modulePolicy.ts
- serve-webauthn-test-page.js
- deriveIdentityClusters.ts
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
- entropyUi.ts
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
- ScanScreen.tsx
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- ProfileMenu.tsx
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- complete_request
- SettingsQuickSelect.tsx
- CLAUDE.md
- .claude/CLAUDE.md
- vaultDevices.ts
- AnimatedLogo.tsx
- ClavisPass Agent Context
- expo-constants
- Security And Vault Context
- ClavisPass Project Context
- dependencies
- tab-context.ts
- Crypto Context
- ContentProtectionProvider.tsx
- UI Patterns Context
- RemoteFileContent.ts
- react-native-paper
- expiry.ts
- Vault Modules Context
- pinnedEntries.ts
- @tauri-apps/plugin-fs
- hotkeyRecordingBus.ts
- Desktop And Tauri Context
- VaultProvider
- PairingStatus
- BrowserWriteKind
- BrandHeader.tsx
- InlineNotice.tsx
- AuthState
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
- `Current Visual Direction` --references--> `ThemeProvider()`  [INFERRED]
  docs/context/ui-patterns.md → src/app/providers/ThemeProvider.tsx
- `Reorder Flows` --references--> `Header()`  [INFERRED]
  docs/context/vault-modules.md → src/shared/components/Header.tsx

## Import Cycles
- None detected.

## Communities (216 total, 48 thin omitted)

### Community 0 - "Header"
Cohesion: 0.11
Nodes (39): Standard Screen Structure, expo-camera, @react-navigation/native, OverviewEntry, OverviewList(), Props, Props, NoteFullscreenEditor() (+31 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesEnum"
Cohesion: 0.03
Nodes (124): zod, AddressModule(), CompanyModule(), CustomFieldModule(), DocumentModule(), EmailModule(), KeyModule(), normalizeTransports() (+116 more)

### Community 3 - "vaultRecovery.ts"
Cohesion: 0.14
Nodes (24): VaultDataTypeSchema, DecryptVaultContentResult, td, te, webSodiumProvider, VaultV1Schema, makeV2KeywrapAadBytes(), makeV2PayloadAadBytes() (+16 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (72): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+64 more)

### Community 5 - "AnalysisDetailScreen.tsx"
Cohesion: 0.17
Nodes (18): useAuthMaster(), deriveAnalysisPepperFromMaster(), getPasswordStrengthColor(), AnalysisDetailScreen(), AnalysisDetailScreenProps, analyzeCharacterComposition(), buildStrengthVsRiskExplanation(), buildWhyRisky() (+10 more)

### Community 6 - "HashCalculatorScreen.tsx"
Cohesion: 0.08
Nodes (40): crypto-js, ToolsStackParamList, Stack, ChipRowProps, InputProps, OutputProps, ToolChipRow(), ToolInput() (+32 more)

### Community 7 - "bitwarden.ts"
Cohesion: 0.17
Nodes (25): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+17 more)

### Community 8 - "isTauri.ts"
Cohesion: 0.07
Nodes (29): Headers, sidebarWidth, styles, detectBrowserWebEnvironment(), isMacWebRuntime(), Window, StartBehavior, resolveWindowControlsSide() (+21 more)

### Community 9 - "SettingsScreen.tsx"
Cohesion: 0.07
Nodes (35): expo-linking, @gorhom/bottom-sheet, simple-icons, @tauri-apps/plugin-shell, useContentProtection(), AppearanceSettingsSection(), Props, BackupImportButton() (+27 more)

### Community 10 - "AnalysisScreen.tsx"
Cohesion: 0.18
Nodes (18): FiltersNarrow, riskScoreFromCached(), AnalysisScreen(), AnalysisScreenProps, AnalysisTab, FilterItem, filterValuesWithNonEmptySecrets(), getItemRisk() (+10 more)

### Community 11 - "content/index.ts"
Cohesion: 0.08
Nodes (50): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+42 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (46): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, FillStateCardProps, GetFillDataForEntryPayload, GetPasskeyMetadataForEntryPayload, ExtensionMessage (+38 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.07
Nodes (43): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+35 more)

### Community 14 - "TotpTesterScreen.tsx"
Cohesion: 0.18
Nodes (13): RFC-6238, otpauth, computeTotp(), formatTotpCode(), TOTP_ALGORITHMS, TOTP_DIGITS, TOTP_PERIODS, TotpAlgorithm (+5 more)

### Community 15 - "background/index.ts"
Cohesion: 0.12
Nodes (37): countVisibleSuggestions(), activeWebAuthnRequests, assertActiveWebAuthnRequest(), clearTabBadge(), delay(), deliverWebAuthnAssertionToTab(), desktopBridge, ensureContentScriptReady() (+29 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.06
Nodes (61): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizeFillData(), normalizePasskeyMetadata() (+53 more)

### Community 17 - "mapKdbxToClavisPass.ts"
Cohesion: 0.15
Nodes (22): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+14 more)

### Community 18 - "react-native-reanimated"
Cohesion: 0.07
Nodes (37): react-native-reanimated, Props, styles, FilterItem, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles (+29 more)

### Community 19 - "detectTauriEnvironment"
Cohesion: 0.11
Nodes (40): @tauri-apps/api, invokeTauriSystemAuth(), FastAccessSessionBridge(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT, FAST_ACCESS_READY_EVENT, FAST_ACCESS_UPDATE_EVENT (+32 more)

### Community 20 - "VaultProvider.tsx"
Cohesion: 0.14
Nodes (17): VaultContext, VaultData, folder, VaultDataType, VaultEntryTombstoneSchema, VaultDeviceSchema, VaultDeviceType, VaultSessionState (+9 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.09
Nodes (44): calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile(), fetchUserInfo(), getConfiguredHostUrl() (+36 more)

### Community 23 - "UpdateManager.tsx"
Cohesion: 0.11
Nodes (30): expo-updates, react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck() (+22 more)

### Community 24 - "write.rs"
Cohesion: 0.11
Nodes (30): as_io_error(), BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult, BrowserWriteResultStore, claim_pending_requests(), CLAIM_STALE_AFTER_MS, CreateEntryFromBrowserPayload (+22 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "CryptoProvider"
Cohesion: 0.21
Nodes (17): CryptoProvider, decodeRecoveryKey(), generateRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey(), decryptVaultV1() (+9 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "vitest"
Cohesion: 0.24
Nodes (10): react-test-renderer, vitest, verifyKey, native, update, devices, setPlatform(), renderBare() (+2 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (34): setupSavePromptListener(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+26 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.06
Nodes (29): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root, Chosen architecture (+21 more)

### Community 32 - "ModuleReorderScreen.tsx"
Cohesion: 0.12
Nodes (22): @hello-pangea/dnd, react-native-draggable-flatlist, HomeStackParamList, Stack, ModulesType, AttachmentPreviewScreen(), AttachmentPreviewScreenProps, getDataUri() (+14 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.19
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.09
Nodes (12): AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system(), BLOCK_HAS_SIGNATURE, BlockDescriptor, CF_UNICODETEXT_FORMAT, get_main_window_hwnd(), LAPOLICY_DEVICE_OWNER_AUTHENTICATION (+4 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.13
Nodes (37): LoginStackParamList, useToken(), OnlineContext, OnlineContextType, Props, useOnline(), UseOnlineResult, useAccountInfo() (+29 more)

### Community 36 - "DeviceStorageClient.ts"
Cohesion: 0.26
Nodes (16): @react-native-async-storage/async-storage, cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey() (+8 more)

### Community 37 - "CloudProvider.tsx"
Cohesion: 0.26
Nodes (8): OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue, FetchFileParams, TokenRefreshParams, Provider

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "ModulesList.tsx"
Cohesion: 0.17
Nodes (17): NativeDragHandleScrollLockProvider(), WebDragHandlePropsProvider(), dragDropAnimationConfig, DraggableModulesList(), DraggableModulesFooter(), DraggableModulesListProps, reorderModules(), DraggableModulesListWeb() (+9 more)

### Community 40 - "vcardExport.ts"
Cohesion: 0.30
Nodes (11): expo-file-system, expo-sharing, buildFormattedName(), buildVCard(), canExportVCard(), clean(), escapeVCardText(), exportVCard() (+3 more)

### Community 41 - "store.ts"
Cohesion: 0.17
Nodes (16): BooleanDef, DEVICE_RESET_KEYS, EnumDef, get(), isModulesEnumValue(), JsonDef, listeners, MODULES_ENUM_VALUES (+8 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.07
Nodes (46): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION, domain_contains() (+38 more)

### Community 44 - "hotkeys.ts"
Cohesion: 0.16
Nodes (18): HotkeyRecorderItem(), Props, ACTIONS, BLOCKED_HOTKEYS, DEFAULT_HOTKEYS, getDefaultHotkey(), getDefaultHotkeys(), getHotkeyConflict() (+10 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "getModuleData"
Cohesion: 0.11
Nodes (25): Editor(), TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY (+17 more)

### Community 47 - "isTauriEnvironment"
Cohesion: 0.16
Nodes (14): expo-clipboard, getClipboardText(), setClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), clipboardOwnership, fingerprintValue(), OwnedClipboardRecord (+6 more)

### Community 48 - "CardDetailsScreen.tsx"
Cohesion: 0.13
Nodes (25): Applying a preset, Catalog, Verification, Website presets, expo-image, @kichiyaki/react-native-barcode-generator, react-qr-code, NavigationWithParent (+17 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "DarkModeSwitch.tsx"
Cohesion: 0.11
Nodes (19): react-native-circular-progress, react-native-vector-icons, useDevMode(), AnalysisEntry(), Props, AnalysisEntryGradient(), Props, CheckedType (+11 more)

### Community 51 - "pairing.rs"
Cohesion: 0.28
Nodes (17): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+9 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.18
Nodes (22): VaultEntryTombstone, addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy() (+14 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "useVault"
Cohesion: 0.16
Nodes (28): Current Vault Format, Implementation Phases, useAuth(), useVault(), removeAuthentication(), BackupExportButton(), ChangeMasterPasswordModal(), Props (+20 more)

### Community 55 - "analysisEngine.ts"
Cohesion: 0.26
Nodes (13): buildAnalysisCache(), canonicalizeForVariants(), findSequentialTriples(), fingerprintPassword(), hasRepeatedChars(), normalize(), strengthFromEntropyBits(), THRESH_BITS (+5 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "AuthProvider.tsx"
Cohesion: 0.23
Nodes (9): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, Props, ScreenLockLogoutController, initScreenLockLogout(), ListenFn (+1 more)

### Community 60 - "Login.tsx"
Cohesion: 0.13
Nodes (30): Login(), Props, actionStyle, Props, VaultRecoveryDialog(), VaultRecoverySetupDialog(), authenticateUser(), isUsingAuthentication() (+22 more)

### Community 61 - "IdentityDetailScreen.tsx"
Cohesion: 0.15
Nodes (19): @react-native-masked-view/masked-view, @react-navigation/native-stack, SecurityStackParamList, Stack, IdentityEmailLogo(), getDefaultIdentityName(), normalizeUrl(), countIdentityDomains() (+11 more)

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "AttachmentModule.tsx"
Cohesion: 0.33
Nodes (11): AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes(), getAttachmentIcon(), getFileExtension(), getSafeFileName(), pickMobileAttachment() (+3 more)

### Community 64 - "useTheme"
Cohesion: 0.04
Nodes (109): Interaction Polish, Item Surfaces, Shared Module UI, expo-linear-gradient, react-native-gesture-handler, useTheme(), Pattern(), Props (+101 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "AttachmentPreviewScreen.native.tsx"
Cohesion: 0.23
Nodes (10): getAttachmentPreview(), previews, setAttachmentPreview(), AttachmentPreviewScreen(), AttachmentPreviewScreenProps, getExtension(), getImageDataUri(), getSafeFileName() (+2 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "SettingsProvider.tsx"
Cohesion: 0.09
Nodes (26): ProtectedRoute(), getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, LoginStack(), TabNavigator(), DEFAULT_KEYS, loadSettingWithTimeout() (+18 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.20
Nodes (9): Current V1 Behavior, Envelope Design Notes, Goal, Master Password Change, Migration Strategy, Non-Goals, Testing Plan, V2 Behavior (+1 more)

### Community 72 - "model/types.ts"
Cohesion: 0.11
Nodes (22): @react-navigation/bottom-tabs, CustomBottomTab(), LeftSideTabBar(), AppTabsParamList, RootStackParamList, SettingsStackParamList, WalletStackParamList, HomeStack() (+14 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-cache.ts"
Cohesion: 0.10
Nodes (37): clearAutofillDomainCache(), countPasswordSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount(), getCachedVisibleMatchCount() (+29 more)

### Community 75 - "HomeScreen.tsx"
Cohesion: 0.13
Nodes (14): @shopify/flash-list, headerSearchTransition, renderFlashList(), HomeScreenProps, homeSpacing, HomeValueListItem, HomeValueListItemProps, styles (+6 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "authenticateUser.ts"
Cohesion: 0.30
Nodes (12): expo-local-authentication, CloudProvider(), isInvalidGrant(), invokeTauriSystemAuthAvailable(), isSystemAuthenticationAvailable(), saveAuthentication(), getData(), getTauriCore() (+4 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "FilterAnalysisModal.tsx"
Cohesion: 0.22
Nodes (9): FilterAnalysisModal(), Props, PasswordStrengthLevel, MEDIUM, STRONG, WEAK, getPasswordStrengthIcon(), Divider() (+1 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "BrowserExtensionsScreen.tsx"
Cohesion: 0.17
Nodes (21): BrowserBridgePairingPrompt(), actOnBrowserExtensionPairing(), BrowserExtensionPairingChangeListener, buildBrowserClientKey(), listBrowserExtensionPairings(), notifyBrowserExtensionPairingChanges(), PairedClient, pairingChangeListeners (+13 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.36
Nodes (6): i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.24
Nodes (7): BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "Sync And Storage Context"
Cohesion: 0.25
Nodes (7): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, StoreSchema

### Community 87 - "App.tsx"
Cohesion: 0.09
Nodes (36): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), MainWindowReadySignal(), withAlpha(), AuthProvider() (+28 more)

### Community 88 - "CachedAnalysisItem.ts"
Cohesion: 0.36
Nodes (4): AnalysisFlags, AnalysisRef, CachedAnalysisItem, CacheResult

### Community 89 - "encryptVaultContent.ts"
Cohesion: 0.10
Nodes (17): base64-js, react-native-sodium-jsi, DEFAULT_ENCRYPT_MODE, EncryptMode, EncryptVaultContentResult, getCryptoProvider(), getCryptoProvider(), rnSodiumProvider (+9 more)

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.13
Nodes (12): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, Standard Checklist, i18n, Important Files, Menus And Dropdowns (+4 more)

### Community 92 - "Backup.tsx"
Cohesion: 0.14
Nodes (14): BackupStateType, ExpiryPickerModal(), ExpiryModule(), MetaInformationModuleType, PasswordTextbox(), Props, concealActiveSecretReveal(), emitRevealChange() (+6 more)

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
Cohesion: 0.08
Nodes (54): RFC-4648, PASSPHRASE_WORDS, KeyGeneratorPanel(), PanelDivider(), Props, styles, PanelDivider(), PasswordGeneratorPanel() (+46 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "GlassAppearanceSettings.tsx"
Cohesion: 0.22
Nodes (12): @react-native-assets/slider, GlassAppearanceSettings(), Preview(), AmbientBackground(), AmbientWash(), Props, styles, withAlpha() (+4 more)

### Community 99 - "Identity Management Concept"
Cohesion: 0.13
Nodes (14): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+6 more)

### Community 100 - "GoogleDriveClient.ts"
Cohesion: 0.07
Nodes (40): fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), buildMultipartBody(), escapeDriveQueryString(), fetchFile(), fetchUserInfo() (+32 more)

### Community 101 - "ExpiryNotificationScheduler.tsx"
Cohesion: 0.39
Nodes (7): expo-notifications, buildPendingExpiryReminders(), cancelScheduledExpiryReminders(), configureNotificationHandler(), ExpiryNotificationScheduler(), getReminderDate(), PendingExpiryReminder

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
Cohesion: 0.03
Nodes (90): @monaco-editor/react, react-native, Props, ThemeContext, ThemeContextType, AnimatedLoginVisual(), Props, styles (+82 more)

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

### Community 110 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 111 - "hibp.ts"
Cohesion: 0.43
Nodes (6): expo-crypto, fetchRange(), getPwnedCountForPassword(), getPwnedCountsForPasswords(), requestCache, sha1Upper()

### Community 112 - "ValuesType.ts"
Cohesion: 0.11
Nodes (19): expo-document-picker, papaparse, VaultContextType, DocumentTypeEnum, BITWARDEN, CHROME, FIREFOX, KDBX (+11 more)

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
Cohesion: 0.12
Nodes (30): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, randState(), SCOPES, ANDROID_AUTH_PROMPT_OPTIONS (+22 more)

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "ObjcId"
Cohesion: 0.19
Nodes (17): auth_reply(), authenticate_with_system_impl(), AuthReplyBlock, _Block_copy(), _Block_release(), check_system_auth_available(), cstring(), new_la_context() (+9 more)

### Community 122 - "FastAccessPositionPicker.tsx"
Cohesion: 0.33
Nodes (6): Corner, CornerOption(), FastAccessPosition, FastAccessPositionPicker(), Props, StoreValueMap

### Community 123 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 124 - "modulePolicy.ts"
Cohesion: 0.17
Nodes (13): buildEntryMeta(), EntryMeta, firstModule(), firstValue(), getSecretFor(), isManagedModule(), MANAGED_MODULE_VALUES, ManagedModules (+5 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "deriveIdentityClusters.ts"
Cohesion: 0.35
Nodes (11): buildPasswordUseCounts(), deriveIdentityClusters(), entryHasSimplePasswordRisk(), getEntryDomains(), getEntryModuleTypes(), getEntryPasswordValues(), getEntrySignals(), getModuleValue() (+3 more)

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
Cohesion: 0.10
Nodes (23): JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview(), parseInline() (+15 more)

### Community 138 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.25
Nodes (8): clipboardClearScheduler, Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 141 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "entropyUi.ts"
Cohesion: 0.27
Nodes (9): CHARSET_SIZES, EntropyOptions, estimateCharsetSize(), hasUnicodeProps, log2(), passwordEntropy(), passwordEntropyBits(), computeEntropyBitsForUi() (+1 more)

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
Cohesion: 0.17
Nodes (19): applyUpdateToEntry(), BrowserBridgeWriteSync(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText() (+11 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "ScanScreen.tsx"
Cohesion: 0.29
Nodes (6): Stack, refreshAccessToken(), SessionQrPayload, ScanScreenProps, styles, isSessionQrPayload()

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "ProfileMenu.tsx"
Cohesion: 0.21
Nodes (12): @expo/vector-icons, ProfileMenu(), Props, PROVIDER_LABEL, AccountAvatar(), Props, getAccountInitial(), Handler (+4 more)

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
Cohesion: 0.36
Nodes (9): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), write_result_store_path() (+1 more)

### Community 185 - "SettingsQuickSelect.tsx"
Cohesion: 0.29
Nodes (7): clampWidth(), Props, SettingsQuickSelect(), styles, QuickSelectItem, DraggableHandle(), HandleProps

### Community 189 - "vaultDevices.ts"
Cohesion: 0.24
Nodes (9): daysBetween(), DEFAULT_DEVICE_UI_POLICY, DeviceUiPolicy, DeviceUiStatus, earliestIso(), hasSameDeviceIdentity(), normalizeDeviceIdentityPart(), parseIso() (+1 more)

### Community 190 - "AnimatedLogo.tsx"
Cohesion: 0.25
Nodes (4): react-native-svg, AnimatedLogo(), AnimatedRect, styles

### Community 191 - "ClavisPass Agent Context"
Cohesion: 0.25
Nodes (7): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, ToolsStack()

### Community 192 - "expo-constants"
Cohesion: 0.31
Nodes (7): expo-constants, getMobileRedirectUri(), getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "Security And Vault Context"
Cohesion: 0.33
Nodes (5): Core Files, Master Password Lifetime, Module Policy, Security And Vault Context, UI-Safe Metadata

### Community 194 - "ClavisPass Project Context"
Cohesion: 0.33
Nodes (5): ClavisPass Project Context, Context Files, Core Mental Model, First Runtime Files, High-Risk Areas

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "tab-context.ts"
Cohesion: 0.60
Nodes (5): getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost(), ActiveDomainContext

### Community 197 - "Crypto Context"
Cohesion: 0.40
Nodes (4): Core Files, Critical Rules, Crypto Context, Verification

### Community 198 - "ContentProtectionProvider.tsx"
Cohesion: 0.32
Nodes (6): expo-screen-capture, applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider()

### Community 199 - "UI Patterns Context"
Cohesion: 0.29
Nodes (6): Chips, Compact Search Behavior, Content Panels, Current Visual Direction, UI Patterns Context, Verification

### Community 201 - "react-native-paper"
Cohesion: 0.08
Nodes (52): react-i18next, react-native-paper, FastAccessType, FastAccessTypeSchema, ModuleContainer(), ModuleContainerProps, moduleStyles, AddressState (+44 more)

### Community 202 - "expiry.ts"
Cohesion: 0.47
Nodes (4): ExpiryStatus, formatRelative(), getRelativeInfo(), RelativeExpiryInfo

### Community 203 - "Vault Modules Context"
Cohesion: 0.40
Nodes (4): Important Boundaries, Reorder Flows, Vault Modules Context, Verification

### Community 204 - "pinnedEntries.ts"
Cohesion: 0.60
Nodes (4): comparePinnedFirst(), isPinnedEntry(), orderPinnedFirst(), sortPinnedFirst()

### Community 205 - "@tauri-apps/plugin-fs"
Cohesion: 0.50
Nodes (5): @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, getFileNameFromPath(), pickDesktopAttachment(), saveDesktopAttachment()

### Community 206 - "hotkeyRecordingBus.ts"
Cohesion: 0.50
Nodes (4): beginHotkeyRecording(), emit(), Listener, listeners

### Community 207 - "Desktop And Tauri Context"
Cohesion: 0.29
Nodes (6): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Fast Access, Runtime Model, Tauri Responsibilities

### Community 208 - "VaultProvider"
Cohesion: 0.50
Nodes (4): High-Risk Rules, Vault Session Boundary, Session Boundary, VaultProvider()

### Community 209 - "PairingStatus"
Cohesion: 0.50
Nodes (4): PairingStatus, Paired, Pending, Unpaired

### Community 210 - "BrowserWriteKind"
Cohesion: 0.50
Nodes (4): BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser

## Knowledge Gaps
- **133 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+128 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1773 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `vaultRecovery.ts`, `package.json`, `HashCalculatorScreen.tsx`, `bitwarden.ts`, `isTauri.ts`, `TotpTesterScreen.tsx`, `VaultProvider.tsx`, `ClavisPassHubClient.ts`, `DeviceStorageClient.ts`, `ModulesList.tsx`, `store.ts`, `withIosGoogleOAuthScheme.js`, `hotkeys.ts`, `BrowserBridgeWriteSync.tsx`, `getModuleData`, `vite.config.ts`, `Login.tsx`, `vaultDevices.ts`, `expo-constants`, `react-native-paper`, `autofill-cache.ts`, `pinnedEntries.ts`, `PasswordGeneratorPanel.tsx`, `GlassAppearanceSettings.tsx`, `GoogleDriveClient.ts`, `ValuesType.ts`, `GoogleDriveLoginButton.tsx`, `modulePolicy.ts`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _133 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Header` be split into smaller, more focused modules?**
  _Cohesion score 0.10505050505050505 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `Header`, `ModulesEnum`, `package.json`, `AnalysisDetailScreen.tsx`, `HashCalculatorScreen.tsx`, `isTauri.ts`, `NoteModule.tsx`, `AnalysisScreen.tsx`, `SettingsScreen.tsx`, `GlobalClipboardSnackbar.tsx`, `TotpTesterScreen.tsx`, `react-native-reanimated`, `detectTauriEnvironment`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `ModuleReorderScreen.tsx`, `LoginScreen.tsx`, `DeviceStorageClient.ts`, `ModulesList.tsx`, `vcardExport.ts`, `hotkeys.ts`, `CardDetailsScreen.tsx`, `ScanScreen.tsx`, `DarkModeSwitch.tsx`, `ProfileMenu.tsx`, `useVault`, `SettingsQuickSelect.tsx`, `AuthProvider.tsx`, `Login.tsx`, `IdentityDetailScreen.tsx`, `AnimatedLogo.tsx`, `AttachmentModule.tsx`, `useTheme`, `AttachmentPreviewScreen.native.tsx`, `SettingsProvider.tsx`, `ContentProtectionProvider.tsx`, `model/types.ts`, `react-native-paper`, `HomeScreen.tsx`, `authenticateUser.ts`, `FilterAnalysisModal.tsx`, `BrowserExtensionsScreen.tsx`, `App.tsx`, `Backup.tsx`, `PasswordGeneratorPanel.tsx`, `GlassAppearanceSettings.tsx`, `GoogleDriveClient.ts`, `ExpiryNotificationScheduler.tsx`, `ValuesType.ts`, `GoogleDriveLoginButton.tsx`, `FastAccessPositionPicker.tsx`, `container/AnimatedOpacityContainer.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `Header`, `ModulesEnum`, `AnalysisDetailScreen.tsx`, `HashCalculatorScreen.tsx`, `isTauri.ts`, `SettingsScreen.tsx`, `NoteModule.tsx`, `AnalysisScreen.tsx`, `GlobalClipboardSnackbar.tsx`, `TotpTesterScreen.tsx`, `react-native-reanimated`, `detectTauriEnvironment`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `ModuleReorderScreen.tsx`, `LoginScreen.tsx`, `hotkeys.ts`, `CardDetailsScreen.tsx`, `ScanScreen.tsx`, `DarkModeSwitch.tsx`, `ProfileMenu.tsx`, `useVault`, `SettingsQuickSelect.tsx`, `Login.tsx`, `IdentityDetailScreen.tsx`, `AttachmentModule.tsx`, `AttachmentPreviewScreen.native.tsx`, `SettingsProvider.tsx`, `model/types.ts`, `react-native-paper`, `HomeScreen.tsx`, `FilterAnalysisModal.tsx`, `BrowserExtensionsScreen.tsx`, `App.tsx`, `Backup.tsx`, `PasswordGeneratorPanel.tsx`, `GlassAppearanceSettings.tsx`, `GoogleDriveClient.ts`, `ref_react`, `ValuesType.ts`, `FastAccessPositionPicker.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `ModulesEnum` be split into smaller, more focused modules?**
  _Cohesion score 0.02889576883384933 - nodes in this community are weakly interconnected._