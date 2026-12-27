# Graph Report - ClavisPass  (2026-12-27)

## Corpus Check
- 690 files · ~400,543 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4474 nodes · 13150 edges · 207 communities (158 shown, 49 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d04fe41`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- @react-navigation/native-stack
- dependencies
- ModulesEnum
- SettingsScreen.tsx
- package.json
- BrowserExtensionsScreen.tsx
- KeyGeneratorPanel.tsx
- BrowserBridgeWriteSync.tsx
- ref_react
- IdentityDetailScreen.tsx
- TotpTesterScreen.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- ToolsStack.tsx
- background/index.ts
- shared/bridge.ts
- CloudStorageClient.ts
- ClavisPass Agent Context
- detectTauriEnvironment
- NoteModule.tsx
- expo
- ClavisPassHubClient.ts
- CustomTitlebar.tsx
- write.rs
- scripts
- openVaultKeyEnvelope
- manifest.json
- ObjcId
- forms.ts
- lib.rs
- ClavisPass Native Messaging Bridge
- NavigationContainer.tsx
- vaultRecovery.ts
- commands.rs
- LoginScreen.tsx
- PinGeneratorPanel.tsx
- GoogleDriveLoginButton.tsx
- state.ts
- AnalysisScreen.tsx
- Vault Modules Context
- CloseBehaviorState
- host.rs
- vault.rs
- ToolsScreen.tsx
- release.js
- bitwarden.ts
- useClipboardCopy.ts
- model/types.ts
- ClavisPass Website Marketing Brief
- native_host_registration.rs
- pairing.rs
- VaultProvider.tsx
- Idee: Identity als persönlicher Hauptscreen
- getModuleData
- CloudProvider.tsx
- vite.config.ts
- devDependencies
- prepare-msix.js
- App.tsx
- ChangeMasterPasswordModal.tsx
- protocol.rs
- ClavisPass
- AuthProvider.tsx
- UI Patterns Context
- compilerOptions
- mapKdbxToClavisPass.ts
- webauthn.rs
- screen_lock.rs
- reactNativePaper.tsx
- MainApplication.kt
- AttachmentModule.tsx
- vitest
- Datenschutzerklärung
- autofill-preferences.ts
- store.ts
- Privacy Policy
- hotkeys.ts
- Nutzungsbedingungen
- EditScreen.tsx
- prepare-native-host-sidecar.js
- mergeVaultData.ts
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- DeviceStorageClient.ts
- BrowserBridgePairingPrompt.tsx
- AppChip.tsx
- vaultDevices.ts
- Terms Of Use
- UI Context
- CreditCardModule.tsx
- check-tauri-version-sync.js
- prepare-sodium-16kb.js
- ClavisPass Product Strategy Roadmap
- PasswordGeneratorPanel.tsx
- bundle
- totpSecret.ts
- deriveIdentityClusters.ts
- GoogleDriveClient.ts
- DropboxLoginButton.tsx
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- domain.ts
- plugins
- editHistory.ts
- ValueIconsEnum
- ClavisPass Passkey Management Roadmap
- react-i18next
- ScanScreen.tsx
- reactNative.ts
- CryptoProvider
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- hashText.ts
- tsconfig.json
- Store Release Roadmap
- Vault V2 Key Envelope Roadmap
- errorBus.ts
- isTauri.ts
- jwt.ts
- serve-webauthn-test-page.js
- Sync And Storage Context
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- useTheme
- ListItem.tsx
- BridgeStatusBadge.tsx
- AppearanceSettingsSection.tsx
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
- container/AnimatedOpacityContainer.tsx
- Firefox Store Release Notes
- HomeScreen.tsx
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- Desktop And Tauri Context
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- ClavisPassHubDiscoveryResult.ts
- logger.ts
- CLAUDE.md
- .claude/CLAUDE.md
- tab-context.ts
- v2/aad.ts
- modulePolicy.ts
- serialize
- BrandHeader.tsx
- Website presets
- dependencies
- QrGeneratorScreen.tsx
- InlineNotice.tsx
- SettingInfoButton.tsx
- VaultV1.ts
- RemoteFileContent.ts
- GlobalClipboardSnackbar.tsx
- Crypto Context
- AuthState
- DropdownLayer.web.tsx
- expoVectorIcons.tsx
- bridge_commands.rs

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 341 edges
2. `react-native` - 228 edges
3. `react-native-paper` - 155 edges
4. `react-i18next` - 136 edges
5. `ModulesEnum` - 120 edges
6. `AnimatedPressable` - 84 edges
7. `detectTauriEnvironment()` - 80 edges
8. `Modal()` - 67 edges
9. `AppChip()` - 66 edges
10. `vitest` - 63 edges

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

## Communities (207 total, 49 thin omitted)

### Community 0 - "@react-navigation/native-stack"
Cohesion: 0.07
Nodes (65): Standard Screen Structure, expo-camera, expo-file-system, expo-image, @hello-pangea/dnd, react-native-draggable-flatlist, react-native-pdf, @react-navigation/native (+57 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesEnum"
Cohesion: 0.03
Nodes (92): zod, FastAccessType, FastAccessTypeSchema, AddressModuleTypeSchema, regex, AttachmentFileSchema, AttachmentModuleType, AttachmentModuleTypeSchema (+84 more)

### Community 3 - "SettingsScreen.tsx"
Cohesion: 0.06
Nodes (39): expo-updates, react-native-vector-icons, simple-icons, @tauri-apps/plugin-dialog, useContentProtection(), DevModeContext, DevModeContextType, Props (+31 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (69): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+61 more)

### Community 5 - "BrowserExtensionsScreen.tsx"
Cohesion: 0.17
Nodes (18): SettingsStackParamList, SettingsStack(), Stack, subscribeBrowserExtensionPairingChanges(), ActionButton(), BrowserClientCard(), BrowserExtensionsScreen(), BrowserExtensionsScreenProps (+10 more)

### Community 6 - "KeyGeneratorPanel.tsx"
Cohesion: 0.11
Nodes (31): RFC-4648, CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64(), fromHex() (+23 more)

### Community 7 - "BrowserBridgeWriteSync.tsx"
Cohesion: 0.17
Nodes (17): applyUpdateToEntry(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText(), pickFolder() (+9 more)

### Community 8 - "ref_react"
Cohesion: 0.03
Nodes (80): Interaction Polish, Shared Module UI, @monaco-editor/react, react-native, react-native-circular-progress, react-native-paper, react-native-reanimated, Props (+72 more)

### Community 9 - "IdentityDetailScreen.tsx"
Cohesion: 0.11
Nodes (25): expo-linear-gradient, @react-native-masked-view/masked-view, SecurityStackParamList, Stack, computeSecurityScore(), securityLevelForScore(), IdentityEmailLogo(), IdentityEmailLogoProps (+17 more)

### Community 10 - "TotpTesterScreen.tsx"
Cohesion: 0.25
Nodes (11): RFC-6238, computeTotp(), formatTotpCode(), TOTP_ALGORITHMS, TOTP_DIGITS, TOTP_PERIODS, TotpAlgorithm, TotpResult (+3 more)

### Community 11 - "content/index.ts"
Cohesion: 0.08
Nodes (50): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+42 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (46): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, FillStateCardProps, GetFillDataForEntryPayload, GetPasskeyMetadataForEntryPayload, ExtensionMessage (+38 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (43): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+35 more)

### Community 14 - "ToolsStack.tsx"
Cohesion: 0.12
Nodes (44): ToolsStackParamList, Stack, ChipRowProps, InputProps, OutputProps, ToolButton(), ToolChipRow(), ToolHint() (+36 more)

### Community 15 - "background/index.ts"
Cohesion: 0.10
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.06
Nodes (56): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Desktop bridge, Development, Important note, Working from the repo root (+48 more)

### Community 17 - "CloudStorageClient.ts"
Cohesion: 0.18
Nodes (17): @tauri-apps/plugin-fs, assertUnchangedVault(), pendingVaultOperation, ensureDesktop(), fetchFile(), fetchUserInfo(), getFileName(), pickVaultFile() (+9 more)

### Community 18 - "ClavisPass Agent Context"
Cohesion: 0.22
Nodes (8): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, High-Risk Rules, ToolsStack()

### Community 19 - "detectTauriEnvironment"
Cohesion: 0.09
Nodes (47): @tauri-apps/api, DevModeProvider(), invokeTauriSystemAuthAvailable(), isSystemAuthenticationAvailable(), BrowserBridgeSessionSync(), BrowserBridgeWriteSync(), FastAccessSessionBridge(), FAST_ACCESS_NOTIFICATION_CATEGORY (+39 more)

### Community 20 - "NoteModule.tsx"
Cohesion: 0.04
Nodes (69): ProfileMenu(), Props, PROVIDER_LABEL, AccountAvatar(), Props, getAccountInitial(), useAccountInfo(), FilterItem (+61 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.12
Nodes (35): calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile(), fetchUserInfo(), getConfiguredHostUrl() (+27 more)

### Community 23 - "CustomTitlebar.tsx"
Cohesion: 0.08
Nodes (39): react-native-safe-area-context, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck(), unsubscribeUpdateCheck() (+31 more)

### Community 24 - "write.rs"
Cohesion: 0.09
Nodes (43): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), write_result_store_path() (+35 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "openVaultKeyEnvelope"
Cohesion: 0.22
Nodes (16): decryptText(), encryptText(), decodeRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey(), decryptVaultV1() (+8 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "ObjcId"
Cohesion: 0.19
Nodes (17): auth_reply(), authenticate_with_system_impl(), AuthReplyBlock, _Block_copy(), _Block_release(), check_system_auth_available(), cstring(), new_la_context() (+9 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (34): setupSavePromptListener(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+26 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.08
Nodes (23): Chosen architecture, Chromium and Edge registration, ClavisPass Native Messaging Bridge, Edge verification, Example usage, Expected failure cases, Future hardening, Local development (+15 more)

### Community 32 - "NavigationContainer.tsx"
Cohesion: 0.06
Nodes (50): findStackBackTarget(), RouteLike, StackBackTarget, StateLike, getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, LoginStack() (+42 more)

### Community 33 - "vaultRecovery.ts"
Cohesion: 0.18
Nodes (21): VaultDataTypeSchema, getEmptyData(), DecryptVaultContentResult, generateRecoveryKey(), VaultV1Schema, decryptVaultV2(), KeyEnvelope, VaultV2 (+13 more)

### Community 34 - "commands.rs"
Cohesion: 0.09
Nodes (12): AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system(), BLOCK_HAS_SIGNATURE, BlockDescriptor, CF_UNICODETEXT_FORMAT, get_main_window_hwnd(), LAPOLICY_DEVICE_OWNER_AUTHENTICATION (+4 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.07
Nodes (56): expo-network, react-native-svg, @tauri-apps/plugin-shell, CustomBottomTab(), LeftSideTabBar(), sidebarWidth, styles, LoginStackParamList (+48 more)

### Community 36 - "PinGeneratorPanel.tsx"
Cohesion: 0.21
Nodes (12): LENGTHS, PinGeneratorPanel(), Props, ToolSwitchRow(), clampPinLength(), DEFAULT_PIN_LENGTH, generatePin(), isWeakPin() (+4 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.21
Nodes (19): ANDROID_AUTH_PROMPT_OPTIONS, DESKTOP_OAUTH_PORTS, getMobileRedirectUri(), GoogleDriveLoginButtonContent(), randState(), readTokenResponse(), SCOPES, base64Url() (+11 more)

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "AnalysisScreen.tsx"
Cohesion: 0.05
Nodes (85): expo-crypto, useAuthMaster(), useVault(), FiltersNarrow, useVaultAnalysis(), AnalysisFlags, AnalysisRef, CachedAnalysisItem (+77 more)

### Community 40 - "Vault Modules Context"
Cohesion: 0.40
Nodes (4): Important Boundaries, Reorder Flows, Vault Modules Context, Verification

### Community 41 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.11
Nodes (39): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+31 more)

### Community 44 - "ToolsScreen.tsx"
Cohesion: 0.07
Nodes (50): OverviewEntry, ToolListItem, ToolReorderRow(), dragDropAnimationConfig, Props, ToolsReorderList(), Props, ToolsReorderList() (+42 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "bitwarden.ts"
Cohesion: 0.20
Nodes (24): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+16 more)

### Community 47 - "useClipboardCopy.ts"
Cohesion: 0.15
Nodes (10): setClipboardText(), clipboardClearScheduler, ClipboardContentKind, clipboardOwnership, fingerprintValue(), OwnedClipboardRecord, TrackClipboardCopyOptions, copyWithAutoClear() (+2 more)

### Community 48 - "model/types.ts"
Cohesion: 0.07
Nodes (39): @expo/vector-icons, @kichiyaki/react-native-barcode-generator, @react-navigation/bottom-tabs, react-qr-code, @shopify/flash-list, AppTabsParamList, RootStackParamList, WalletStackParamList (+31 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "native_host_registration.rs"
Cohesion: 0.21
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "VaultProvider.tsx"
Cohesion: 0.11
Nodes (20): VaultContext, VaultData, Props, folder, FolderSchema, FolderType, VaultDataType, VaultEntryTombstoneSchema (+12 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "getModuleData"
Cohesion: 0.10
Nodes (26): Editor(), TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY (+18 more)

### Community 55 - "CloudProvider.tsx"
Cohesion: 0.19
Nodes (19): expo-local-authentication, CloudProvider(), isInvalidGrant(), OAuthRefreshError, Props, StoredAuth, TokenContext, TokenContextValue (+11 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "App.tsx"
Cohesion: 0.06
Nodes (45): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), MainWindowReadySignal(), withAlpha(), expo-notifications (+37 more)

### Community 60 - "ChangeMasterPasswordModal.tsx"
Cohesion: 0.16
Nodes (24): Current Vault Format, Implementation Phases, Login(), removeAuthentication(), consumeSystemAuthAutoUnlockSuppression(), ChangeMasterPasswordModal(), Props, styles (+16 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "AuthProvider.tsx"
Cohesion: 0.14
Nodes (21): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, Props, useAuth(), ScreenLockLogoutController, initScreenLockLogout() (+13 more)

### Community 64 - "UI Patterns Context"
Cohesion: 0.13
Nodes (12): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, Standard Checklist, Chips, Compact Search Behavior, Content Panels (+4 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "mapKdbxToClavisPass.ts"
Cohesion: 0.15
Nodes (22): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+14 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "screen_lock.rs"
Cohesion: 0.13
Nodes (6): CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "AttachmentModule.tsx"
Cohesion: 0.19
Nodes (17): AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes(), getAttachmentIcon(), getFileExtension(), getFileNameFromPath(), getSafeFileName() (+9 more)

### Community 72 - "vitest"
Cohesion: 0.14
Nodes (15): react-test-renderer, vitest, verifyKey, native, Props, update, validateEmail(), target (+7 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.27
Nodes (12): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore(), updateAutofillPolicyForHost() (+4 more)

### Community 75 - "store.ts"
Cohesion: 0.12
Nodes (25): clampWidth(), Props, SettingsQuickSelect(), styles, QuickSelectItem, BooleanDef, DEVICE_RESET_KEYS, EnumDef (+17 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "hotkeys.ts"
Cohesion: 0.09
Nodes (28): suppressNextSystemAuthAutoUnlock(), HotkeyRecorderItem(), Props, beginHotkeyRecording(), emit(), Listener, listeners, subscribeHotkeyRecording() (+20 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "EditScreen.tsx"
Cohesion: 0.07
Nodes (58): Item Surfaces, returnToOriginTab(), extractFastAccessObject(), FixTile(), Props, FolderFilter(), CardItem(), ListItem() (+50 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "mergeVaultData.ts"
Cohesion: 0.17
Nodes (23): VaultEntryTombstone, addLatestTombstones(), areSame(), areVaultDataEqual(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint() (+15 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.22
Nodes (7): BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "DeviceStorageClient.ts"
Cohesion: 0.21
Nodes (19): @react-native-async-storage/async-storage, cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey() (+11 more)

### Community 87 - "BrowserBridgePairingPrompt.tsx"
Cohesion: 0.24
Nodes (12): BrowserBridgePairingPrompt(), PairingAction, PromptButton(), styles, actOnBrowserExtensionPairing(), BrowserExtensionPairingChangeListener, buildBrowserClientKey(), listBrowserExtensionPairings() (+4 more)

### Community 88 - "AppChip.tsx"
Cohesion: 0.12
Nodes (19): CategoryItem(), Props, AddModuleModalCompactFav(), defineModules(), IdsOf, MissingIds, ModuleCategory, ModuleMeta (+11 more)

### Community 89 - "vaultDevices.ts"
Cohesion: 0.23
Nodes (10): daysBetween(), DEFAULT_DEVICE_UI_POLICY, deriveDeviceUiStatus(), DeviceUiPolicy, DeviceUiStatus, earliestIso(), hasSameDeviceIdentity(), normalizeDeviceIdentityPart() (+2 more)

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.29
Nodes (6): i18n, Important Files, Menus And Dropdowns, Platform Model, Related UI Context, UI Context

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

### Community 98 - "totpSecret.ts"
Cohesion: 0.09
Nodes (24): RFC-4226, otpauth, EmailAliasPanel(), Props, Props, buildPlusAddress(), generateAliasTag(), generateUsername() (+16 more)

### Community 99 - "deriveIdentityClusters.ts"
Cohesion: 0.11
Nodes (25): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+17 more)

### Community 100 - "GoogleDriveClient.ts"
Cohesion: 0.11
Nodes (24): fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), buildMultipartBody(), escapeDriveQueryString(), fetchFile(), fetchUserInfo() (+16 more)

### Community 101 - "DropboxLoginButton.tsx"
Cohesion: 0.16
Nodes (13): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, getMobileRedirectUri(), randState(), SCOPES (+5 more)

### Community 102 - "tauri.conf.json"
Cohesion: 0.18
Nodes (10): app, macOSPrivateApi, security, windows, identifier, mainBinaryName, productName, $schema (+2 more)

### Community 103 - "withAndroidApplicationId.js"
Cohesion: 0.20
Nodes (4): fs, path, { withDangerousMod }, { withXcodeProject }

### Community 104 - "build-web-demo.js"
Cohesion: 0.20
Nodes (8): demoDotenvPath, demoEnv, env, fs, path, result, rewriteDemoPublicPaths(), { spawnSync }

### Community 105 - "domain.ts"
Cohesion: 0.24
Nodes (9): buildEntrySuggestions(), normalizeHost(), normalizeLookupHost(), normalizeRpHost(), safeUrl(), scoreUrlMatch(), searchEntries(), EntrySuggestion (+1 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "editHistory.ts"
Cohesion: 0.21
Nodes (13): Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry(), EditHistoryActionType, EditHistoryMeta, EditSessionLogEntry (+5 more)

### Community 108 - "ValueIconsEnum"
Cohesion: 0.14
Nodes (13): ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 109 - "ClavisPass Passkey Management Roadmap"
Cohesion: 0.18
Nodes (10): ClavisPass Passkey Management Roadmap, Core Principles, Phase 0: Architecture Decision, Phase 1: Vault Passkey Module, Phase 3: Import And Export Preparation, Phase 5: Platform Integration, Phase 6: Security, UX, And Verification, Product Scope (+2 more)

### Community 110 - "react-i18next"
Cohesion: 0.05
Nodes (58): react-i18next, react-native-progress, Props, actionStyle, Props, VaultRecoveryDialog(), Props, styles (+50 more)

### Community 111 - "ScanScreen.tsx"
Cohesion: 0.33
Nodes (6): refreshAccessToken(), SessionQrPayload, ScanScreen(), ScanScreenProps, styles, isSessionQrPayload()

### Community 112 - "reactNative.ts"
Cohesion: 0.12
Nodes (12): Animated, AnimatedValue, Dimensions, InteractionManager, Platform, Pressable, ScrollView, StyleSheet (+4 more)

### Community 113 - "CryptoProvider"
Cohesion: 0.12
Nodes (15): base64-js, libsodium-wrappers-sumo, react-native-sodium-jsi, AAD, DecryptTextResult, CryptoProvider, getCryptoProvider(), rnSodiumProvider (+7 more)

### Community 114 - "reactNativeReanimated.tsx"
Cohesion: 0.25
Nodes (4): Animated, AnimatedView, Easing, FadeInDown

### Community 116 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, @types/chrome, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react

### Community 117 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, include

### Community 118 - "hashText.ts"
Cohesion: 0.28
Nodes (7): crypto-js, hashBytes(), HASHERS, HashResult, hashText(), HMACS, WEAK_HASH_ALGORITHMS

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.18
Nodes (10): Current V1 Behavior, Envelope Design Notes, Goal, Master Password Change, Migration Strategy, Non-Goals, Session Boundary, Testing Plan (+2 more)

### Community 122 - "errorBus.ts"
Cohesion: 0.42
Nodes (6): Listener, listeners, subscribeGlobalError(), unsubscribeGlobalError(), GlobalErrorPayload, GlobalErrorSnackbar()

### Community 123 - "isTauri.ts"
Cohesion: 0.13
Nodes (20): expo-screen-capture, Props, ProtectedRoute(), styles, applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue (+12 more)

### Community 124 - "jwt.ts"
Cohesion: 0.60
Nodes (3): decodeJwt(), decodeSegment(), JwtDecodeResult

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "Sync And Storage Context"
Cohesion: 0.25
Nodes (7): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, StoreSchema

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
Cohesion: 0.08
Nodes (74): expo-linking, useTheme(), EditCustomFieldModal(), GeneratorModal(), Props, WifiQRCodeModal(), ModuleContainer(), ModuleContainerProps (+66 more)

### Community 138 - "ListItem.tsx"
Cohesion: 0.11
Nodes (18): papaparse, react-native-gesture-handler, VaultContextType, PendingKdbxFile, Props, styles, decrypt(), ellipsize() (+10 more)

### Community 141 - "AppearanceSettingsSection.tsx"
Cohesion: 0.14
Nodes (18): @react-native-assets/slider, AppearanceSettingsSection(), Props, DarkModeSwitch(), GlassAppearanceSettings(), Preview(), AmbientBackground(), AmbientWash() (+10 more)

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

### Community 174 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "HomeScreen.tsx"
Cohesion: 0.06
Nodes (37): Titlebar And Chrome, expo-constants, ExpiryStatus, formatRelative(), getRelativeInfo(), getStatus(), RelativeExpiryInfo, comparePinnedFirst() (+29 more)

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "Desktop And Tauri Context"
Cohesion: 0.29
Nodes (6): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Fast Access, Runtime Model, Tauri Responsibilities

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

### Community 184 - "ClavisPassHubDiscoveryResult.ts"
Cohesion: 0.29
Nodes (6): ClavisPassHubDiscoveryResult, ClavisPassHubDiscoveryStatus, DiscoveryCheckingResult, DiscoveryErrorResult, DiscoveryIdleResult, DiscoverySuccessResult

### Community 185 - "logger.ts"
Cohesion: 0.20
Nodes (13): expo-sharing, BackupImportButton(), buildFormattedName(), buildVCard(), canExportVCard(), clean(), escapeVCardText(), exportVCard() (+5 more)

### Community 189 - "tab-context.ts"
Cohesion: 0.60
Nodes (5): getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost(), ActiveDomainContext

### Community 190 - "v2/aad.ts"
Cohesion: 0.33
Nodes (5): makeV2KeywrapAadBytes(), makeV2PayloadAadBytes(), te, V2_KEYWRAP_AAD_OBJECT, V2_PAYLOAD_AAD_OBJECT

### Community 191 - "modulePolicy.ts"
Cohesion: 0.08
Nodes (25): Core Files, Master Password Lifetime, Module Policy, Security And Vault Context, UI-Safe Metadata, Vault Session Boundary, ClavisPass Project Context, Context Files (+17 more)

### Community 194 - "Website presets"
Cohesion: 0.40
Nodes (4): Applying a preset, Catalog, Verification, Website presets

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "QrGeneratorScreen.tsx"
Cohesion: 0.39
Nodes (6): buildWifiPayload(), escapeWifiValue(), WIFI_SECURITIES, WifiQrOptions, WifiSecurity, Props

### Community 198 - "SettingInfoButton.tsx"
Cohesion: 0.14
Nodes (16): @gorhom/bottom-sheet, FilterAnalysisModal(), Props, Props, Props, SettingInfo, SettingInfoButton(), styles (+8 more)

### Community 199 - "VaultV1.ts"
Cohesion: 0.33
Nodes (5): makeV1AadBytes(), te, V1_AAD_OBJECT, assertPositiveSafeInteger(), VaultV1

### Community 201 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.38
Nodes (7): Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 202 - "Crypto Context"
Cohesion: 0.40
Nodes (4): Core Files, Critical Rules, Crypto Context, Verification

### Community 208 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

## Knowledge Gaps
- **134 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1841 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `package.json`, `KeyGeneratorPanel.tsx`, `BrowserBridgeWriteSync.tsx`, `ListItem.tsx`, `TotpTesterScreen.tsx`, `AppearanceSettingsSection.tsx`, `PolicyCheckerScreen.tsx`, `ClavisPassHubClient.ts`, `NavigationContainer.tsx`, `vaultRecovery.ts`, `PinGeneratorPanel.tsx`, `GoogleDriveLoginButton.tsx`, `AnalysisScreen.tsx`, `withIosGoogleOAuthScheme.js`, `ToolsScreen.tsx`, `bitwarden.ts`, `HomeScreen.tsx`, `VaultProvider.tsx`, `getModuleData`, `vite.config.ts`, `QrGeneratorScreen.tsx`, `store.ts`, `hotkeys.ts`, `DeviceStorageClient.ts`, `vaultDevices.ts`, `PasswordGeneratorPanel.tsx`, `totpSecret.ts`, `GoogleDriveClient.ts`, `DropboxLoginButton.tsx`, `domain.ts`, `CryptoProvider`, `hashText.ts`, `jwt.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `@react-navigation/native-stack` be split into smaller, more focused modules?**
  _Cohesion score 0.06798623063683305 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `@react-navigation/native-stack`, `SettingsScreen.tsx`, `BrowserExtensionsScreen.tsx`, `KeyGeneratorPanel.tsx`, `ref_react`, `IdentityDetailScreen.tsx`, `ListItem.tsx`, `TotpTesterScreen.tsx`, `AppearanceSettingsSection.tsx`, `ToolsStack.tsx`, `PolicyCheckerScreen.tsx`, `detectTauriEnvironment`, `NoteModule.tsx`, `CustomTitlebar.tsx`, `NavigationContainer.tsx`, `LoginScreen.tsx`, `AnalysisScreen.tsx`, `ToolsScreen.tsx`, `model/types.ts`, `HomeScreen.tsx`, `VaultProvider.tsx`, `App.tsx`, `ChangeMasterPasswordModal.tsx`, `AuthProvider.tsx`, `QrGeneratorScreen.tsx`, `SettingInfoButton.tsx`, `AttachmentModule.tsx`, `GlobalClipboardSnackbar.tsx`, `store.ts`, `hotkeys.ts`, `EditScreen.tsx`, `BrowserBridgePairingPrompt.tsx`, `AppChip.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `react-i18next`, `ScanScreen.tsx`, `errorBus.ts`, `isTauri.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `@react-navigation/native-stack`, `SettingsScreen.tsx`, `package.json`, `BrowserExtensionsScreen.tsx`, `KeyGeneratorPanel.tsx`, `IdentityDetailScreen.tsx`, `ListItem.tsx`, `useTheme`, `TotpTesterScreen.tsx`, `AppearanceSettingsSection.tsx`, `ToolsStack.tsx`, `PolicyCheckerScreen.tsx`, `detectTauriEnvironment`, `NoteModule.tsx`, `CustomTitlebar.tsx`, `NavigationContainer.tsx`, `LoginScreen.tsx`, `PinGeneratorPanel.tsx`, `GoogleDriveLoginButton.tsx`, `AnalysisScreen.tsx`, `ToolsScreen.tsx`, `container/AnimatedOpacityContainer.tsx`, `model/types.ts`, `HomeScreen.tsx`, `VaultProvider.tsx`, `CloudProvider.tsx`, `logger.ts`, `App.tsx`, `ChangeMasterPasswordModal.tsx`, `AuthProvider.tsx`, `QrGeneratorScreen.tsx`, `SettingInfoButton.tsx`, `AttachmentModule.tsx`, `GlobalClipboardSnackbar.tsx`, `store.ts`, `hotkeys.ts`, `EditScreen.tsx`, `BrowserBridgePairingPrompt.tsx`, `AppChip.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `totpSecret.ts`, `DropboxLoginButton.tsx`, `react-i18next`, `ScanScreen.tsx`, `errorBus.ts`, `isTauri.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `ModulesEnum` be split into smaller, more focused modules?**
  _Cohesion score 0.03273938867159206 - nodes in this community are weakly interconnected._