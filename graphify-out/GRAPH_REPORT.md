# Graph Report - ClavisPass  (2026-12-27)

## Corpus Check
- 676 files · ~395,121 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4403 nodes · 12925 edges · 219 communities (170 shown, 49 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 204 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `56645153`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useTheme
- dependencies
- ModulesEnum
- zod
- package.json
- AddModuleModal.tsx
- KeyGeneratorPanel.tsx
- BrowserBridgeWriteSync.tsx
- AppChip
- ProfileMenu.tsx
- TotpModule.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- model/types.ts
- background/index.ts
- shared/bridge.ts
- AttachmentModule
- NoteModule.tsx
- FastAccess.ts
- CloseBehaviorState
- expo
- ClavisPassHubClient.ts
- SettingsScreen.tsx
- write.rs
- scripts
- VaultV2.ts
- manifest.json
- ValuesType.ts
- forms.ts
- lib.rs
- ClavisPass Native Messaging Bridge
- detectTauriEnvironment
- native_host_registration.rs
- commands.rs
- Modal
- riskModel.ts
- GoogleDriveLoginButton.tsx
- state.ts
- ListItem.tsx
- DraggableModulesList.shared.tsx
- pin.ts
- host.rs
- vault.rs
- store.test.ts
- release.js
- vitest
- useClipboardCopy.ts
- digitalCardTheme.ts
- ClavisPass Website Marketing Brief
- MenuItem
- pairing.rs
- VaultProvider.tsx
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
- AnalysisScreen.tsx
- AppIcon
- compilerOptions
- mapKdbxToClavisPass.ts
- webauthn.rs
- bitwarden.ts
- reactNativePaper.tsx
- MainApplication.kt
- mergeVaultData.ts
- DropboxClient.ts
- Datenschutzerklärung
- autofill-preferences.ts
- store.ts
- Privacy Policy
- analysisEngine.ts
- Nutzungsbedingungen
- AppearanceSettingsSection.tsx
- prepare-native-host-sidecar.js
- modulePolicy.ts
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- MobileFastAccessOverlay.tsx
- GlassAppearanceSettings.tsx
- GoogleDriveClient.ts
- CryptoProvider.ts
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
- DeviceStorageClient.ts
- FolderFilter.tsx
- tauri.conf.json
- withAndroidApplicationId.js
- build-web-demo.js
- ref_react
- plugins
- EditHistoryModal.tsx
- ValueIconsEnum
- screen_lock.rs
- alias.ts
- HomeScreen.tsx
- match_passkeys_for_request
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
- Provider
- WalletScreen.tsx
- serve-webauthn-test-page.js
- AnimatedPressable
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- BrowserBridgePairingPrompt.tsx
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
- AttachmentPreviewScreen.native.tsx
- Firefox Store Release Notes
- EditScreen.tsx
- generate-webauthn-test-passkey.js
- ClavisPass Firefox Add-on Reviewer Build
- AnalysisDetailScreen.tsx
- Bitwarden Import Roadmap
- Agent Workflow Context
- Build, Release, And Update Context
- Identity Context
- triggerGlobalError
- path.rs
- CLAUDE.md
- .claude/CLAUDE.md
- PasswordStrengthLevel
- AuthProvider.tsx
- GlobalClipboardSnackbar.tsx
- appScheme.test.ts
- Vault V2 Key Envelope Roadmap
- convertText.ts
- dependencies
- qrPayload.ts
- tab-context.ts
- totpSecret.ts
- errorBus.ts
- RemoteFileContent.ts
- react-native-paper
- Crypto Context
- jwt.ts
- I18nBridge.tsx
- ContentProtectionProvider.tsx
- FastAccessPositionPicker.tsx
- showMainWindow
- AuthReplyBlock
- ExpiryPickerModal
- pkce.web.ts
- hibp.ts
- BrandHeader.tsx
- InlineNotice.tsx
- DropdownLayer.web.tsx
- FilterAnalysisModal.tsx
- clipboardClearScheduler
- BrowserWriteKind
- expoVectorIcons.tsx

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 340 edges
2. `react-native` - 222 edges
3. `react-native-paper` - 153 edges
4. `react-i18next` - 135 edges
5. `ModulesEnum` - 120 edges
6. `AnimatedPressable` - 84 edges
7. `detectTauriEnvironment()` - 80 edges
8. `Modal()` - 65 edges
9. `AppChip()` - 63 edges
10. `useVault()` - 61 edges

## Surprising Connections (you probably didn't know these)
- `Master Password Lifetime` --references--> `AuthProvider()`  [INFERRED]
  docs/context/security.md → src/app/providers/AuthProvider.tsx
- `Implementation` --references--> `AuthProvider()`  [INFERRED]
  README.md → src/app/providers/AuthProvider.tsx
- `Tokens` --references--> `CloudProvider()`  [INFERRED]
  docs/context/sync-storage.md → src/app/providers/CloudProvider.tsx
- `Reorder Flows` --references--> `Header()`  [INFERRED]
  docs/context/vault-modules.md → src/shared/components/Header.tsx
- `Chips` --references--> `AppChip()`  [INFERRED]
  docs/context/ui-patterns.md → src/shared/components/chips/AppChip.tsx

## Import Cycles
- None detected.

## Communities (219 total, 49 thin omitted)

### Community 0 - "useTheme"
Cohesion: 0.06
Nodes (77): Standard Screen Structure, expo-camera, @react-navigation/native, HomeStackParamList, SettingsStackParamList, Stack, SettingsStack(), Stack (+69 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesEnum"
Cohesion: 0.03
Nodes (84): FILTERABLE_MODULES, Props, AddressModuleTypeSchema, regex, AttachmentFileSchema, AttachmentModuleType, AttachmentModuleTypeSchema, CompanyModuleTypeSchema (+76 more)

### Community 3 - "zod"
Cohesion: 0.10
Nodes (35): zod, actionStyle, Props, getEmptyData(), DecryptVaultContentResult, DEFAULT_ENCRYPT_MODE, EncryptMode, EncryptVaultContentResult (+27 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (72): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+64 more)

### Community 5 - "AddModuleModal.tsx"
Cohesion: 0.21
Nodes (10): AddModuleModalCompactFav(), defineModules(), IdsOf, MissingIds, ModuleCategory, ModuleMeta, ModuleTile(), Props (+2 more)

### Community 6 - "KeyGeneratorPanel.tsx"
Cohesion: 0.19
Nodes (21): RFC-4648, generateTotpSecret(), KeyGeneratorPanel(), PanelDivider(), Props, styles, clampKeyLength(), DEFAULT_KEY_OPTIONS (+13 more)

### Community 7 - "BrowserBridgeWriteSync.tsx"
Cohesion: 0.15
Nodes (20): applyUpdateToEntry(), BrowserBridgeWriteSync(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText() (+12 more)

### Community 8 - "AppChip"
Cohesion: 0.10
Nodes (30): IdentityEmailLogo(), IdentityEmailLogoProps, styles, getDefaultIdentityName(), CategoryItem(), Props, EntryTagsModal(), normalizeTags() (+22 more)

### Community 9 - "ProfileMenu.tsx"
Cohesion: 0.09
Nodes (30): @expo/vector-icons, @gorhom/bottom-sheet, Props, ProtectedRoute(), styles, getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes (+22 more)

### Community 10 - "TotpModule.tsx"
Cohesion: 0.09
Nodes (27): RFC-6238, otpauth, react-native-circular-progress, AnalysisEntry(), Props, computeTotp(), formatTotpCode(), TOTP_ALGORITHMS (+19 more)

### Community 11 - "content/index.ts"
Cohesion: 0.09
Nodes (49): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+41 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (47): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, FillStateCardProps, GetFillDataForEntryPayload, GetPasskeyMetadataForEntryPayload, ExtensionMessage (+39 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (43): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+35 more)

### Community 14 - "model/types.ts"
Cohesion: 0.07
Nodes (73): @react-navigation/native-stack, RootStackParamList, ToolsStackParamList, Stack, Stack, EmailAliasPanel(), Props, LENGTHS (+65 more)

### Community 15 - "background/index.ts"
Cohesion: 0.09
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.06
Nodes (60): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizePasskeyMetadata(), normalizePasskeyRequestCandidates() (+52 more)

### Community 17 - "AttachmentModule"
Cohesion: 0.18
Nodes (14): @tauri-apps/plugin-dialog, AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment(), formatBytes(), getAttachmentIcon(), getFileExtension(), getFileNameFromPath() (+6 more)

### Community 18 - "NoteModule.tsx"
Cohesion: 0.10
Nodes (23): JsonLine(), NoteCodePreview(), Props, styles, InlinePart, InlineText(), NoteMarkdownPreview(), parseInline() (+15 more)

### Community 19 - "FastAccess.ts"
Cohesion: 0.14
Nodes (27): @tauri-apps/api, FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT, FAST_ACCESS_READY_EVENT, FAST_ACCESS_UPDATE_EVENT, animatePopupToPosition(), buildFastAccessKey() (+19 more)

### Community 20 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.12
Nodes (36): calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile(), fetchUserInfo(), getConfiguredHostUrl() (+28 more)

### Community 23 - "SettingsScreen.tsx"
Cohesion: 0.04
Nodes (71): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, Standard Checklist, expo-linear-gradient, expo-linking, expo-updates (+63 more)

### Community 24 - "write.rs"
Cohesion: 0.12
Nodes (31): as_io_error(), BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult, BrowserWriteResultStore, claim_pending_requests(), CLAIM_STALE_AFTER_MS, complete_request() (+23 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "VaultV2.ts"
Cohesion: 0.17
Nodes (24): decryptText(), encryptText(), CryptoProvider, decodeRecoveryKey(), makeV3PayloadAad(), recoveryAad(), unwrapRecoveryKey(), wrapRecoveryKey() (+16 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "ValuesType.ts"
Cohesion: 0.13
Nodes (16): buildPasswordUseCounts(), deriveIdentityClusters(), entryHasSimplePasswordRisk(), getEntryDomains(), getEntryModuleTypes(), getEntryPasswordValues(), getEntrySignals(), getModuleValue() (+8 more)

### Community 29 - "forms.ts"
Cohesion: 0.11
Nodes (34): setupSavePromptListener(), AutofillPlan, buildAutofillPlan(), buildDetachedContainer(), buildFieldKey(), buildFieldText(), buildFormId(), chooseBestField() (+26 more)

### Community 30 - "lib.rs"
Cohesion: 0.11
Nodes (19): clamp_window_size(), clamp_window_size_to_monitor(), DEFAULT_WINDOW_HEIGHT, DEFAULT_WINDOW_WIDTH, emit_lock_vault(), emit_vault_file_open_request(), get_requested_vault_file_path(), get_window_size_file_path() (+11 more)

### Community 31 - "ClavisPass Native Messaging Bridge"
Cohesion: 0.06
Nodes (29): Architecture, Browser loading notes, ClavisPass Browser Extension, Current feature set, Development, Important note, Working from the repo root, Chosen architecture (+21 more)

### Community 32 - "detectTauriEnvironment"
Cohesion: 0.13
Nodes (30): CloudProvider(), isInvalidGrant(), authenticateUser(), invokeTauriSystemAuth(), invokeTauriSystemAuthAvailable(), isSystemAuthenticationAvailable(), isUsingAuthentication(), loadAuthentication() (+22 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.21
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.09
Nodes (12): AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system(), BLOCK_HAS_SIGNATURE, BlockDescriptor, CF_UNICODETEXT_FORMAT, get_main_window_hwnd(), LAPOLICY_DEVICE_OWNER_AUTHENTICATION (+4 more)

### Community 35 - "Modal"
Cohesion: 0.09
Nodes (42): expo-document-picker, useToken(), Auth(), Props, Props, styles, ShowQRCodeButton(), BrowserExtensionsModal() (+34 more)

### Community 36 - "riskModel.ts"
Cohesion: 0.12
Nodes (25): findSequentialTriples(), hasRepeatedChars(), strengthFromEntropyBits(), CHARSET_SIZES, EntropyOptions, estimateCharsetSize(), hasUnicodeProps, log2() (+17 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.15
Nodes (24): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, randState(), SCOPES, ANDROID_AUTH_PROMPT_OPTIONS (+16 more)

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "ListItem.tsx"
Cohesion: 0.15
Nodes (19): Interaction Polish, Item Surfaces, react-native-gesture-handler, extractFastAccessObject(), EditRowControlsContainer(), EditRowControlsContainerProps, NativeDragHandleScrollLockContext, WebDragHandlePropsContext (+11 more)

### Community 40 - "DraggableModulesList.shared.tsx"
Cohesion: 0.10
Nodes (30): Important Boundaries, Reorder Flows, Shared Module UI, Vault Modules Context, Verification, @hello-pangea/dnd, react-native-draggable-flatlist, NativeDragHandleScrollLockProvider() (+22 more)

### Community 41 - "pin.ts"
Cohesion: 0.36
Nodes (6): clampPinLength(), DEFAULT_PIN_LENGTH, generatePin(), isWeakPin(), MAX_PIN_LENGTH, MIN_PIN_LENGTH

### Community 42 - "host.rs"
Cohesion: 0.13
Nodes (23): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+15 more)

### Community 43 - "vault.rs"
Cohesion: 0.15
Nodes (26): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+18 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "vitest"
Cohesion: 0.09
Nodes (33): react-test-renderer, vitest, verifyKey, native, update, TemplateEnum, BANK_ACCOUNT, BLANK (+25 more)

### Community 47 - "useClipboardCopy.ts"
Cohesion: 0.15
Nodes (13): getClipboardText(), setClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText(), ClipboardContentKind, clipboardOwnership, fingerprintValue() (+5 more)

### Community 48 - "digitalCardTheme.ts"
Cohesion: 0.15
Nodes (19): Applying a preset, Catalog, Verification, Website presets, CardItem(), TotpItem(), URLModule(), buildFaviconUrl() (+11 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "MenuItem"
Cohesion: 0.11
Nodes (26): FilterItem, FiltersNarrowProps, FiltersWide, FiltersWideProps, styles, HomeFilterMenu(), Props, ExpiryOverviewModal() (+18 more)

### Community 51 - "pairing.rs"
Cohesion: 0.21
Nodes (21): approve_pairing(), evaluate_pairing(), list_paired_clients(), list_pending_pairings(), list_rejected_clients(), load_pairing_store(), now_ms(), optional_identity_matches() (+13 more)

### Community 52 - "VaultProvider.tsx"
Cohesion: 0.12
Nodes (21): VaultContext, VaultContextType, VaultData, folder, FolderSchema, ValuesListTypeSchema, VaultDataType, VaultDataTypeSchema (+13 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "vaultDevices.ts"
Cohesion: 0.21
Nodes (11): daysBetween(), DEFAULT_DEVICE_UI_POLICY, deriveDeviceUiStatus(), DeviceUiPolicy, DeviceUiStatus, earliestIso(), hasSameDeviceIdentity(), normalizeDeviceIdentityPart() (+3 more)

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
Nodes (33): App(), AppShell(), AppWithNavigation(), getCurrentWindowSafe(), withAlpha(), Chips, Compact Search Behavior, Content Panels (+25 more)

### Community 60 - "Login.tsx"
Cohesion: 0.08
Nodes (60): DemoBootstrap(), Current Vault Format, Implementation Phases, useAuth(), OAuthRefreshError, Props, StoredAuth, TokenContext (+52 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "AnalysisScreen.tsx"
Cohesion: 0.15
Nodes (19): SecurityStackParamList, SecurityStack(), Stack, FiltersNarrow, AnalysisScreen(), AnalysisScreenProps, AnalysisTab, FilterItem (+11 more)

### Community 64 - "AppIcon"
Cohesion: 0.13
Nodes (22): dragDropAnimationConfig, DraggableFolderList(), FolderDragHandle(), fullWidthDividerStyle, Props, DraggableFolderListWeb(), fullWidthDividerStyle, getItemStyle() (+14 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "mapKdbxToClavisPass.ts"
Cohesion: 0.12
Nodes (29): kdbxweb, papaparse, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes() (+21 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "bitwarden.ts"
Cohesion: 0.18
Nodes (23): addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote(), addPasskeyModules(), addSshKeyModule() (+15 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "mergeVaultData.ts"
Cohesion: 0.16
Nodes (19): addLatestTombstones(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy(), getConflictCopyBaseId(), latestTombstone() (+11 more)

### Community 72 - "DropboxClient.ts"
Cohesion: 0.18
Nodes (10): fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), TokenRefreshResult, UploadContent, UploadFileParams, VaultFetchResult (+2 more)

### Community 73 - "Datenschutzerklärung"
Cohesion: 0.09
Nodes (22): 10. Browser-Erweiterung, 11. Benachrichtigungen, 12. Kontaktaufnahme, 13. Webseite und Hosting, 14. Cookies, Tracking und Analytics, 15. App Stores und Download-Plattformen, 16. Rechtsgrundlagen, 17. Speicherdauer (+14 more)

### Community 74 - "autofill-preferences.ts"
Cohesion: 0.27
Nodes (12): buildPreferenceResult(), DEFAULT_POLICY, DomainPolicyStore, normalizeHost(), normalizeMode(), normalizePolicy(), readPolicyStore(), updateAutofillPolicyForHost() (+4 more)

### Community 75 - "store.ts"
Cohesion: 0.05
Nodes (58): Core Files, Providers, Settings Schema, Storage Layers, Sync And Storage Context, Tokens, HotkeyRecorderItem(), Props (+50 more)

### Community 76 - "Privacy Policy"
Cohesion: 0.09
Nodes (22): 10. Browser Extension, 11. Notifications, 12. Contact, 13. Website And Hosting, 14. Cookies, Tracking And Analytics, 15. App Stores And Download Platforms, 16. Legal Bases, 17. Retention (+14 more)

### Community 77 - "analysisEngine.ts"
Cohesion: 0.23
Nodes (12): useVaultAnalysis(), CacheResult, buildAnalysisCache(), canonicalizeForVariants(), deriveAnalysisPepperFromMaster(), fingerprintPassword(), normalize(), THRESH_BITS (+4 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "AppearanceSettingsSection.tsx"
Cohesion: 0.17
Nodes (16): AppearanceSettingsSection(), Props, ContentProtectionSettingsToggle(), Props, Props, SettingInfo, SettingInfoButton(), styles (+8 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "modulePolicy.ts"
Cohesion: 0.21
Nodes (12): buildEntryMeta(), firstModule(), firstValue(), getSecretFor(), isManagedModule(), MANAGED_MODULE_VALUES, ManagedModules, MetaExtractor (+4 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.22
Nodes (7): BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "MobileFastAccessOverlay.tsx"
Cohesion: 0.24
Nodes (13): FastAccessSessionBridge(), MobileFastAccessOverlay(), FastAccessPayload, cleanupFastAccessOnStartup(), dismissPresentedFastAccessNotifications(), hideFastAccess(), syncFastAccessSession(), emit() (+5 more)

### Community 87 - "GlassAppearanceSettings.tsx"
Cohesion: 0.22
Nodes (12): @react-native-assets/slider, GlassAppearanceSettings(), Preview(), AmbientBackground(), AmbientWash(), Props, styles, withAlpha() (+4 more)

### Community 88 - "GoogleDriveClient.ts"
Cohesion: 0.15
Nodes (19): buildMultipartBody(), escapeDriveQueryString(), fetchFile(), fetchUserInfo(), findFileIdByName(), GoogleTokenRefreshError, readJsonSafe(), readTextSafe() (+11 more)

### Community 89 - "CryptoProvider.ts"
Cohesion: 0.12
Nodes (12): base64-js, react-native-sodium-jsi, AAD, DecryptTextResult, getCryptoProvider(), rnSodiumProvider, td, te (+4 more)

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
Cohesion: 0.13
Nodes (30): PanelDivider(), PasswordGeneratorPanel(), Props, styles, clampPassphraseWords(), DEFAULT_PASSPHRASE_OPTIONS, estimatePassphraseEntropyBits(), generatePassphrase() (+22 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "ObjcId"
Cohesion: 0.22
Nodes (15): authenticate_with_system_impl(), _Block_copy(), _Block_release(), check_system_auth_available(), cstring(), new_la_context(), _NSConcreteStackBlock, objc_class() (+7 more)

### Community 99 - "Identity Management Concept"
Cohesion: 0.13
Nodes (14): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+6 more)

### Community 100 - "DeviceStorageClient.ts"
Cohesion: 0.27
Nodes (16): @react-native-async-storage/async-storage, cacheSyncedVault(), fetchFile(), getActiveLocalVaultIdKey(), getLocalSyncKey(), getLocalSyncMetadataKey(), getVaultLocalSyncKey(), getVaultLocalSyncMetadataKey() (+8 more)

### Community 101 - "FolderFilter.tsx"
Cohesion: 0.20
Nodes (13): clampWidth(), Props, SettingsQuickSelect(), styles, QuickSelectItem, Props, styles, normalizeHotkeySettings() (+5 more)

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
Cohesion: 0.04
Nodes (61): @monaco-editor/react, react-native, react-native-reanimated, react-native-svg, Props, ThemeContext, ThemeContextType, Pattern() (+53 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "EditHistoryModal.tsx"
Cohesion: 0.16
Nodes (16): ACTION_ICON, Props, styles, Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry() (+8 more)

### Community 108 - "ValueIconsEnum"
Cohesion: 0.14
Nodes (13): ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 109 - "screen_lock.rs"
Cohesion: 0.11
Nodes (8): DeviceIdentity, get_device_identity(), CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 110 - "alias.ts"
Cohesion: 0.21
Nodes (10): PlusAddressResult, UsernameStyle, PASSPHRASE_WORDS, generateUuids(), MAX_UUID_COUNT, randomIntInRange(), RandomRangeResult, createRandomInt() (+2 more)

### Community 111 - "HomeScreen.tsx"
Cohesion: 0.04
Nodes (72): Titlebar And Chrome, expo-constants, @react-native-masked-view/masked-view, @tauri-apps/plugin-process, LeftSideTabBar(), sidebarWidth, styles, LoginStackParamList (+64 more)

### Community 112 - "match_passkeys_for_request"
Cohesion: 0.18
Nodes (13): match_passkeys_for_request(), match_passkeys_for_request_filters_by_allowed_credentials_without_returning_ids(), non_empty_option(), normalize_credential_id(), normalize_rp_id(), passkey_assertion_material_for_request(), passkey_assertion_material_for_request_returns_native_only_secret_fields(), passkey_metadata_for_entry() (+5 more)

### Community 113 - "reactNative.ts"
Cohesion: 0.11
Nodes (13): Editor(), Animated, AnimatedValue, Dimensions, InteractionManager, Platform, Pressable, ScrollView (+5 more)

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
Cohesion: 0.30
Nodes (11): expo-file-system, expo-sharing, buildFormattedName(), buildVCard(), canExportVCard(), clean(), escapeVCardText(), exportVCard() (+3 more)

### Community 122 - "container/AnimatedOpacityContainer.tsx"
Cohesion: 0.31
Nodes (6): AnimatedOpacityContainer(), Props, AnimatedOpacityContainerWeb(), Props, Props, AnimatedOpacityContainer()

### Community 123 - "Provider"
Cohesion: 0.33
Nodes (5): TokenContextValue, FetchFileParams, TokenRefreshParams, Provider, SessionQrPayload

### Community 124 - "WalletScreen.tsx"
Cohesion: 0.09
Nodes (25): expo-image, @kichiyaki/react-native-barcode-generator, @react-navigation/bottom-tabs, react-qr-code, CustomBottomTab(), AppTabsParamList, WalletStackParamList, HomeStack() (+17 more)

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "AnimatedPressable"
Cohesion: 0.16
Nodes (16): FixTile(), Props, ExpiryOverviewItem(), Props, WebsitePresetSuggestions(), WebsitePreset, AnimatedPressable, AnimatedPressableProps (+8 more)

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

### Community 137 - "BrowserBridgePairingPrompt.tsx"
Cohesion: 0.24
Nodes (12): BrowserBridgePairingPrompt(), PairingAction, PromptButton(), styles, actOnBrowserExtensionPairing(), BrowserExtensionPairingChangeListener, buildBrowserClientKey(), listBrowserExtensionPairings() (+4 more)

### Community 138 - "ExpiryNotificationScheduler.tsx"
Cohesion: 0.24
Nodes (10): expo-notifications, buildPendingExpiryReminders(), cancelScheduledExpiryReminders(), configureNotificationHandler(), ExpiryNotificationScheduler(), getReminderDate(), PendingExpiryReminder, ExpiryModuleType (+2 more)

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

### Community 174 - "AttachmentPreviewScreen.native.tsx"
Cohesion: 0.15
Nodes (17): AttachmentFile, getAttachmentPreview(), previews, setAttachmentPreview(), AttachmentPreviewScreen(), AttachmentPreviewScreenProps, getDataUri(), getExtension() (+9 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "EditScreen.tsx"
Cohesion: 0.10
Nodes (29): NavigationWithParent, ParentNavigator, ReturnTab, returnToOriginTab(), FolderFilter(), ClearCompletedTasksModal(), Props, ClearModulesModal() (+21 more)

### Community 178 - "ClavisPass Firefox Add-on Reviewer Build"
Cohesion: 0.33
Nodes (5): Build Steps, ClavisPass Firefox Add-on Reviewer Build, Environment, Firefox Add-on ID, Native Messaging Notes

### Community 179 - "AnalysisDetailScreen.tsx"
Cohesion: 0.16
Nodes (18): useAuthMaster(), getPasswordStrengthColor(), AnalysisDetailScreen(), AnalysisDetailScreenProps, analyzeCharacterComposition(), buildStrengthVsRiskExplanation(), buildWhyRisky(), CharacterAnalysis (+10 more)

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

### Community 184 - "triggerGlobalError"
Cohesion: 0.42
Nodes (8): @tauri-apps/plugin-fs, ensureDesktop(), fetchFile(), fetchUserInfo(), getFileName(), pickVaultFile(), uploadFile(), triggerGlobalError()

### Community 185 - "path.rs"
Cohesion: 0.39
Nodes (8): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), write_result_store_path()

### Community 189 - "PasswordStrengthLevel"
Cohesion: 0.18
Nodes (12): AnalysisFlags, AnalysisRef, CachedAnalysisItem, PasswordStrengthLevel, MEDIUM, STRONG, WEAK, computeSecurityScore() (+4 more)

### Community 190 - "AuthProvider.tsx"
Cohesion: 0.21
Nodes (9): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, Props, ScreenLockLogoutController, initScreenLockLogout(), ListenFn (+1 more)

### Community 191 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.38
Nodes (7): Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 192 - "appScheme.test.ts"
Cohesion: 0.36
Nodes (6): getMobileRedirectUri(), getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.06
Nodes (29): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, High-Risk Rules, Core Files (+21 more)

### Community 194 - "convertText.ts"
Cohesion: 0.24
Nodes (9): CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64(), fromHex(), utf8Decode() (+1 more)

### Community 195 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, react, react-dom, tldts

### Community 196 - "qrPayload.ts"
Cohesion: 0.43
Nodes (5): buildWifiPayload(), escapeWifiValue(), WIFI_SECURITIES, WifiQrOptions, WifiSecurity

### Community 197 - "tab-context.ts"
Cohesion: 0.60
Nodes (5): getActiveDomainContext(), normalizeLookupHost(), parseActiveDomain(), sanitizeHost(), ActiveDomainContext

### Community 198 - "totpSecret.ts"
Cohesion: 0.36
Nodes (5): RFC-4226, buildTotpUri(), formatSecretInBlocks(), TOTP_SECRET_BYTES, buildOtpauth()

### Community 199 - "errorBus.ts"
Cohesion: 0.42
Nodes (6): Listener, listeners, subscribeGlobalError(), unsubscribeGlobalError(), GlobalErrorPayload, GlobalErrorSnackbar()

### Community 201 - "react-native-paper"
Cohesion: 0.07
Nodes (66): react-i18next, react-native-paper, FastAccessType, FastAccessTypeSchema, Props, GeneratorModal(), Props, ModuleContainer() (+58 more)

### Community 202 - "Crypto Context"
Cohesion: 0.40
Nodes (4): Core Files, Critical Rules, Crypto Context, Verification

### Community 203 - "jwt.ts"
Cohesion: 0.60
Nodes (3): decodeJwt(), decodeSegment(), JwtDecodeResult

### Community 204 - "I18nBridge.tsx"
Cohesion: 0.36
Nodes (5): I18nBridge(), initI18n(), AppLanguage, DEFAULT_LANG, toAppLanguage()

### Community 205 - "ContentProtectionProvider.tsx"
Cohesion: 0.28
Nodes (7): expo-screen-capture, applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider(), useContentProtection()

### Community 206 - "FastAccessPositionPicker.tsx"
Cohesion: 0.40
Nodes (5): Corner, CornerOption(), FastAccessPosition, FastAccessPositionPicker(), Props

### Community 207 - "showMainWindow"
Cohesion: 0.15
Nodes (10): MainWindowReadySignal(), Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Fast Access, Runtime Model, Tauri Responsibilities, @tauri-apps/plugin-cli (+2 more)

### Community 208 - "AuthReplyBlock"
Cohesion: 0.40
Nodes (3): auth_reply(), AuthReplyBlock, AuthState

### Community 209 - "ExpiryPickerModal"
Cohesion: 0.24
Nodes (6): ExpiryPickerModal(), ExpiryModule(), ExpiryStatus, formatRelative(), getRelativeInfo(), RelativeExpiryInfo

### Community 210 - "pkce.web.ts"
Cohesion: 0.80
Nodes (4): base64Url(), createPkcePair(), randomBytes(), toCodeChallenge()

### Community 211 - "hibp.ts"
Cohesion: 0.43
Nodes (6): expo-crypto, fetchRange(), getPwnedCountForPassword(), getPwnedCountsForPasswords(), requestCache, sha1Upper()

### Community 215 - "FilterAnalysisModal.tsx"
Cohesion: 0.48
Nodes (4): FilterAnalysisModal(), Props, getPasswordStrengthIcon(), Divider()

### Community 217 - "BrowserWriteKind"
Cohesion: 0.50
Nodes (4): BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser

## Knowledge Gaps
- **134 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1822 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `zod`, `package.json`, `KeyGeneratorPanel.tsx`, `BrowserBridgeWriteSync.tsx`, `TotpModule.tsx`, `model/types.ts`, `passwordPolicy.ts`, `ClavisPassHubClient.ts`, `ValuesType.ts`, `riskModel.ts`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `pin.ts`, `withIosGoogleOAuthScheme.js`, `store.test.ts`, `MenuItem`, `VaultProvider.tsx`, `vaultDevices.ts`, `domain.ts`, `vite.config.ts`, `Login.tsx`, `PasswordStrengthLevel`, `appScheme.test.ts`, `convertText.ts`, `bitwarden.ts`, `qrPayload.ts`, `totpSecret.ts`, `DropboxClient.ts`, `store.ts`, `jwt.ts`, `GlassAppearanceSettings.tsx`, `GoogleDriveClient.ts`, `CryptoProvider.ts`, `PasswordGeneratorPanel.tsx`, `DeviceStorageClient.ts`, `alias.ts`, `HomeScreen.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useTheme` be split into smaller, more focused modules?**
  _Cohesion score 0.061239731142643763 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `useTheme`, `ModulesEnum`, `zod`, `package.json`, `AddModuleModal.tsx`, `KeyGeneratorPanel.tsx`, `AppChip`, `ProfileMenu.tsx`, `TotpModule.tsx`, `BrowserBridgePairingPrompt.tsx`, `ExpiryNotificationScheduler.tsx`, `model/types.ts`, `NoteModule.tsx`, `FastAccess.ts`, `SettingsScreen.tsx`, `detectTauriEnvironment`, `Modal`, `GoogleDriveLoginButton.tsx`, `ListItem.tsx`, `DraggableModulesList.shared.tsx`, `AttachmentPreviewScreen.native.tsx`, `EditScreen.tsx`, `MenuItem`, `AnalysisDetailScreen.tsx`, `App.tsx`, `Login.tsx`, `AuthProvider.tsx`, `AnalysisScreen.tsx`, `AppIcon`, `GlobalClipboardSnackbar.tsx`, `errorBus.ts`, `react-native-paper`, `store.ts`, `ContentProtectionProvider.tsx`, `analysisEngine.ts`, `FastAccessPositionPicker.tsx`, `AppearanceSettingsSection.tsx`, `MobileFastAccessOverlay.tsx`, `FilterAnalysisModal.tsx`, `GlassAppearanceSettings.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `FolderFilter.tsx`, `EditHistoryModal.tsx`, `HomeScreen.tsx`, `vcardExport.ts`, `container/AnimatedOpacityContainer.tsx`, `WalletScreen.tsx`, `AnimatedPressable`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `zod`, `AddModuleModal.tsx`, `KeyGeneratorPanel.tsx`, `AppChip`, `ProfileMenu.tsx`, `TotpModule.tsx`, `BrowserBridgePairingPrompt.tsx`, `model/types.ts`, `AttachmentModule`, `NoteModule.tsx`, `FastAccess.ts`, `SettingsScreen.tsx`, `Modal`, `ListItem.tsx`, `DraggableModulesList.shared.tsx`, `AttachmentPreviewScreen.native.tsx`, `EditScreen.tsx`, `digitalCardTheme.ts`, `MenuItem`, `AnalysisDetailScreen.tsx`, `App.tsx`, `Login.tsx`, `AnalysisScreen.tsx`, `AppIcon`, `GlobalClipboardSnackbar.tsx`, `errorBus.ts`, `react-native-paper`, `store.ts`, `FastAccessPositionPicker.tsx`, `AppearanceSettingsSection.tsx`, `ExpiryPickerModal`, `MobileFastAccessOverlay.tsx`, `GlassAppearanceSettings.tsx`, `FilterAnalysisModal.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `FolderFilter.tsx`, `ref_react`, `EditHistoryModal.tsx`, `HomeScreen.tsx`, `WalletScreen.tsx`, `AnimatedPressable`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `ModulesEnum` be split into smaller, more focused modules?**
  _Cohesion score 0.03486238532110092 - nodes in this community are weakly interconnected._