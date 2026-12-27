# Graph Report - ClavisPass  (2026-12-27)

## Corpus Check
- 680 files · ~395,873 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4417 nodes · 12993 edges · 224 communities (177 shown, 47 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 204 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `00a248dd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Header
- dependencies
- ModulesType.ts
- vaultRecovery.ts
- package.json
- useTheme
- KeyGeneratorPanel.tsx
- BrowserBridgeWriteSync.tsx
- AnimatedPressable
- FastAccessPositionPicker.tsx
- TotpTesterScreen.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- ToolFields.tsx
- background/index.ts
- shared/bridge.ts
- isTauri.ts
- Sync.tsx
- FastAccess.ts
- getModule.tsx
- expo
- ClavisPassHubClient.ts
- UpdateManager.tsx
- write.rs
- scripts
- openVaultKeyEnvelope
- manifest.json
- ListItem.tsx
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
- match_passkeys_for_request
- store.ts
- release.js
- getModuleData
- GlobalClipboardSnackbar.tsx
- WalletScreen.tsx
- ClavisPass Website Marketing Brief
- ThemeProvider.tsx
- pairing.rs
- mergeVaultData.ts
- Idee: Identity als persönlicher Hauptscreen
- CryptoProvider
- domain.ts
- vite.config.ts
- devDependencies
- prepare-msix.js
- App.tsx
- Login.tsx
- protocol.rs
- ClavisPass
- DevicesScreen.tsx
- DeviceStorageClient.ts
- compilerOptions
- AttachmentModule.tsx
- webauthn.rs
- screen_lock.rs
- reactNativePaper.tsx
- MainApplication.kt
- CustomFieldModule.tsx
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
- vault.rs
- ConverterScreen.tsx
- TemplateEnum
- CloseBehaviorState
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
- HomeScreen.tsx
- Sync And Storage Context
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- PasswordStrengthLevel
- tsconfig.json
- Store Release Roadmap
- TotpSecretGeneratorScreen.tsx
- container/AnimatedOpacityContainer.tsx
- CloudProvider.tsx
- react-i18next
- serve-webauthn-test-page.js
- ModulesEnum
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- AppChip
- DigitalCardModuleType.ts
- BridgeStatusBadge.tsx
- useSetting
- linux
- asyncStorage.ts
- PolicyCheckerScreen.tsx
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
- AttachmentPreviewScreen.native.tsx
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- DocumentTypeEnum
- RecoveryCodesModule.tsx
- CLAUDE.md
- .claude/CLAUDE.md
- NoteFullscreenEditor.web.tsx
- RandomGeneratorScreen.tsx
- Vault V2 Key Envelope Roadmap
- appScheme.test.ts
- Vault Modules Context
- Website presets
- dependencies
- QrGeneratorScreen.tsx
- tab-context.ts
- SettingsScreen.tsx
- websitePresets.ts
- RemoteFileContent.ts
- react-native
- Crypto Context
- mobileUpdater.ts
- NoteModule.tsx
- ClavisPass Agent Context
- modulePolicy.ts
- Desktop And Tauri Context
- bridge_commands.rs
- expiry.ts
- VaultV1.ts
- CircularProgressBar.tsx
- AndroidSpecific.tsx
- IosSpecific.tsx
- WebSpecific.tsx
- SearchShortcut.tsx
- EditRowControlsContainer.tsx
- AuthReplyBlock
- Security And Vault Context
- Filter.tsx
- ClavisPass Project Context
- v2/aad.ts
- VaultProvider
- Pattern.tsx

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

## Communities (224 total, 47 thin omitted)

### Community 0 - "Header"
Cohesion: 0.06
Nodes (63): Standard Screen Structure, expo-camera, @hello-pangea/dnd, react-native-draggable-flatlist, @react-navigation/native, HomeStackParamList, SecurityStackParamList, Stack (+55 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesType.ts"
Cohesion: 0.04
Nodes (67): zod, FastAccessType, FastAccessTypeSchema, AddressModuleType, AddressModuleTypeSchema, regex, AttachmentFileSchema, AttachmentModuleType (+59 more)

### Community 3 - "vaultRecovery.ts"
Cohesion: 0.15
Nodes (29): Implementation Phases, VaultDataTypeSchema, getEmptyData(), decryptVaultContent(), DecryptVaultContentResult, encryptVaultContent(), getCryptoProvider(), generateRecoveryKey() (+21 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (75): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+67 more)

### Community 5 - "useTheme"
Cohesion: 0.12
Nodes (32): useTheme(), BrowserBridgePairingPrompt(), PairingAction, PromptButton(), styles, actOnBrowserExtensionPairing(), BrowserExtensionPairingChangeListener, buildBrowserClientKey() (+24 more)

### Community 6 - "KeyGeneratorPanel.tsx"
Cohesion: 0.19
Nodes (21): RFC-4648, @react-native-assets/slider, KeyGeneratorPanel(), PanelDivider(), Props, styles, clampKeyLength(), DEFAULT_KEY_OPTIONS (+13 more)

### Community 7 - "BrowserBridgeWriteSync.tsx"
Cohesion: 0.22
Nodes (15): applyUpdateToEntry(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText(), pickFolder() (+7 more)

### Community 8 - "AnimatedPressable"
Cohesion: 0.06
Nodes (58): FixTile(), Props, FolderFilter(), Props, styles, CategoryItem(), Props, dragDropAnimationConfig (+50 more)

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

### Community 14 - "ToolFields.tsx"
Cohesion: 0.11
Nodes (36): crypto-js, EmailAliasPanel(), Props, PinGeneratorPanel(), ChipRowProps, InputProps, OutputProps, ToolButton() (+28 more)

### Community 15 - "background/index.ts"
Cohesion: 0.10
Nodes (51): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+43 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.07
Nodes (53): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizeFillData(), normalizePasskeyMetadata() (+45 more)

### Community 17 - "isTauri.ts"
Cohesion: 0.09
Nodes (37): expo-constants, LeftSideTabBar(), sidebarWidth, styles, getClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText() (+29 more)

### Community 18 - "Sync.tsx"
Cohesion: 0.10
Nodes (19): DEMO_MASTER_PASSWORD, demoVault, folders, Props, ValuesListTypeSchema, VaultDataType, VaultEntryTombstone, VaultEntryTombstoneSchema (+11 more)

### Community 19 - "FastAccess.ts"
Cohesion: 0.10
Nodes (40): @tauri-apps/api, FastAccessSessionBridge(), MobileFastAccessOverlay(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT, FAST_ACCESS_READY_EVENT, FAST_ACCESS_UPDATE_EVENT (+32 more)

### Community 20 - "getModule.tsx"
Cohesion: 0.13
Nodes (27): ModuleContainer(), AddressModule(), CompanyModule(), CustomFieldModule(), DigitalCardModule(), isDigitalCardType(), DocumentModule(), ExpiryModule() (+19 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.08
Nodes (47): @react-native-async-storage/async-storage, Props, TokenQRCodeModal(), ClavisPassHubLoginButton(), calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload() (+39 more)

### Community 23 - "UpdateManager.tsx"
Cohesion: 0.20
Nodes (13): expo-updates, react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck() (+5 more)

### Community 24 - "write.rs"
Cohesion: 0.10
Nodes (34): as_io_error(), BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser, BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult (+26 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "openVaultKeyEnvelope"
Cohesion: 0.22
Nodes (16): decryptText(), encryptText(), decodeRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey(), decryptVaultV1() (+8 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "ListItem.tsx"
Cohesion: 0.10
Nodes (27): papaparse, VaultContext, VaultContextType, VaultData, extractFastAccessObject(), PendingKdbxFile, Props, styles (+19 more)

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
Cohesion: 0.21
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.09
Nodes (12): AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system(), BLOCK_HAS_SIGNATURE, BlockDescriptor, CF_UNICODETEXT_FORMAT, get_main_window_hwnd(), LAPOLICY_DEVICE_OWNER_AUTHENTICATION (+4 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.12
Nodes (37): LoginStackParamList, Stack, useToken(), OnlineContext, OnlineContextType, Props, useOnline(), UseOnlineResult (+29 more)

### Community 36 - "AnalysisDetailScreen.tsx"
Cohesion: 0.17
Nodes (18): canonicalizeForVariants(), fingerprintPassword(), getPasswordStrengthColor(), AnalysisDetailScreen(), AnalysisDetailScreenProps, analyzeCharacterComposition(), buildStrengthVsRiskExplanation(), buildWhyRisky() (+10 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.12
Nodes (29): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, getMobileRedirectUri(), randState(), SCOPES (+21 more)

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "riskModel.ts"
Cohesion: 0.13
Nodes (24): findSequentialTriples(), hasRepeatedChars(), strengthFromEntropyBits(), CHARSET_SIZES, EntropyOptions, estimateCharsetSize(), hasUnicodeProps, log2() (+16 more)

### Community 40 - "DraggableModulesList.shared.tsx"
Cohesion: 0.15
Nodes (21): Shared Module UI, dragDropAnimationConfig, DraggableModulesList(), DraggableModulesFooter(), DraggableModulesListProps, draggableModulesListStyles, FooterProps, reorderModules() (+13 more)

### Community 41 - "PinGeneratorPanel.tsx"
Cohesion: 0.16
Nodes (16): LENGTHS, Props, buildPlusAddress(), generateAliasTag(), generateUsername(), PlusAddressResult, UsernameStyle, clampPinLength() (+8 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "match_passkeys_for_request"
Cohesion: 0.18
Nodes (13): match_passkeys_for_request(), match_passkeys_for_request_filters_by_allowed_credentials_without_returning_ids(), non_empty_option(), normalize_credential_id(), normalize_rp_id(), passkey_assertion_material_for_request(), passkey_assertion_material_for_request_returns_native_only_secret_fields(), passkey_metadata_for_entry() (+5 more)

### Community 44 - "store.ts"
Cohesion: 0.16
Nodes (17): BooleanDef, DataKey, DEVICE_RESET_KEYS, EnumDef, get(), isModulesEnumValue(), JsonDef, listeners (+9 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "getModuleData"
Cohesion: 0.40
Nodes (7): Editor(), native, getModuleData(), getCustomField(), getModules(), getTemplate(), modules()

### Community 47 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.11
Nodes (17): setClipboardText(), clipboardClearScheduler, ClipboardContentKind, clipboardOwnership, fingerprintValue(), OwnedClipboardRecord, TrackClipboardCopyOptions, copyWithAutoClear() (+9 more)

### Community 48 - "WalletScreen.tsx"
Cohesion: 0.08
Nodes (39): Chips, Compact Search Behavior, Content Panels, Current Visual Direction, Headers, Item Surfaces, UI Patterns Context, Verification (+31 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "ThemeProvider.tsx"
Cohesion: 0.13
Nodes (20): Props, ThemeContext, ThemeContextType, CheckedType, PreviewProps, Props, Size, AmbientBackground() (+12 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.19
Nodes (21): addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy(), getConflictCopyBaseId() (+13 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "CryptoProvider"
Cohesion: 0.12
Nodes (15): base64-js, libsodium-wrappers-sumo, react-native-sodium-jsi, AAD, DecryptTextResult, CryptoProvider, getCryptoProvider(), rnSodiumProvider (+7 more)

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
Nodes (45): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), MainWindowReadySignal(), withAlpha(), Fast Access (+37 more)

### Community 60 - "Login.tsx"
Cohesion: 0.10
Nodes (42): react-native-typewriter, Login(), Props, Props, styles, VaultRecoverySetupDialog(), loadAuthentication(), removeAuthentication() (+34 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "DevicesScreen.tsx"
Cohesion: 0.13
Nodes (20): SettingsStackParamList, Stack, VaultDeviceType, daysBetween(), DEFAULT_DEVICE_UI_POLICY, deriveDeviceUiStatus(), DeviceUiPolicy, DeviceUiStatus (+12 more)

### Community 64 - "DeviceStorageClient.ts"
Cohesion: 0.29
Nodes (15): cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey(), isVersionedRecoveryVault() (+7 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "AttachmentModule.tsx"
Cohesion: 0.05
Nodes (78): expo-document-picker, expo-file-system, expo-sharing, kdbxweb, @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, addCardModule(), addCustomField() (+70 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "screen_lock.rs"
Cohesion: 0.11
Nodes (8): DeviceIdentity, get_device_identity(), CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "CustomFieldModule.tsx"
Cohesion: 0.12
Nodes (16): @radix-ui/react-popover, CustomFieldInputType, EditCustomFieldModal(), Props, ExpiryPickerModal(), Props, CustomFieldInputType, CustomFieldModuleType (+8 more)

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
Cohesion: 0.24
Nodes (15): OverviewEntry, ToolsReorderList(), addTool(), getAvailableTools(), getDefaultEnabledTools(), normalizeEnabledTools(), removeTool(), DEFAULT_ENABLED_TOOLS (+7 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "hotkeys.ts"
Cohesion: 0.13
Nodes (22): HotkeyRecorderItem(), Props, beginHotkeyRecording(), emit(), Listener, listeners, ACTIONS, BLOCKED_HOTKEYS (+14 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "Modal"
Cohesion: 0.10
Nodes (31): actionStyle, Props, VaultRecoveryDialog(), AddValueModal(), Props, EntryTagsModal(), normalizeTags(), Props (+23 more)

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
Cohesion: 0.14
Nodes (16): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), write_result_store_path() (+8 more)

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "vault.rs"
Cohesion: 0.15
Nodes (26): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+18 more)

### Community 87 - "ConverterScreen.tsx"
Cohesion: 0.24
Nodes (10): CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64(), fromHex(), utf8Decode() (+2 more)

### Community 88 - "TemplateEnum"
Cohesion: 0.15
Nodes (13): TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 89 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.25
Nodes (7): i18n, Important Files, Interaction Polish, Menus And Dropdowns, Platform Model, Related UI Context, UI Context

### Community 92 - "CreditCardModule.tsx"
Cohesion: 0.24
Nodes (14): CreditCardModule(), CreditCardState, detectCardBrand(), digitsOnly(), formatCardNumber(), maskCardNumber(), passesLuhn(), PasswordTextbox() (+6 more)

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
Cohesion: 0.22
Nodes (15): authenticate_with_system_impl(), _Block_copy(), _Block_release(), check_system_auth_available(), cstring(), new_la_context(), _NSConcreteStackBlock, objc_class() (+7 more)

### Community 99 - "deriveIdentityClusters.ts"
Cohesion: 0.10
Nodes (25): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+17 more)

### Community 100 - "GoogleDriveClient.ts"
Cohesion: 0.07
Nodes (42): fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), buildMultipartBody(), escapeDriveQueryString(), fetchFile(), fetchUserInfo() (+34 more)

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
Cohesion: 0.08
Nodes (32): @expo/vector-icons, @gorhom/bottom-sheet, Props, ProtectedRoute(), styles, CustomBottomTab(), WalletStackParamList, getFocusedRouteName() (+24 more)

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
Nodes (25): BrandHeaderProps, InlineNoticeProps, react-native-reanimated, react-native-svg, Props, styles, ExpiryOverviewEntry, ExpiryOverviewItem() (+17 more)

### Community 111 - "HomeScreen.tsx"
Cohesion: 0.06
Nodes (38): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, Standard Checklist, Titlebar And Chrome, @react-native-masked-view/masked-view, Handler (+30 more)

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

### Community 121 - "TotpSecretGeneratorScreen.tsx"
Cohesion: 0.21
Nodes (12): RFC-4226, otpauth, buildTotpUri(), formatSecretInBlocks(), generateTotpSecret(), TOTP_SECRET_BYTES, buildOtpauth(), codeFromUri() (+4 more)

### Community 122 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 123 - "CloudProvider.tsx"
Cohesion: 0.19
Nodes (18): CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue, logout() (+10 more)

### Community 124 - "react-i18next"
Cohesion: 0.12
Nodes (27): react-i18next, @react-navigation/native-stack, RootStackParamList, ToolsStackParamList, NavigationWithParent, ParentNavigator, ReturnTab, Stack (+19 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "ModulesEnum"
Cohesion: 0.07
Nodes (29): payload, PasskeyModuleType, PasskeyModuleTypeSchema, regex, ModulesEnum, ADDRESS, ATTACHMENT, COMPANY (+21 more)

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
Cohesion: 0.20
Nodes (15): GeneratorModal(), Props, Props, EmailModule(), styles, PinModule(), UsernameModule(), validateEmail() (+7 more)

### Community 138 - "DigitalCardModuleType.ts"
Cohesion: 0.40
Nodes (4): DIGITAL_CARD_TYPES, DigitalCardModuleType, DigitalCardModuleTypeSchema, regex

### Community 141 - "useSetting"
Cohesion: 0.06
Nodes (38): expo-notifications, AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, AuthProvider(), Props, DEFAULT_KEYS (+30 more)

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "PolicyCheckerScreen.tsx"
Cohesion: 0.27
Nodes (9): checkPolicy(), DEFAULT_POLICY, longestRun(), PasswordPolicy, PolicyRuleId, PolicyRuleResult, MAX_REPEATS, MIN_LENGTHS (+1 more)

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
Cohesion: 0.08
Nodes (35): useVault(), HomeFilterMenu(), Props, ClearCompletedTasksModal(), Props, ClearModulesModal(), Props, DeleteModal() (+27 more)

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "AttachmentPreviewScreen.native.tsx"
Cohesion: 0.19
Nodes (15): expo-image, getAttachmentPreview(), AttachmentPreviewScreen(), AttachmentPreviewScreenProps, getDataUri(), getExtension(), iframeStyle, AttachmentPreviewScreen() (+7 more)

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

### Community 185 - "RecoveryCodesModule.tsx"
Cohesion: 0.17
Nodes (13): RecoveryCodesModule(), splitKeepingRemainder(), styles, tokenize(), Props, QuickSelect(), styles, RecoveryCodeSchema (+5 more)

### Community 189 - "NoteFullscreenEditor.web.tsx"
Cohesion: 0.33
Nodes (5): @monaco-editor/react, MONACO_LANGUAGE_BY_NOTE_LANGUAGE, NoteFullscreenEditor(), Props, styles

### Community 190 - "RandomGeneratorScreen.tsx"
Cohesion: 0.29
Nodes (7): generateUuids(), MAX_UUID_COUNT, randomIntInRange(), RandomRangeResult, COUNTS, Props, RandomGeneratorScreen()

### Community 191 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.20
Nodes (9): Current V1 Behavior, Envelope Design Notes, Goal, Master Password Change, Migration Strategy, Non-Goals, Testing Plan, V2 Behavior (+1 more)

### Community 192 - "appScheme.test.ts"
Cohesion: 0.43
Nodes (5): getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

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
Cohesion: 0.31
Nodes (8): react-qr-code, buildWifiPayload(), escapeWifiValue(), WIFI_SECURITIES, WifiQrOptions, WifiSecurity, Props, QrGeneratorScreen()

### Community 197 - "tab-context.ts"
Cohesion: 0.60
Nodes (5): getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost(), ActiveDomainContext

### Community 198 - "SettingsScreen.tsx"
Cohesion: 0.07
Nodes (41): expo-linear-gradient, simple-icons, useContentProtection(), useDevMode(), AnalysisEntryGradient(), Props, authenticateUser(), invokeTauriSystemAuth() (+33 more)

### Community 199 - "websitePresets.ts"
Cohesion: 0.31
Nodes (7): ValuesTypeSchema, applyWebsitePreset(), findWebsitePresets(), normalize(), searchIndex, websitePresets, websitePresetSchema

### Community 201 - "react-native"
Cohesion: 0.14
Nodes (25): expo-linking, react-native, react-native-paper, FILTERABLE_MODULES, Props, ModuleContainerProps, moduleStyles, AddressState (+17 more)

### Community 202 - "Crypto Context"
Cohesion: 0.33
Nodes (5): Core Files, Critical Rules, Crypto Context, Current Vault Format, Verification

### Community 203 - "mobileUpdater.ts"
Cohesion: 0.33
Nodes (9): shouldUseMobileBinaryUpdater(), checkMobileBinaryUpdate(), compareVersions(), getAppVersion(), getManifestDownloadUrl(), getMobileUpdateManifestUrl(), MobileBinaryUpdate, MobileUpdateManifest (+1 more)

### Community 204 - "NoteModule.tsx"
Cohesion: 0.09
Nodes (26): JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview(), parseInline() (+18 more)

### Community 205 - "ClavisPass Agent Context"
Cohesion: 0.25
Nodes (7): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, ToolsStack()

### Community 206 - "modulePolicy.ts"
Cohesion: 0.17
Nodes (13): buildEntryMeta(), EntryMeta, firstModule(), firstValue(), getSecretFor(), isManagedModule(), MANAGED_MODULE_VALUES, ManagedModules (+5 more)

### Community 207 - "Desktop And Tauri Context"
Cohesion: 0.33
Nodes (5): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Runtime Model, Tauri Responsibilities

### Community 208 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

### Community 209 - "expiry.ts"
Cohesion: 0.47
Nodes (4): ExpiryStatus, formatRelative(), getRelativeInfo(), RelativeExpiryInfo

### Community 210 - "VaultV1.ts"
Cohesion: 0.33
Nodes (5): makeV1AadBytes(), te, V1_AAD_OBJECT, assertPositiveSafeInteger(), VaultV1

### Community 211 - "CircularProgressBar.tsx"
Cohesion: 0.32
Nodes (6): react-native-circular-progress, AnalysisEntry(), Props, CircularProgressBar(), Props, styles

### Community 216 - "EditRowControlsContainer.tsx"
Cohesion: 0.19
Nodes (15): Props, ToolListItem, ToolReorderRow(), dragDropAnimationConfig, Props, Props, ToolsReorderList(), ToolKey (+7 more)

### Community 217 - "AuthReplyBlock"
Cohesion: 0.40
Nodes (3): auth_reply(), AuthReplyBlock, AuthState

### Community 218 - "Security And Vault Context"
Cohesion: 0.33
Nodes (5): Core Files, Master Password Lifetime, Module Policy, Security And Vault Context, UI-Safe Metadata

### Community 219 - "Filter.tsx"
Cohesion: 0.29
Nodes (6): FilterItem, FiltersNarrow, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles

### Community 220 - "ClavisPass Project Context"
Cohesion: 0.33
Nodes (5): ClavisPass Project Context, Context Files, Core Mental Model, First Runtime Files, High-Risk Areas

### Community 221 - "v2/aad.ts"
Cohesion: 0.40
Nodes (4): makeV2PayloadAadBytes(), te, V2_KEYWRAP_AAD_OBJECT, V2_PAYLOAD_AAD_OBJECT

### Community 222 - "VaultProvider"
Cohesion: 0.50
Nodes (4): High-Risk Rules, Vault Session Boundary, Session Boundary, VaultProvider()

### Community 223 - "Pattern.tsx"
Cohesion: 0.50
Nodes (3): react-native-gesture-handler, Pattern(), Props

## Knowledge Gaps
- **134 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1827 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `vaultRecovery.ts`, `package.json`, `KeyGeneratorPanel.tsx`, `AppChip`, `TotpTesterScreen.tsx`, `ToolFields.tsx`, `PolicyCheckerScreen.tsx`, `Sync.tsx`, `ClavisPassHubClient.ts`, `ListItem.tsx`, `SecurityScreen.tsx`, `GoogleDriveLoginButton.tsx`, `riskModel.ts`, `DraggableModulesList.shared.tsx`, `PinGeneratorPanel.tsx`, `withIosGoogleOAuthScheme.js`, `store.ts`, `getModuleData`, `WalletScreen.tsx`, `ThemeProvider.tsx`, `CryptoProvider`, `domain.ts`, `vite.config.ts`, `Login.tsx`, `RandomGeneratorScreen.tsx`, `DevicesScreen.tsx`, `DeviceStorageClient.ts`, `appScheme.test.ts`, `AttachmentModule.tsx`, `QrGeneratorScreen.tsx`, `websitePresets.ts`, `ToolsScreen.tsx`, `hotkeys.ts`, `modulePolicy.ts`, `ConverterScreen.tsx`, `PasswordGeneratorPanel.tsx`, `deriveIdentityClusters.ts`, `GoogleDriveClient.ts`, `HomeScreen.tsx`, `TotpSecretGeneratorScreen.tsx`, `react-i18next`, `ModulesEnum`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Header` be split into smaller, more focused modules?**
  _Cohesion score 0.06308473670141673 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `Header`, `KeyGeneratorPanel.tsx`, `AnimatedPressable`, `FastAccessPositionPicker.tsx`, `AppChip`, `TotpTesterScreen.tsx`, `useSetting`, `ToolFields.tsx`, `PolicyCheckerScreen.tsx`, `isTauri.ts`, `Sync.tsx`, `FastAccess.ts`, `getModule.tsx`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `ListItem.tsx`, `SecurityScreen.tsx`, `LoginScreen.tsx`, `AnalysisDetailScreen.tsx`, `AnalysisScreen.tsx`, `GlobalClipboardSnackbar.tsx`, `WalletScreen.tsx`, `EditScreen.tsx`, `ThemeProvider.tsx`, `AttachmentPreviewScreen.native.tsx`, `RecoveryCodesModule.tsx`, `App.tsx`, `Login.tsx`, `NoteFullscreenEditor.web.tsx`, `DevicesScreen.tsx`, `AttachmentModule.tsx`, `QrGeneratorScreen.tsx`, `SettingsScreen.tsx`, `CustomFieldModule.tsx`, `vitest`, `react-native`, `ToolsScreen.tsx`, `NoteModule.tsx`, `hotkeys.ts`, `Modal`, `CircularProgressBar.tsx`, `EditRowControlsContainer.tsx`, `CreditCardModule.tsx`, `Pattern.tsx`, `PasswordGeneratorPanel.tsx`, `GoogleDriveClient.ts`, `SettingsQuickSelect.tsx`, `ProfileMenu.tsx`, `EditHistoryModal.tsx`, `ref_react`, `HomeScreen.tsx`, `PasswordStrengthLevel`, `TotpSecretGeneratorScreen.tsx`, `react-i18next`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react-native` to `Header`, `package.json`, `useTheme`, `KeyGeneratorPanel.tsx`, `AnimatedPressable`, `FastAccessPositionPicker.tsx`, `AppChip`, `TotpTesterScreen.tsx`, `useSetting`, `ToolFields.tsx`, `PolicyCheckerScreen.tsx`, `isTauri.ts`, `Sync.tsx`, `FastAccess.ts`, `getModule.tsx`, `ClavisPassHubClient.ts`, `UpdateManager.tsx`, `ListItem.tsx`, `SecurityScreen.tsx`, `LoginScreen.tsx`, `AnalysisDetailScreen.tsx`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `PinGeneratorPanel.tsx`, `AnalysisScreen.tsx`, `GlobalClipboardSnackbar.tsx`, `WalletScreen.tsx`, `EditScreen.tsx`, `ThemeProvider.tsx`, `AttachmentPreviewScreen.native.tsx`, `RecoveryCodesModule.tsx`, `App.tsx`, `Login.tsx`, `NoteFullscreenEditor.web.tsx`, `DevicesScreen.tsx`, `AttachmentModule.tsx`, `QrGeneratorScreen.tsx`, `SettingsScreen.tsx`, `CustomFieldModule.tsx`, `ToolsScreen.tsx`, `NoteModule.tsx`, `hotkeys.ts`, `mobileUpdater.ts`, `Modal`, `CircularProgressBar.tsx`, `AndroidSpecific.tsx`, `IosSpecific.tsx`, `WebSpecific.tsx`, `ConverterScreen.tsx`, `EditRowControlsContainer.tsx`, `SearchShortcut.tsx`, `Filter.tsx`, `CreditCardModule.tsx`, `Pattern.tsx`, `PasswordGeneratorPanel.tsx`, `GoogleDriveClient.ts`, `SettingsQuickSelect.tsx`, `ProfileMenu.tsx`, `EditHistoryModal.tsx`, `ref_react`, `HomeScreen.tsx`, `PasswordStrengthLevel`, `TotpSecretGeneratorScreen.tsx`, `container/AnimatedOpacityContainer.tsx`, `CloudProvider.tsx`, `react-i18next`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `ModulesType.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04297924297924298 - nodes in this community are weakly interconnected._