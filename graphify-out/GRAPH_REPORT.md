# Graph Report - ClavisPass  (2026-12-27)

## Corpus Check
- 677 files · ~395,161 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4406 nodes · 12924 edges · 212 communities (164 shown, 48 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 204 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0de742de`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- model/types.ts
- dependencies
- ModulesEnum
- zod
- package.json
- useSetting
- KeyGeneratorPanel.tsx
- BrowserBridgeWriteSync.tsx
- react-native-paper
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
- CustomTitlebar.tsx
- write.rs
- scripts
- VaultV2.ts
- manifest.json
- deriveIdentityClusters.ts
- forms.ts
- lib.rs
- ClavisPass Native Messaging Bridge
- authenticateUser.ts
- native_host_registration.rs
- commands.rs
- LoginScreen.tsx
- AnalysisDetailScreen.tsx
- GoogleDriveLoginButton.tsx
- state.ts
- ListItem.tsx
- DraggableModulesList.shared.tsx
- PinGeneratorPanel.tsx
- host.rs
- vault.rs
- store.ts
- release.js
- ValuesType.ts
- isTauri.ts
- CardDetailsScreen.tsx
- ClavisPass Website Marketing Brief
- ThemeProvider.tsx
- pairing.rs
- mergeVaultData.ts
- Idee: Identity als persönlicher Hauptscreen
- Sync.tsx
- domain.ts
- vite.config.ts
- devDependencies
- prepare-msix.js
- App.tsx
- Login.tsx
- protocol.rs
- ClavisPass
- AnalysisScreen.tsx
- Import.tsx
- compilerOptions
- mapKdbxToClavisPass.ts
- webauthn.rs
- bitwarden.ts
- reactNativePaper.tsx
- MainApplication.kt
- NavigationContainer.tsx
- vitest
- Datenschutzerklärung
- autofill-preferences.ts
- ToolsScreen.tsx
- Privacy Policy
- hotkeys.ts
- Nutzungsbedingungen
- useTheme
- prepare-native-host-sidecar.js
- AnimatedLoginVisual.tsx
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- Vault V2 Key Envelope Roadmap
- useIsTauriEnvironment
- GoogleDriveClient.ts
- verifyVaultV1Provider.ts
- Terms Of Use
- UI Context
- CreditCardModule.tsx
- check-tauri-version-sync.js
- prepare-sodium-16kb.js
- ClavisPass Product Strategy Roadmap
- PasswordGeneratorPanel.tsx
- bundle
- hashText.ts
- Identity Management Concept
- DeviceStorageClient.ts
- SettingsQuickSelect.tsx
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- ref_react
- plugins
- editHistory.ts
- ValueIconsEnum
- screen_lock.rs
- EmailAliasPanel.tsx
- SettingsScreen.tsx
- Sync And Storage Context
- reactNative.ts
- reactNativeReanimated.tsx
- reactNavigationNative.ts
- devDependencies
- compilerOptions
- ClavisPassHubDiscoveryResult.ts
- tsconfig.json
- Store Release Roadmap
- vcardExport.ts
- container/AnimatedOpacityContainer.tsx
- LocalFileClient.ts
- ClavisPass Agent Context
- serve-webauthn-test-page.js
- UI Patterns Context
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- detectTauriEnvironment
- ExpiryNotificationScheduler.tsx
- BridgeStatusBadge.tsx
- bridge_commands.rs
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
- AttachmentPreviewScreen.native.tsx
- Firefox Store Release Notes
- react-i18next
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- AppHandle
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- DocumentTypeEnum
- path.rs
- CLAUDE.md
- .claude/CLAUDE.md
- Vault Modules Context
- AuthProvider.tsx
- GlobalClipboardSnackbar.tsx
- DropboxLoginButton.tsx
- VaultProvider.tsx
- Website presets
- dependencies
- qrPayload.ts
- tab-context.ts
- TotpSecretGeneratorScreen.tsx
- errorBus.ts
- RemoteFileContent.ts
- getModule.tsx
- Crypto Context
- jwt.ts
- Desktop And Tauri Context
- AuthState
- expiry.ts
- pkce.web.ts
- BrandHeader.tsx
- InlineNotice.tsx
- DropdownLayer.web.tsx
- expoVectorIcons.tsx

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 336 edges
2. `react-native` - 223 edges
3. `react-native-paper` - 153 edges
4. `react-i18next` - 133 edges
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
- `High-Risk Rules` --references--> `VaultProvider()`  [INFERRED]
  AGENTS.md → src/app/providers/VaultProvider.tsx

## Import Cycles
- None detected.

## Communities (212 total, 48 thin omitted)

### Community 0 - "model/types.ts"
Cohesion: 0.06
Nodes (66): expo-camera, @hello-pangea/dnd, react-native-draggable-flatlist, @react-native-masked-view/masked-view, react-native-safe-area-context, @react-navigation/native, @react-navigation/native-stack, AppTabsParamList (+58 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesEnum"
Cohesion: 0.03
Nodes (75): DIGITAL_CARD_TYPES, AddressModuleTypeSchema, regex, CompanyModuleTypeSchema, regex, CreditCardModuleTypeSchema, regex, CustomFieldModuleTypeSchema (+67 more)

### Community 3 - "zod"
Cohesion: 0.12
Nodes (28): zod, getEmptyData(), DecryptVaultContentResult, DEFAULT_ENCRYPT_MODE, EncryptMode, EncryptVaultContentResult, getCryptoProvider(), generateRecoveryKey() (+20 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (74): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+66 more)

### Community 5 - "useSetting"
Cohesion: 0.07
Nodes (40): react-native-reanimated, SettingsStackParamList, SettingsStack(), Stack, DEFAULT_KEYS, SettingsContext, SettingsContextValue, SettingsState (+32 more)

### Community 6 - "KeyGeneratorPanel.tsx"
Cohesion: 0.12
Nodes (30): RFC-4648, @react-native-assets/slider, CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64() (+22 more)

### Community 7 - "BrowserBridgeWriteSync.tsx"
Cohesion: 0.15
Nodes (20): applyUpdateToEntry(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText(), pickFolder() (+12 more)

### Community 8 - "react-native-paper"
Cohesion: 0.05
Nodes (62): react-native-paper, IdentityEmailLogo(), IdentityEmailLogoProps, styles, getDefaultIdentityName(), FixTile(), Props, Props (+54 more)

### Community 9 - "ProfileMenu.tsx"
Cohesion: 0.21
Nodes (12): @expo/vector-icons, ProfileMenu(), Props, PROVIDER_LABEL, AccountAvatar(), Props, getAccountInitial(), Handler (+4 more)

### Community 10 - "TotpTesterScreen.tsx"
Cohesion: 0.23
Nodes (12): RFC-6238, otpauth, computeTotp(), formatTotpCode(), TOTP_ALGORITHMS, TOTP_DIGITS, TOTP_PERIODS, TotpAlgorithm (+4 more)

### Community 11 - "content/index.ts"
Cohesion: 0.08
Nodes (48): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+40 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.06
Nodes (44): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, FillStateCardProps, ExtensionMessage, isExtensionMessage(), MessageMap (+36 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (43): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+35 more)

### Community 14 - "ToolsStack.tsx"
Cohesion: 0.13
Nodes (41): ToolsStackParamList, Stack, ChipRowProps, InputProps, OutputProps, ToolButton(), ToolChipRow(), ToolHint() (+33 more)

### Community 15 - "background/index.ts"
Cohesion: 0.09
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.05
Nodes (62): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizePasskeyMetadata(), normalizePasskeyRequestCandidates() (+54 more)

### Community 17 - "AttachmentModule.tsx"
Cohesion: 0.31
Nodes (12): AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes(), getAttachmentIcon(), getFileExtension(), getSafeFileName(), pickMobileAttachment() (+4 more)

### Community 18 - "NoteModule.tsx"
Cohesion: 0.10
Nodes (23): JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview(), parseInline() (+15 more)

### Community 19 - "FastAccess.ts"
Cohesion: 0.10
Nodes (38): @tauri-apps/api, invokeTauriSystemAuth(), invokeTauriSystemAuthAvailable(), FastAccessSessionBridge(), MobileFastAccessOverlay(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT (+30 more)

### Community 20 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.12
Nodes (36): calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile(), fetchUserInfo(), getConfiguredHostUrl() (+28 more)

### Community 23 - "CustomTitlebar.tsx"
Cohesion: 0.08
Nodes (39): expo-updates, @tauri-apps/plugin-process, @tauri-apps/plugin-updater, Listener, listeners, publishUpdateCheck(), subscribeUpdateCheck(), unsubscribeUpdateCheck() (+31 more)

### Community 24 - "write.rs"
Cohesion: 0.10
Nodes (35): as_io_error(), BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser, BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult (+27 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "VaultV2.ts"
Cohesion: 0.17
Nodes (25): decryptText(), encryptText(), CryptoProvider, decodeRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey() (+17 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "deriveIdentityClusters.ts"
Cohesion: 0.29
Nodes (11): buildPasswordUseCounts(), deriveIdentityClusters(), entryHasSimplePasswordRisk(), getEntryDomains(), getEntryModuleTypes(), getEntryPasswordValues(), getEntrySignals(), getModuleValue() (+3 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (36): getPrimaryPasswordField(), setupSavePromptListener(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId() (+28 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.06
Nodes (29): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root, Chosen architecture (+21 more)

### Community 32 - "authenticateUser.ts"
Cohesion: 0.36
Nodes (10): expo-local-authentication, CloudProvider(), isInvalidGrant(), loadAuthentication(), getData(), getTauriCore(), getWebStorageKey(), removeData() (+2 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.18
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.09
Nodes (23): auth_reply(), AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system_impl(), AuthReplyBlock, _Block_copy(), BLOCK_HAS_SIGNATURE, _Block_release() (+15 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.09
Nodes (47): LoginStackParamList, Stack, OAuthRefreshError, Props, StoredAuth, TokenContext, useToken(), OnlineContext (+39 more)

### Community 36 - "AnalysisDetailScreen.tsx"
Cohesion: 0.05
Nodes (67): expo-crypto, useAuthMaster(), useVaultAnalysis(), AnalysisFlags, AnalysisRef, CachedAnalysisItem, CacheResult, PasswordStrengthLevel (+59 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.21
Nodes (18): expo-web-browser, ANDROID_AUTH_PROMPT_OPTIONS, DESKTOP_OAUTH_PORTS, getMobileRedirectUri(), GoogleDriveLoginButtonContent(), randState(), readTokenResponse(), SCOPES (+10 more)

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "ListItem.tsx"
Cohesion: 0.08
Nodes (36): Interaction Polish, Item Surfaces, Shared Module UI, expo-image, @kichiyaki/react-native-barcode-generator, react-native-gesture-handler, Pattern(), Props (+28 more)

### Community 40 - "DraggableModulesList.shared.tsx"
Cohesion: 0.16
Nodes (20): NativeDragHandleScrollLockProvider(), WebDragHandlePropsProvider(), dragDropAnimationConfig, DraggableModulesList(), DraggableModulesFooter(), DraggableModulesListProps, draggableModulesListStyles, FooterProps (+12 more)

### Community 41 - "PinGeneratorPanel.tsx"
Cohesion: 0.21
Nodes (12): LENGTHS, PinGeneratorPanel(), Props, ToolSwitchRow(), clampPinLength(), DEFAULT_PIN_LENGTH, generatePin(), isWeakPin() (+4 more)

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.11
Nodes (39): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+31 more)

### Community 44 - "store.ts"
Cohesion: 0.14
Nodes (21): @react-native-async-storage/async-storage, BooleanDef, DataKey, DEVICE_RESET_KEYS, EnumDef, get(), isModulesEnumValue(), JsonDef (+13 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "ValuesType.ts"
Cohesion: 0.09
Nodes (34): papaparse, decrypt(), Editor(), native, FolderSchema, TemplateEnum, BANK_ACCOUNT, BLANK (+26 more)

### Community 47 - "isTauri.ts"
Cohesion: 0.15
Nodes (16): getClipboardText(), setClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText(), ClipboardContentKind, clipboardOwnership, fingerprintValue() (+8 more)

### Community 48 - "CardDetailsScreen.tsx"
Cohesion: 0.20
Nodes (15): NavigationWithParent, ParentNavigator, ReturnTab, returnToOriginTab(), DigitalCardPalette, extractUrlFromEntry(), getHostnameLabel(), getReadableTextColor() (+7 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "ThemeProvider.tsx"
Cohesion: 0.07
Nodes (30): @monaco-editor/react, react-native-circular-progress, Props, ThemeContext, ThemeContextType, AnalysisEntry(), Props, AnalysisEntryGradient() (+22 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.09
Nodes (34): folder, VaultDataType, VaultDataTypeSchema, VaultEntryTombstone, VaultEntryTombstoneSchema, VaultSessionState, addLatestTombstones(), areSame() (+26 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "Sync.tsx"
Cohesion: 0.12
Nodes (29): Current Vault Format, Implementation Phases, Props, Sync(), VaultDeviceSchema, VaultDeviceType, createVaultDeviceId(), DeviceIdentity (+21 more)

### Community 55 - "domain.ts"
Cohesion: 0.24
Nodes (10): buildEntrySuggestions(), normalizeHost(), normalizeLookupHost(), normalizeRpHost(), safeUrl(), scoreUrlMatch(), searchEntries(), validateWebAuthnRpId() (+2 more)

### Community 57 - "devDependencies"
Cohesion: 0.09
Nodes (23): devDependencies, @babel/core, eslint, eslint-config-universe, patch-package, prettier, react-test-renderer, @tauri-apps/cli (+15 more)

### Community 58 - "prepare-msix.js"
Cohesion: 0.10
Nodes (16): appExe, appVersion, assetsOutputDir, createUnplatedTargetSizeIcons(), escapePowerShellSingleQuoted(), fs, manifest, manifestSource (+8 more)

### Community 59 - "App.tsx"
Cohesion: 0.08
Nodes (34): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), MainWindowReadySignal(), withAlpha(), Fast Access (+26 more)

### Community 60 - "Login.tsx"
Cohesion: 0.13
Nodes (31): Login(), Props, actionStyle, Props, VaultRecoveryDialog(), removeAuthentication(), consumeSystemAuthAutoUnlockSuppression(), ChangeMasterPasswordModal() (+23 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "AnalysisScreen.tsx"
Cohesion: 0.08
Nodes (35): @react-navigation/bottom-tabs, CustomBottomTab(), LeftSideTabBar(), SecurityStackParamList, HomeStack(), SecurityStack(), Stack, Tab (+27 more)

### Community 64 - "Import.tsx"
Cohesion: 0.12
Nodes (23): PendingKdbxFile, Props, styles, dragDropAnimationConfig, DraggableFolderList(), FolderDragHandle(), fullWidthDividerStyle, Props (+15 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "mapKdbxToClavisPass.ts"
Cohesion: 0.12
Nodes (26): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+18 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "bitwarden.ts"
Cohesion: 0.20
Nodes (24): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+16 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "NavigationContainer.tsx"
Cohesion: 0.11
Nodes (22): Props, ProtectedRoute(), styles, getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, LoginStack(), TabNavigator() (+14 more)

### Community 72 - "vitest"
Cohesion: 0.25
Nodes (9): react-test-renderer, vitest, verifyKey, update, devices, setPlatform(), renderBare(), renderWithAppProviders() (+1 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.27
Nodes (12): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore(), updateAutofillPolicyForHost() (+4 more)

### Community 75 - "ToolsScreen.tsx"
Cohesion: 0.23
Nodes (17): OverviewEntry, addTool(), getAvailableTools(), getDefaultEnabledTools(), moveTool(), normalizeEnabledTools(), removeTool(), DEFAULT_ENABLED_TOOLS (+9 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "hotkeys.ts"
Cohesion: 0.17
Nodes (14): ACTIONS, BLOCKED_HOTKEYS, DEFAULT_HOTKEYS, getDefaultHotkeys(), HotkeyAction, hotkeyFromKeyboardEvent(), HotkeyPlatform, HotkeySettings (+6 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "useTheme"
Cohesion: 0.06
Nodes (62): react-qr-code, useTheme(), FilterAnalysisModal(), Props, Props, styles, VaultRecoverySetupDialog(), Props (+54 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "AnimatedLoginVisual.tsx"
Cohesion: 0.18
Nodes (9): expo-linear-gradient, react-native-svg, AnimatedLoginVisual(), Props, styles, AnimatedLogo(), AnimatedRect, styles (+1 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.24
Nodes (8): session_store_path(), BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.18
Nodes (10): Current V1 Behavior, Envelope Design Notes, Goal, Master Password Change, Migration Strategy, Non-Goals, Session Boundary, Testing Plan (+2 more)

### Community 87 - "useIsTauriEnvironment"
Cohesion: 0.15
Nodes (16): react-native-vector-icons, DevModeContext, DevModeContextType, DevModeProvider(), Props, useDevMode(), SettingsFooter(), useIsTauriEnvironment() (+8 more)

### Community 88 - "GoogleDriveClient.ts"
Cohesion: 0.11
Nodes (26): fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), buildMultipartBody(), escapeDriveQueryString(), fetchFile(), fetchUserInfo() (+18 more)

### Community 89 - "verifyVaultV1Provider.ts"
Cohesion: 0.11
Nodes (14): base64-js, libsodium-wrappers-sumo, react-native-sodium-jsi, AAD, DecryptTextResult, getCryptoProvider(), rnSodiumProvider, td (+6 more)

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.29
Nodes (6): i18n, Important Files, Menus And Dropdowns, Platform Model, Related UI Context, UI Context

### Community 92 - "CreditCardModule.tsx"
Cohesion: 0.24
Nodes (14): CreditCardModule(), CreditCardState, detectCardBrand(), digitsOnly(), formatCardNumber(), maskCardNumber(), passesLuhn(), CreditCardModuleType (+6 more)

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

### Community 98 - "hashText.ts"
Cohesion: 0.28
Nodes (7): crypto-js, hashBytes(), HASHERS, HashResult, hashText(), HMACS, WEAK_HASH_ALGORITHMS

### Community 99 - "Identity Management Concept"
Cohesion: 0.13
Nodes (14): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+6 more)

### Community 100 - "DeviceStorageClient.ts"
Cohesion: 0.27
Nodes (15): cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey(), isVersionedRecoveryVault() (+7 more)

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

### Community 105 - "ref_react"
Cohesion: 0.05
Nodes (45): react-native, FilterItem, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles, Props, ExpiryOverviewEntry (+37 more)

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

### Community 110 - "EmailAliasPanel.tsx"
Cohesion: 0.14
Nodes (17): EmailAliasPanel(), Props, Props, buildPlusAddress(), generateAliasTag(), generateUsername(), PlusAddressResult, UsernameStyle (+9 more)

### Community 111 - "SettingsScreen.tsx"
Cohesion: 0.05
Nodes (68): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, Standard Checklist, Headers, Standard Screen Structure, Titlebar And Chrome (+60 more)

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

### Community 118 - "ClavisPassHubDiscoveryResult.ts"
Cohesion: 0.29
Nodes (6): ClavisPassHubDiscoveryResult, ClavisPassHubDiscoveryStatus, DiscoveryCheckingResult, DiscoveryErrorResult, DiscoveryIdleResult, DiscoverySuccessResult

### Community 119 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, moduleResolution, strict, exclude, extends

### Community 120 - "Store Release Roadmap"
Cohesion: 0.17
Nodes (11): Apple Developer Program, Arratel Setup Plan, Chrome Web Store, Goals, Google Play, Microsoft Store, Publisher Naming, References (+3 more)

### Community 121 - "vcardExport.ts"
Cohesion: 0.21
Nodes (16): expo-sharing, @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, Import(), getFileNameFromPath(), pickDesktopAttachment(), saveDesktopAttachment(), buildFormattedName() (+8 more)

### Community 122 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 123 - "LocalFileClient.ts"
Cohesion: 0.18
Nodes (14): TokenContextValue, ensureDesktop(), fetchFile(), fetchUserInfo(), getFileName(), pickVaultFile(), uploadFile(), FetchFileParams (+6 more)

### Community 124 - "ClavisPass Agent Context"
Cohesion: 0.22
Nodes (8): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, High-Risk Rules, ToolsStack()

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "UI Patterns Context"
Cohesion: 0.29
Nodes (6): Chips, Compact Search Behavior, Content Panels, Current Visual Direction, UI Patterns Context, Verification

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

### Community 137 - "detectTauriEnvironment"
Cohesion: 0.15
Nodes (19): applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider(), useContentProtection(), BrowserBridgePairingPrompt(), PairingAction (+11 more)

### Community 138 - "ExpiryNotificationScheduler.tsx"
Cohesion: 0.24
Nodes (10): expo-notifications, buildPendingExpiryReminders(), cancelScheduledExpiryReminders(), configureNotificationHandler(), ExpiryNotificationScheduler(), getReminderDate(), PendingExpiryReminder, ExpiryModuleType (+2 more)

### Community 141 - "bridge_commands.rs"
Cohesion: 0.15
Nodes (8): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing()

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

### Community 174 - "AttachmentPreviewScreen.native.tsx"
Cohesion: 0.15
Nodes (17): expo-file-system, react-native-pdf, getAttachmentPreview(), previews, AttachmentPreviewScreen(), AttachmentPreviewScreenProps, getDataUri(), getExtension() (+9 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "react-i18next"
Cohesion: 0.08
Nodes (41): react-i18next, Corner, CornerOption(), FastAccessPosition, FastAccessPositionPicker(), Props, GlassAppearanceSettings(), Preview() (+33 more)

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "AppHandle"
Cohesion: 0.33
Nodes (6): authenticate_with_system(), get_main_window_hwnd(), reset_window_size(), set_content_protection(), TrayMenuLabels, update_tray_menu()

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
Cohesion: 0.43
Nodes (7): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), write_request_store_path(), write_result_store_path()

### Community 189 - "Vault Modules Context"
Cohesion: 0.40
Nodes (4): Important Boundaries, Reorder Flows, Vault Modules Context, Verification

### Community 190 - "AuthProvider.tsx"
Cohesion: 0.22
Nodes (10): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, AuthProvider(), Props, ScreenLockLogoutController, initScreenLockLogout() (+2 more)

### Community 191 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.20
Nodes (9): clipboardClearScheduler, Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, ClipboardLifecycleCleanup(), GlobalClipboardSnackbar() (+1 more)

### Community 192 - "DropboxLoginButton.tsx"
Cohesion: 0.17
Nodes (12): expo-auth-session, expo-random, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, getMobileRedirectUri(), randState(), SCOPES, getAppRedirectUri() (+4 more)

### Community 193 - "VaultProvider.tsx"
Cohesion: 0.08
Nodes (28): Core Files, Master Password Lifetime, Module Policy, Security And Vault Context, UI-Safe Metadata, Vault Session Boundary, ClavisPass Project Context, Context Files (+20 more)

### Community 194 - "Website presets"
Cohesion: 0.40
Nodes (4): Applying a preset, Catalog, Verification, Website presets

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "qrPayload.ts"
Cohesion: 0.43
Nodes (5): buildWifiPayload(), escapeWifiValue(), WIFI_SECURITIES, WifiQrOptions, WifiSecurity

### Community 197 - "tab-context.ts"
Cohesion: 0.60
Nodes (5): getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost(), ActiveDomainContext

### Community 198 - "TotpSecretGeneratorScreen.tsx"
Cohesion: 0.26
Nodes (9): RFC-4226, buildTotpUri(), formatSecretInBlocks(), generateTotpSecret(), TOTP_SECRET_BYTES, buildOtpauth(), TotpAlgo, Props (+1 more)

### Community 199 - "errorBus.ts"
Cohesion: 0.42
Nodes (6): Listener, listeners, subscribeGlobalError(), unsubscribeGlobalError(), GlobalErrorPayload, GlobalErrorSnackbar()

### Community 201 - "getModule.tsx"
Cohesion: 0.05
Nodes (79): FastAccessType, FastAccessTypeSchema, GeneratorModal(), Props, ModuleContainer(), ModuleContainerProps, moduleStyles, AddressModule() (+71 more)

### Community 202 - "Crypto Context"
Cohesion: 0.40
Nodes (4): Core Files, Critical Rules, Crypto Context, Verification

### Community 203 - "jwt.ts"
Cohesion: 0.60
Nodes (3): decodeJwt(), decodeSegment(), JwtDecodeResult

### Community 207 - "Desktop And Tauri Context"
Cohesion: 0.33
Nodes (5): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Runtime Model, Tauri Responsibilities

### Community 209 - "expiry.ts"
Cohesion: 0.47
Nodes (4): ExpiryStatus, formatRelative(), getRelativeInfo(), RelativeExpiryInfo

### Community 210 - "pkce.web.ts"
Cohesion: 0.80
Nodes (4): base64Url(), createPkcePair(), randomBytes(), toCodeChallenge()

## Knowledge Gaps
- **134 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1823 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `zod`, `package.json`, `KeyGeneratorPanel.tsx`, `BrowserBridgeWriteSync.tsx`, `TotpTesterScreen.tsx`, `PolicyCheckerScreen.tsx`, `ClavisPassHubClient.ts`, `deriveIdentityClusters.ts`, `AnalysisDetailScreen.tsx`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `PinGeneratorPanel.tsx`, `withIosGoogleOAuthScheme.js`, `store.ts`, `ValuesType.ts`, `mergeVaultData.ts`, `Sync.tsx`, `domain.ts`, `vite.config.ts`, `Login.tsx`, `DropboxLoginButton.tsx`, `VaultProvider.tsx`, `bitwarden.ts`, `qrPayload.ts`, `TotpSecretGeneratorScreen.tsx`, `getModule.tsx`, `ToolsScreen.tsx`, `jwt.ts`, `hotkeys.ts`, `useIsTauriEnvironment`, `GoogleDriveClient.ts`, `verifyVaultV1Provider.ts`, `PasswordGeneratorPanel.tsx`, `hashText.ts`, `DeviceStorageClient.ts`, `EmailAliasPanel.tsx`, `SettingsScreen.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `model/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05757286192068801 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `model/types.ts`, `package.json`, `useSetting`, `KeyGeneratorPanel.tsx`, `react-native-paper`, `ProfileMenu.tsx`, `detectTauriEnvironment`, `ExpiryNotificationScheduler.tsx`, `TotpTesterScreen.tsx`, `ToolsStack.tsx`, `PolicyCheckerScreen.tsx`, `AttachmentModule.tsx`, `NoteModule.tsx`, `FastAccess.ts`, `CustomTitlebar.tsx`, `authenticateUser.ts`, `LoginScreen.tsx`, `AnalysisDetailScreen.tsx`, `GoogleDriveLoginButton.tsx`, `ListItem.tsx`, `DraggableModulesList.shared.tsx`, `PinGeneratorPanel.tsx`, `AttachmentPreviewScreen.native.tsx`, `isTauri.ts`, `react-i18next`, `CardDetailsScreen.tsx`, `ThemeProvider.tsx`, `Sync.tsx`, `App.tsx`, `Login.tsx`, `AuthProvider.tsx`, `AnalysisScreen.tsx`, `Import.tsx`, `DropboxLoginButton.tsx`, `GlobalClipboardSnackbar.tsx`, `TotpSecretGeneratorScreen.tsx`, `NavigationContainer.tsx`, `errorBus.ts`, `getModule.tsx`, `ToolsScreen.tsx`, `useTheme`, `AnimatedLoginVisual.tsx`, `useIsTauriEnvironment`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `DeviceStorageClient.ts`, `SettingsQuickSelect.tsx`, `EmailAliasPanel.tsx`, `SettingsScreen.tsx`, `vcardExport.ts`, `container/AnimatedOpacityContainer.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `model/types.ts`, `useSetting`, `KeyGeneratorPanel.tsx`, `react-native-paper`, `ProfileMenu.tsx`, `detectTauriEnvironment`, `TotpTesterScreen.tsx`, `ToolsStack.tsx`, `PolicyCheckerScreen.tsx`, `AttachmentModule.tsx`, `NoteModule.tsx`, `FastAccess.ts`, `CustomTitlebar.tsx`, `LoginScreen.tsx`, `AnalysisDetailScreen.tsx`, `ListItem.tsx`, `AttachmentPreviewScreen.native.tsx`, `react-i18next`, `CardDetailsScreen.tsx`, `ThemeProvider.tsx`, `Sync.tsx`, `App.tsx`, `Login.tsx`, `AnalysisScreen.tsx`, `Import.tsx`, `GlobalClipboardSnackbar.tsx`, `TotpSecretGeneratorScreen.tsx`, `NavigationContainer.tsx`, `vitest`, `getModule.tsx`, `errorBus.ts`, `ToolsScreen.tsx`, `AnimatedLoginVisual.tsx`, `useIsTauriEnvironment`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `SettingsQuickSelect.tsx`, `ref_react`, `SettingsScreen.tsx`, `vcardExport.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `ModulesEnum` be split into smaller, more focused modules?**
  _Cohesion score 0.03342683496961197 - nodes in this community are weakly interconnected._