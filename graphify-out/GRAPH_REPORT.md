# Graph Report - ClavisPass  (2026-12-27)

## Corpus Check
- 677 files · ~395,206 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 36 file(s) not represented in the graph (top: .xml 11, (none) 8, .properties 2)

## Summary
- 4408 nodes · 12944 edges · 217 communities (170 shown, 47 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 204 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4c9bcabf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- model/types.ts
- dependencies
- ModulesEnum
- vaultRecovery.ts
- package.json
- BrowserExtensionsScreen.tsx
- KeyGeneratorPanel.tsx
- BrowserBridgeWriteSync.tsx
- EditScreen.tsx
- TabNavigator.tsx
- TotpTesterScreen.tsx
- content/index.ts
- shared/types.ts
- popup/App.tsx
- react-i18next
- background/index.ts
- shared/bridge.ts
- AttachmentModule.tsx
- NoteMarkdownPreview.tsx
- FastAccess.ts
- CloseBehaviorState
- expo
- ClavisPassHubClient.ts
- SettingsScreen.tsx
- write.rs
- scripts
- CryptoProvider
- manifest.json
- VaultDataType.ts
- forms.ts
- lib.rs
- ClavisPass Native Messaging Bridge
- detectTauriEnvironment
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
- WalletScreen.tsx
- ClavisPass Website Marketing Brief
- useTheme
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
- AnalysisScreen.tsx
- VaultRecoveryDialog.tsx
- compilerOptions
- mapKdbxToClavisPass.ts
- webauthn.rs
- ValuesType.ts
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
- Modal
- prepare-native-host-sidecar.js
- analysisEngine.ts
- i18n/index.ts
- MainActivity.kt
- session.rs
- scripts
- Vault V2 Key Envelope Roadmap
- ConverterScreen.tsx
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
- @react-navigation/native-stack
- deriveIdentityClusters.ts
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
- VaultV2.test.ts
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
- vcardExport.ts
- container/AnimatedOpacityContainer.tsx
- Provider
- ClavisPass Agent Context
- serve-webauthn-test-page.js
- reservePasskeyAssertion.ts
- macOS
- windows
- gorhomBottomSheet.tsx
- WifiTypeEnum
- build
- vite-env.d.ts
- vaultIdentity.ts
- DigitalCardModule.tsx
- BridgeStatusBadge.tsx
- encryptVaultContent.ts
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
- WindowDragRegion.test.tsx
- Firefox Store Release Notes
- ConfirmationModal.tsx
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
- appScheme.test.ts
- modulePolicy.ts
- Website presets
- dependencies
- QrGeneratorScreen.tsx
- tab-context.ts
- securityScore.ts
- errorBus.ts
- RemoteFileContent.ts
- getModule.tsx
- Crypto Context
- JwtDecoderScreen.tsx
- hibp.ts
- pinnedEntries.ts
- ClavisPass Project Context
- Desktop And Tauri Context
- run_native_host
- ExpiryModule.tsx
- pkce.web.ts
- hotkeyRecordingBus.ts
- BrandHeader.tsx
- CloudStorageClient.test.ts
- DropdownLayer.web.tsx
- BrowserWriteKind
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

## Communities (217 total, 47 thin omitted)

### Community 0 - "model/types.ts"
Cohesion: 0.05
Nodes (76): Standard Screen Structure, expo-camera, react-native-draggable-flatlist, react-native-pdf, @react-navigation/native, HomeStackParamList, RootStackParamList, NavigationWithParent (+68 more)

### Community 1 - "dependencies"
Cohesion: 0.02
Nodes (105): dependencies, argon2-browser, @babel/plugin-proposal-export-namespace-from, base64-js, crypto-js, expo, expo-auth-session, expo-blur (+97 more)

### Community 2 - "ModulesEnum"
Cohesion: 0.03
Nodes (95): zod, FastAccessType, FastAccessTypeSchema, AddressModuleType, AddressModuleTypeSchema, regex, CompanyModuleType, CompanyModuleTypeSchema (+87 more)

### Community 3 - "vaultRecovery.ts"
Cohesion: 0.16
Nodes (26): VaultDataTypeSchema, DecryptVaultContentResult, getCryptoProvider(), generateRecoveryKey(), VaultV1Schema, makeV2PayloadAadBytes(), assertBytesEqual(), decryptVaultV2() (+18 more)

### Community 4 - "package.json"
Cohesion: 0.03
Nodes (77): react, react-dom, tldts, @types/react, @types/react-dom, typescript, main, name (+69 more)

### Community 5 - "BrowserExtensionsScreen.tsx"
Cohesion: 0.10
Nodes (36): SettingsStackParamList, SettingsStack(), Stack, BrowserBridgePairingPrompt(), PairingAction, PromptButton(), styles, actOnBrowserExtensionPairing() (+28 more)

### Community 6 - "KeyGeneratorPanel.tsx"
Cohesion: 0.10
Nodes (33): RFC-4226, RFC-4648, generateAliasTag(), generateUsername(), PlusAddressResult, generateUuids(), MAX_UUID_COUNT, randomIntInRange() (+25 more)

### Community 7 - "BrowserBridgeWriteSync.tsx"
Cohesion: 0.30
Nodes (13): applyUpdateToEntry(), BrowserBridgeWriteSync(), BrowserWriteKind, BrowserWriteRequest, createBrowserEntry(), CreatePayload, effectiveUrl(), normalizeText() (+5 more)

### Community 8 - "EditScreen.tsx"
Cohesion: 0.05
Nodes (80): expo-linear-gradient, @hello-pangea/dnd, returnToOriginTab(), extractFastAccessObject(), FixTile(), Props, FolderFilter(), Props (+72 more)

### Community 9 - "TabNavigator.tsx"
Cohesion: 0.10
Nodes (24): @expo/vector-icons, @react-navigation/bottom-tabs, CustomBottomTab(), LeftSideTabBar(), sidebarWidth, styles, AppTabsParamList, WalletStackParamList (+16 more)

### Community 10 - "TotpTesterScreen.tsx"
Cohesion: 0.16
Nodes (16): RFC-6238, otpauth, computeTotp(), formatTotpCode(), TOTP_ALGORITHMS, TOTP_DIGITS, TOTP_PERIODS, TotpAlgorithm (+8 more)

### Community 11 - "content/index.ts"
Cohesion: 0.09
Nodes (49): applyTargets(), buildNoFieldsResult(), collectFillTargets(), emitInputEvents(), executeFill(), FillPreviewResult, FillSnapshot, FillTarget (+41 more)

### Community 12 - "shared/types.ts"
Cohesion: 0.05
Nodes (47): BackgroundHandler, BackgroundHandlerMap, BackgroundMessageContext, BackgroundMessageRouter, FillStateCardProps, GetFillDataForEntryPayload, GetPasskeyMetadataForEntryPayload, ExtensionMessage (+39 more)

### Community 13 - "popup/App.tsx"
Cohesion: 0.06
Nodes (43): registerContentFrame(), setupWebAuthnProbe(), App(), handleFill(), handleOpenDesktopApp(), handlePasskeyAssertion(), handlePromptResolution(), handleToggleSavePrompts() (+35 more)

### Community 14 - "react-i18next"
Cohesion: 0.12
Nodes (42): react-i18next, Stack, EmailAliasPanel(), Props, ChipRowProps, InputProps, OutputProps, ToolButton() (+34 more)

### Community 15 - "background/index.ts"
Cohesion: 0.09
Nodes (53): clearAutofillDomainCache(), countPasswordSuggestions(), countVisibleSuggestions(), DomainAutofillCache, DomainAutofillCacheEntry, getAutofillEligibilityForUrl(), getCachedAutofillMatchCountForUrl(), getCachedMatchCount() (+45 more)

### Community 16 - "shared/bridge.ts"
Cohesion: 0.06
Nodes (60): Desktop bridge, deriveAppState(), DesktopBridgeService, getStoredPairingStatus(), normalizeAssertionCredential(), normalizeDesktopStatus(), normalizePasskeyMetadata(), normalizePasskeyRequestCandidates() (+52 more)

### Community 17 - "AttachmentModule.tsx"
Cohesion: 0.13
Nodes (25): base64-js, expo-document-picker, @tauri-apps/plugin-dialog, @tauri-apps/plugin-fs, Import(), AttachmentModule(), canPreviewAttachment(), downloadBrowserAttachment() (+17 more)

### Community 18 - "NoteMarkdownPreview.tsx"
Cohesion: 0.40
Nodes (5): InlinePart, InlineText(), parseInline(), Props, styles

### Community 19 - "FastAccess.ts"
Cohesion: 0.10
Nodes (39): @tauri-apps/api, FastAccessSessionBridge(), MobileFastAccessOverlay(), FAST_ACCESS_NOTIFICATION_CATEGORY, FAST_ACCESS_POPUP_LABEL, FAST_ACCESS_POSITION_CHANGED_EVENT, FAST_ACCESS_READY_EVENT, FAST_ACCESS_UPDATE_EVENT (+31 more)

### Community 20 - "CloseBehaviorState"
Cohesion: 0.13
Nodes (10): claim_pending_lock_request(), close_main_window(), CloseBehavior, Exit, Hide, CloseBehaviorState, focus_main_window(), schedule_exit_watchdog() (+2 more)

### Community 21 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, foregroundImage, adaptiveIcon, blockedPermissions, package, permissions, versionCode, projectId (+31 more)

### Community 22 - "ClavisPassHubClient.ts"
Cohesion: 0.09
Nodes (47): @react-native-async-storage/async-storage, ClavisPassHubLoginButton(), calculateExpiresIn(), checkDiscovery(), createHubError(), createHubErrorFromPayload(), DiscoveryResponse, fetchFile() (+39 more)

### Community 23 - "SettingsScreen.tsx"
Cohesion: 0.05
Nodes (55): Common Refactor Targets, Files To Check First, Known Custom Screens, Screen Standardization Context, expo-updates, simple-icons, @tauri-apps/plugin-updater, useDevMode() (+47 more)

### Community 24 - "write.rs"
Cohesion: 0.12
Nodes (31): as_io_error(), BrowserWriteRequest, BrowserWriteRequestStore, BrowserWriteResult, BrowserWriteResultStore, claim_pending_requests(), CLAIM_STALE_AFTER_MS, complete_request() (+23 more)

### Community 25 - "scripts"
Cohesion: 0.05
Nodes (39): scripts, android, android:build:apk, android:build:store, android:build:store-submit, android:submit:store, extension:build, extension:build:chrome (+31 more)

### Community 26 - "CryptoProvider"
Cohesion: 0.20
Nodes (18): AAD, decryptText(), DecryptTextResult, encryptText(), CryptoProvider, decodeRecoveryKey(), makeV3PayloadAad(), recoveryAad() (+10 more)

### Community 27 - "manifest.json"
Cohesion: 0.06
Nodes (35): action, default_icon, default_popup, default_title, background, service_worker, type, browser_specific_settings (+27 more)

### Community 28 - "VaultDataType.ts"
Cohesion: 0.16
Nodes (13): DEMO_MASTER_PASSWORD, demoVault, folders, folder, FolderSchema, ValuesListTypeSchema, VaultDataType, VaultEntryTombstone (+5 more)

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
Cohesion: 0.10
Nodes (33): CloudProvider(), isInvalidGrant(), applyNativeContentProtection(), applyTauriContentProtection(), ContentProtectionContext, ContentProtectionContextValue, ContentProtectionProvider(), authenticateUser() (+25 more)

### Community 33 - "native_host_registration.rs"
Cohesion: 0.19
Nodes (10): CHROME_EXTENSION_IDS, chromium_origins(), CREATE_NO_WINDOW, EDGE_EXTENSION_IDS, find_native_host_exe(), FIREFOX_EXTENSION_ID, native_host_candidates(), NATIVE_HOST_NAME (+2 more)

### Community 34 - "commands.rs"
Cohesion: 0.08
Nodes (24): auth_reply(), AUTH_REPLY_DESCRIPTOR, AUTH_REPLY_SIGNATURE, authenticate_with_system_impl(), AuthReplyBlock, AuthState, _Block_copy(), BLOCK_HAS_SIGNATURE (+16 more)

### Community 35 - "LoginScreen.tsx"
Cohesion: 0.13
Nodes (35): LoginStackParamList, Stack, OAuthRefreshError, Props, StoredAuth, TokenContext, useToken(), OnlineContext (+27 more)

### Community 36 - "AnalysisDetailScreen.tsx"
Cohesion: 0.15
Nodes (19): canonicalizeForVariants(), fingerprintPassword(), getPasswordStrengthColor(), AnalysisDetailScreen(), AnalysisDetailScreenProps, analyzeCharacterComposition(), buildStrengthVsRiskExplanation(), buildWhyRisky() (+11 more)

### Community 37 - "GoogleDriveLoginButton.tsx"
Cohesion: 0.13
Nodes (27): expo-auth-session, expo-random, expo-web-browser, @fabianlars/tauri-plugin-oauth, ANDROID_AUTH_PROMPT_OPTIONS, getMobileRedirectUri(), randState(), SCOPES (+19 more)

### Community 38 - "state.ts"
Cohesion: 0.10
Nodes (18): buildCreatePayload(), buildUpdatePayload(), resolvePromptWithDesktopWrite(), toAppliedResult(), buildPromptTitle(), ExtensionState, normalizeIdentity(), PreparedFillRecord (+10 more)

### Community 39 - "riskModel.ts"
Cohesion: 0.19
Nodes (16): buildAnalysisCache(), findSequentialTriples(), hasRepeatedChars(), strengthFromEntropyBits(), evaluatePasswordForDetail(), IssueKey, Severity, severityForRiskScore() (+8 more)

### Community 40 - "DraggableModulesList.shared.tsx"
Cohesion: 0.17
Nodes (19): dragDropAnimationConfig, DraggableModulesList(), DraggableModulesFooter(), DraggableModulesListProps, draggableModulesListStyles, FooterProps, reorderModules(), DraggableModulesListWeb() (+11 more)

### Community 41 - "PinGeneratorPanel.tsx"
Cohesion: 0.23
Nodes (11): LENGTHS, PinGeneratorPanel(), Props, clampPinLength(), DEFAULT_PIN_LENGTH, generatePin(), isWeakPin(), MAX_PIN_LENGTH (+3 more)

### Community 42 - "host.rs"
Cohesion: 0.16
Nodes (20): app_scheme(), AssertPasskeyPayload, bridge_result_to_response(), ensure_ready(), FillPayload, handle_request(), is_es256_algorithm(), MatchPasskeysPayload (+12 more)

### Community 43 - "vault.rs"
Cohesion: 0.11
Nodes (39): domain_contains(), entry_match_hosts(), fill_data_for_entry(), FillDataResult, first_string(), FolderRef, has_passkey(), login_entry() (+31 more)

### Community 44 - "store.ts"
Cohesion: 0.15
Nodes (20): normalizeHotkeySettings(), BooleanDef, DEVICE_RESET_KEYS, EnumDef, get(), isModulesEnumValue(), JsonDef, listeners (+12 more)

### Community 45 - "release.js"
Cohesion: 0.12
Nodes (19): androidGradleHasVersionCode(), androidGradleHasVersionName(), androidStringsHasRuntimeVersion(), cargoLockHasVersion(), cargoTomlHasVersion(), { execSync }, existingTags, filesToUpdate (+11 more)

### Community 46 - "getModuleData"
Cohesion: 0.11
Nodes (27): Editor(), native, TemplateEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT (+19 more)

### Community 47 - "useClipboardCopy.ts"
Cohesion: 0.13
Nodes (14): getClipboardText(), setClipboardText(), tryNavigatorReadText(), tryNavigatorWriteText(), tryTauriReadText(), clipboardClearScheduler, ClipboardContentKind, clipboardOwnership (+6 more)

### Community 48 - "WalletScreen.tsx"
Cohesion: 0.09
Nodes (34): Standard Checklist, Chips, Compact Search Behavior, Content Panels, Current Visual Direction, Headers, Item Surfaces, UI Patterns Context (+26 more)

### Community 49 - "ClavisPass Website Marketing Brief"
Cohesion: 0.05
Nodes (43): Attachments And Previews, Brand Details, Bring Your Own Sync, Browser Extension, Can I import my existing passwords?, Can my cloud provider read my passwords?, ClavisPass Website Marketing Brief, Conversion Priorities (+35 more)

### Community 50 - "useTheme"
Cohesion: 0.04
Nodes (71): @monaco-editor/react, react-native-circular-progress, react-native-gesture-handler, react-native-paper, DevModeContext, DevModeContextType, Props, Props (+63 more)

### Community 51 - "pairing.rs"
Cohesion: 0.10
Nodes (29): bridge_approve_pairing(), bridge_claim_pending_writes(), bridge_complete_write_request(), bridge_list_paired_clients(), bridge_list_pending_pairings(), bridge_list_rejected_clients(), bridge_publish_session(), bridge_reject_pairing() (+21 more)

### Community 52 - "mergeVaultData.ts"
Cohesion: 0.19
Nodes (21): addLatestTombstones(), areSame(), clone(), conflictCopyMatchesBaseEntry(), conflictCopyWasDeleted(), entryContentFingerprint(), entryIsDeletedBy(), getConflictCopyBaseId() (+13 more)

### Community 53 - "Idee: Identity als persönlicher Hauptscreen"
Cohesion: 0.22
Nodes (8): Datenschutz, Einschätzung, Gestaltungsprinzipien und offene Fragen, Idee: Identity als persönlicher Hauptscreen, Mögliche Ausbaustufen, Mögliche Funktionen, Technischer Ansatz, Ziel

### Community 54 - "vaultDevices.ts"
Cohesion: 0.23
Nodes (10): daysBetween(), DEFAULT_DEVICE_UI_POLICY, deriveDeviceUiStatus(), DeviceUiPolicy, DeviceUiStatus, earliestIso(), hasSameDeviceIdentity(), normalizeDeviceIdentityPart() (+2 more)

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
Cohesion: 0.05
Nodes (60): App(), AppShell(), AppWithNavigation(), DemoBootstrap(), getCurrentWindowSafe(), MainWindowReadySignal(), withAlpha(), Core Files (+52 more)

### Community 60 - "Login.tsx"
Cohesion: 0.11
Nodes (47): Current Vault Format, Implementation Phases, useAuth(), useVault(), Login(), Props, Props, styles (+39 more)

### Community 61 - "protocol.rs"
Cohesion: 0.20
Nodes (7): BridgeClientInfo, BridgeError, BridgePairingEnvelope, BridgeRequest, BridgeResponse, HOST_NAME, PROTOCOL_VERSION

### Community 62 - "ClavisPass"
Cohesion: 0.07
Nodes (28): 1. VaultSession (Authoritative & Secret-Capable), 2. VaultProvider (UI-Safe Projection), Authentication & Master Secret Handling, Backend / Plattform, CI / CD & Deployment, ClavisPass, Cryptography & Encryption Model, Defensive Defaults (+20 more)

### Community 63 - "AnalysisScreen.tsx"
Cohesion: 0.09
Nodes (35): @react-native-masked-view/masked-view, SecurityStackParamList, Stack, FiltersNarrow, IdentityEmailLogo(), IdentityEmailLogoProps, styles, getDefaultIdentityName() (+27 more)

### Community 64 - "VaultRecoveryDialog.tsx"
Cohesion: 0.18
Nodes (16): CHARSET_SIZES, EntropyOptions, estimateCharsetSize(), hasUnicodeProps, log2(), passwordEntropy(), passwordEntropyBits(), actionStyle (+8 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+11 more)

### Community 66 - "mapKdbxToClavisPass.ts"
Cohesion: 0.15
Nodes (22): kdbxweb, configureKdbxArgon2(), importKdbx(), addCustomField(), addTotpModule(), addValueModule(), binaryToBytes(), binaryWithMetaToAttachment() (+14 more)

### Community 67 - "webauthn.rs"
Cohesion: 0.10
Nodes (31): AssertionAuthenticatorResponse, AssertionPublicKeyCredential, AssertionSigningContext, base64url_decode(), base64url_encode(), base64url_round_trips_without_padding(), build_assertion_authenticator_data(), build_assertion_public_key_credential() (+23 more)

### Community 68 - "ValuesType.ts"
Cohesion: 0.10
Nodes (34): papaparse, VaultContextType, addCardModule(), addCustomField(), addExpiryModule(), addIdentityModules(), addLoginModules(), addNote() (+26 more)

### Community 69 - "reactNativePaper.tsx"
Cohesion: 0.11
Nodes (14): ActivityIndicator, baseColors, Button, Chip, Divider, Icon, IconButton, MD3DarkTheme (+6 more)

### Community 71 - "NavigationContainer.tsx"
Cohesion: 0.13
Nodes (20): ProtectedRoute(), getFocusedRouteName(), NavigationnContainer(), titlebarContentDragRoutes, LoginStack(), TabNavigator(), suppressNextSystemAuthAutoUnlock(), subscribeHotkeyRecording() (+12 more)

### Community 72 - "vitest"
Cohesion: 0.26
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
Cohesion: 0.16
Nodes (17): HotkeyRecorderItem(), Props, ACTIONS, BLOCKED_HOTKEYS, DEFAULT_HOTKEYS, getDefaultHotkey(), getDefaultHotkeys(), getHotkeyConflict() (+9 more)

### Community 78 - "Nutzungsbedingungen"
Cohesion: 0.10
Nodes (20): 10. Erlaubte Nutzung, 11. Open Source und Lizenzen, 12. Kosten, 13. Drittanbieter, 14. Updates, 15. Haftung, 16. Beendigung der Nutzung, 17. Änderungen (+12 more)

### Community 79 - "Modal"
Cohesion: 0.08
Nodes (42): BrowserExtensionsModal(), Props, Props, TokenQRCodeModal(), AddValueModal(), Props, CustomFieldInputType, EditCustomFieldModal() (+34 more)

### Community 80 - "prepare-native-host-sidecar.js"
Cohesion: 0.15
Nodes (12): cargoArgs, { copyFileSync, existsSync, mkdirSync, writeFileSync }, detectHostTriple(), { execFileSync }, { join, resolve }, manifestPath, outputDir, outputPath (+4 more)

### Community 81 - "analysisEngine.ts"
Cohesion: 0.23
Nodes (10): useAuthMaster(), useVaultAnalysis(), AnalysisFlags, AnalysisRef, CachedAnalysisItem, CacheResult, deriveAnalysisPepperFromMaster(), normalize() (+2 more)

### Community 82 - "i18n/index.ts"
Cohesion: 0.31
Nodes (7): expo-clipboard, i18next, resources, de, en, DEFAULT_NS, TranslationSchema

### Community 84 - "session.rs"
Cohesion: 0.24
Nodes (7): BridgeSessionSnapshot, clear_session(), load_session(), now_ms(), publish_session(), SESSION_TTL_MS, write_json_atomically()

### Community 85 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, build:chrome, build:firefox, build:firefox-local, dev, package:chrome, package:firefox (+8 more)

### Community 86 - "Vault V2 Key Envelope Roadmap"
Cohesion: 0.20
Nodes (9): Current V1 Behavior, Envelope Design Notes, Goal, Master Password Change, Migration Strategy, Non-Goals, Testing Plan, V2 Behavior (+1 more)

### Community 87 - "ConverterScreen.tsx"
Cohesion: 0.22
Nodes (12): CONVERT_FORMATS, ConvertDirection, ConvertFormat, ConvertResult, convertText(), fromBase64(), fromHex(), utf8Decode() (+4 more)

### Community 88 - "GoogleDriveClient.ts"
Cohesion: 0.09
Nodes (35): Props, UserInfoProps, fetchFile(), fetchUserInfo(), refreshAccessToken(), uploadFile(), buildMultipartBody(), escapeDriveQueryString() (+27 more)

### Community 89 - "verifyVaultV1Provider.ts"
Cohesion: 0.20
Nodes (7): react-native-sodium-jsi, getCryptoProvider(), rnSodiumProvider, td, te, verifyProviderInDev(), TEST_PAYLOAD

### Community 90 - "Terms Of Use"
Cohesion: 0.10
Nodes (20): 10. Permitted Use, 11. Open Source And Licenses, 12. Costs, 13. Third-Party Providers, 14. Updates, 15. Liability, 16. Ending Use, 17. Changes (+12 more)

### Community 91 - "UI Context"
Cohesion: 0.25
Nodes (7): i18n, Important Files, Interaction Polish, Menus And Dropdowns, Platform Model, Related UI Context, UI Context

### Community 92 - "CreditCardModule.tsx"
Cohesion: 0.31
Nodes (12): CreditCardModule(), CreditCardState, detectCardBrand(), digitsOnly(), formatCardNumber(), maskCardNumber(), passesLuhn(), concealActiveSecretReveal() (+4 more)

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
Cohesion: 0.07
Nodes (45): @react-native-assets/slider, useContentProtection(), Props, Props, SettingInfo, SettingInfoButton(), styles, Props (+37 more)

### Community 97 - "bundle"
Cohesion: 0.17
Nodes (12): bundle, active, category, copyright, createUpdaterArtifacts, externalBin, fileAssociations, icon (+4 more)

### Community 98 - "@react-navigation/native-stack"
Cohesion: 0.17
Nodes (15): @react-navigation/native-stack, ToolsStackParamList, HASH_ALGORITHMS, HashAlgorithm, hashBytes(), HASHERS, HashResult, hashText() (+7 more)

### Community 99 - "deriveIdentityClusters.ts"
Cohesion: 0.11
Nodes (25): Confidence And Trust, Core Idea, Data Model Direction, Design Tone, Identity Detail View, Identity Management Concept, Identity Tab, Important Principle (+17 more)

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
Cohesion: 0.04
Nodes (60): InlineNoticeProps, @gorhom/bottom-sheet, @radix-ui/react-popover, react-native, react-native-reanimated, react-native-svg, Props, styles (+52 more)

### Community 106 - "plugins"
Cohesion: 0.20
Nodes (10): args, customProtocol, plugins, cli, deepLink, updater, endpoints, pubkey (+2 more)

### Community 107 - "editHistory.ts"
Cohesion: 0.26
Nodes (11): Editor(), appendLog(), areValuesEqual(), cloneValue(), createLogEntry(), EditHistoryMeta, HistoryEntry, HistoryState (+3 more)

### Community 108 - "ValueIconsEnum"
Cohesion: 0.14
Nodes (13): ValueIconsEnum, BANK_ACCOUNT, BLANK, CREDIT_CARD, DIGITAL_CARD, DOCUMENT, IDENTITY, KEY (+5 more)

### Community 109 - "screen_lock.rs"
Cohesion: 0.11
Nodes (8): DeviceIdentity, get_device_identity(), CGSessionCopyCurrentDictionary(), emit(), ScreenLockPayload, Session, start(), wndproc()

### Community 110 - "VaultV2.test.ts"
Cohesion: 0.19
Nodes (8): libsodium-wrappers-sumo, td, te, webSodiumProvider, makeV2KeywrapAadBytes(), te, V2_KEYWRAP_AAD_OBJECT, V2_PAYLOAD_AAD_OBJECT

### Community 111 - "HomeScreen.tsx"
Cohesion: 0.07
Nodes (41): Fast Access, Titlebar And Chrome, expo-constants, showMainWindow(), resolveWindowControlsSide(), WindowControlsSide, WindowControlsStyle, headerSearchTransition (+33 more)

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
Cohesion: 0.27
Nodes (8): FilterAnalysisModal(), Props, PasswordStrengthLevel, MEDIUM, STRONG, WEAK, getPasswordStrengthIcon(), Divider()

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

### Community 124 - "ClavisPass Agent Context"
Cohesion: 0.22
Nodes (8): Always Know, ClavisPass Agent Context, Commands, Context Routing, Fast Map, graphify, High-Risk Rules, ToolsStack()

### Community 125 - "serve-webauthn-test-page.js"
Cohesion: 0.25
Nodes (4): __dirname, pagePath, port, server

### Community 126 - "reservePasskeyAssertion.ts"
Cohesion: 0.27
Nodes (8): normalizeCredentialId(), normalizeRpId(), reservePasskeyAssertion(), payload, validCounter(), PasskeyModuleType, PasskeyModuleTypeSchema, regex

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

### Community 137 - "vaultIdentity.ts"
Cohesion: 0.31
Nodes (8): getEmptyData(), createVaultId(), ensureVaultId(), normalizeVaultId(), resolveMergedVaultId(), VaultData, VaultIdentityMismatchError, testVault()

### Community 138 - "DigitalCardModule.tsx"
Cohesion: 0.27
Nodes (8): DigitalCardModule(), DigitalCardModuleProps, isDigitalCardType(), styles, DIGITAL_CARD_TYPES, DigitalCardModuleType, DigitalCardModuleTypeSchema, regex

### Community 141 - "encryptVaultContent.ts"
Cohesion: 0.22
Nodes (7): DEFAULT_ENCRYPT_MODE, EncryptMode, EncryptVaultContentResult, makeV1AadBytes(), te, V1_AAD_OBJECT, VaultV1

### Community 142 - "linux"
Cohesion: 0.67
Nodes (3): linux, depends, deb

### Community 144 - "PolicyCheckerScreen.tsx"
Cohesion: 0.24
Nodes (10): ToolSwitchRow(), checkPolicy(), DEFAULT_POLICY, longestRun(), PasswordPolicy, PolicyRuleId, PolicyRuleResult, MAX_REPEATS (+2 more)

### Community 171 - "withIosGoogleOAuthScheme.js"
Cohesion: 0.43
Nodes (5): ensureUrlScheme(), normalizeClientId(), {
  ensureUrlScheme,
  toReverseClientIdScheme,
}, toReverseClientIdScheme(), { withInfoPlist }

### Community 172 - "browser-extension/package.json"
Cohesion: 0.17
Nodes (11): react, react-dom, tldts, @types/react, @types/react-dom, typescript, name, private (+3 more)

### Community 175 - "Firefox Store Release Notes"
Cohesion: 0.25
Nodes (7): Extension Identity, Firefox Store Release Notes, Listing, Pre-Submit Check, Privacy Policy Draft, Release Artifacts, Reviewer Notes

### Community 176 - "ConfirmationModal.tsx"
Cohesion: 0.18
Nodes (11): ClearCompletedTasksModal(), Props, ClearModulesModal(), Props, Props, DeleteModuleModal(), Props, DiscardChangesModal() (+3 more)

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
Cohesion: 0.39
Nodes (8): bridge_dir(), BRIDGE_ENV_KEY, ensure_dir(), pairing_store_path(), platform_base_dir(), session_store_path(), write_request_store_path(), write_result_store_path()

### Community 189 - "Vault Modules Context"
Cohesion: 0.40
Nodes (4): Important Boundaries, Reorder Flows, Vault Modules Context, Verification

### Community 190 - "AuthProvider.tsx"
Cohesion: 0.23
Nodes (9): AuthContext, AuthContextType, AuthMasterContext, AuthMasterContextType, Props, ScreenLockLogoutController, initScreenLockLogout(), ListenFn (+1 more)

### Community 191 - "GlobalClipboardSnackbar.tsx"
Cohesion: 0.38
Nodes (7): Handler, handlers, subscribeClipboardCopied(), unsubscribeClipboardCopied(), ClipboardCopyPayload, GlobalClipboardSnackbar(), msToSecCeil()

### Community 192 - "appScheme.test.ts"
Cohesion: 0.43
Nodes (5): getAppRedirectUri(), getAppScheme(), Constants, resetExpoConfig(), setExpoConfig()

### Community 193 - "modulePolicy.ts"
Cohesion: 0.17
Nodes (13): buildEntryMeta(), EntryMeta, firstModule(), firstValue(), getSecretFor(), isManagedModule(), MANAGED_MODULE_VALUES, ManagedModules (+5 more)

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

### Community 198 - "securityScore.ts"
Cohesion: 0.33
Nodes (6): riskScoreFromCached(), computeSecurityScore(), computeSecurityStats(), SecurityLevel, securityLevelForScore(), SecurityStats

### Community 199 - "errorBus.ts"
Cohesion: 0.42
Nodes (6): Listener, listeners, subscribeGlobalError(), unsubscribeGlobalError(), GlobalErrorPayload, GlobalErrorSnackbar()

### Community 201 - "getModule.tsx"
Cohesion: 0.07
Nodes (69): Shared Module UI, expo-linking, EditRowControlsContainer(), GeneratorModal(), Props, ModuleContainer(), ModuleContainerProps, moduleStyles (+61 more)

### Community 202 - "Crypto Context"
Cohesion: 0.40
Nodes (4): Core Files, Critical Rules, Crypto Context, Verification

### Community 203 - "JwtDecoderScreen.tsx"
Cohesion: 0.43
Nodes (4): decodeJwt(), decodeSegment(), JwtDecodeResult, Props

### Community 204 - "hibp.ts"
Cohesion: 0.43
Nodes (6): expo-crypto, fetchRange(), getPwnedCountForPassword(), getPwnedCountsForPasswords(), requestCache, sha1Upper()

### Community 205 - "pinnedEntries.ts"
Cohesion: 0.60
Nodes (4): comparePinnedFirst(), isPinnedEntry(), orderPinnedFirst(), sortPinnedFirst()

### Community 206 - "ClavisPass Project Context"
Cohesion: 0.40
Nodes (4): ClavisPass Project Context, Context Files, First Runtime Files, High-Risk Areas

### Community 207 - "Desktop And Tauri Context"
Cohesion: 0.33
Nodes (5): Chrome And Drag Regions, Core Files, Desktop And Tauri Context, Runtime Model, Tauri Responsibilities

### Community 208 - "run_native_host"
Cohesion: 0.40
Nodes (3): read_frame(), run_native_host(), write_frame()

### Community 209 - "ExpiryModule.tsx"
Cohesion: 0.22
Nodes (9): ExpiryModule(), styles, ExpiryStatus, ExpiryModuleType, ExpiryModuleTypeSchema, regex, formatRelative(), getRelativeInfo() (+1 more)

### Community 210 - "pkce.web.ts"
Cohesion: 0.80
Nodes (4): base64Url(), createPkcePair(), randomBytes(), toCodeChallenge()

### Community 211 - "hotkeyRecordingBus.ts"
Cohesion: 0.50
Nodes (4): beginHotkeyRecording(), emit(), Listener, listeners

### Community 213 - "CloudStorageClient.test.ts"
Cohesion: 0.50
Nodes (3): target, v2, v3

### Community 215 - "BrowserWriteKind"
Cohesion: 0.50
Nodes (4): BrowserWriteKind, CreateEntryFromBrowser, ReservePasskeyAssertion, UpdateEntryFromBrowser

## Knowledge Gaps
- **134 isolated node(s):** `react`, `react-dom`, `tldts`, `@types/chrome`, `@types/react` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1823 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `vaultRecovery.ts`, `package.json`, `KeyGeneratorPanel.tsx`, `TotpTesterScreen.tsx`, `PolicyCheckerScreen.tsx`, `ClavisPassHubClient.ts`, `VaultDataType.ts`, `GoogleDriveLoginButton.tsx`, `riskModel.ts`, `DraggableModulesList.shared.tsx`, `PinGeneratorPanel.tsx`, `withIosGoogleOAuthScheme.js`, `store.ts`, `getModuleData`, `WindowDragRegion.test.tsx`, `useTheme`, `vaultDevices.ts`, `domain.ts`, `vite.config.ts`, `App.tsx`, `appScheme.test.ts`, `modulePolicy.ts`, `ValuesType.ts`, `QrGeneratorScreen.tsx`, `securityScore.ts`, `getModule.tsx`, `ToolsScreen.tsx`, `JwtDecoderScreen.tsx`, `pinnedEntries.ts`, `hotkeys.ts`, `CloudStorageClient.test.ts`, `ConverterScreen.tsx`, `GoogleDriveClient.ts`, `PasswordGeneratorPanel.tsx`, `@react-navigation/native-stack`, `DeviceStorageClient.ts`, `VaultV2.test.ts`, `reservePasskeyAssertion.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **What connects `react`, `react-dom`, `tldts` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `model/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05494078819646671 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `ref_react` to `model/types.ts`, `package.json`, `BrowserExtensionsScreen.tsx`, `KeyGeneratorPanel.tsx`, `EditScreen.tsx`, `TabNavigator.tsx`, `DigitalCardModule.tsx`, `TotpTesterScreen.tsx`, `react-i18next`, `PolicyCheckerScreen.tsx`, `AttachmentModule.tsx`, `NoteMarkdownPreview.tsx`, `FastAccess.ts`, `ClavisPassHubClient.ts`, `SettingsScreen.tsx`, `detectTauriEnvironment`, `LoginScreen.tsx`, `AnalysisDetailScreen.tsx`, `GoogleDriveLoginButton.tsx`, `DraggableModulesList.shared.tsx`, `PinGeneratorPanel.tsx`, `WindowDragRegion.test.tsx`, `WalletScreen.tsx`, `useTheme`, `App.tsx`, `Login.tsx`, `AuthProvider.tsx`, `AnalysisScreen.tsx`, `VaultRecoveryDialog.tsx`, `GlobalClipboardSnackbar.tsx`, `ValuesType.ts`, `QrGeneratorScreen.tsx`, `NavigationContainer.tsx`, `errorBus.ts`, `getModule.tsx`, `JwtDecoderScreen.tsx`, `ToolsScreen.tsx`, `hotkeys.ts`, `Modal`, `analysisEngine.ts`, `ExpiryModule.tsx`, `ConverterScreen.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `@react-navigation/native-stack`, `DeviceStorageClient.ts`, `SettingsQuickSelect.tsx`, `HomeScreen.tsx`, `PasswordStrengthLevel`, `vcardExport.ts`, `container/AnimatedOpacityContainer.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.01904761904761905 - nodes in this community are weakly interconnected._
- **Why does `useTheme()` connect `useTheme` to `model/types.ts`, `BrowserExtensionsScreen.tsx`, `KeyGeneratorPanel.tsx`, `EditScreen.tsx`, `TabNavigator.tsx`, `DigitalCardModule.tsx`, `TotpTesterScreen.tsx`, `react-i18next`, `PolicyCheckerScreen.tsx`, `AttachmentModule.tsx`, `NoteMarkdownPreview.tsx`, `FastAccess.ts`, `ClavisPassHubClient.ts`, `SettingsScreen.tsx`, `LoginScreen.tsx`, `AnalysisDetailScreen.tsx`, `WalletScreen.tsx`, `ConfirmationModal.tsx`, `App.tsx`, `Login.tsx`, `AnalysisScreen.tsx`, `VaultRecoveryDialog.tsx`, `GlobalClipboardSnackbar.tsx`, `ValuesType.ts`, `QrGeneratorScreen.tsx`, `NavigationContainer.tsx`, `errorBus.ts`, `getModule.tsx`, `JwtDecoderScreen.tsx`, `ToolsScreen.tsx`, `hotkeys.ts`, `Modal`, `ExpiryModule.tsx`, `CreditCardModule.tsx`, `PasswordGeneratorPanel.tsx`, `@react-navigation/native-stack`, `SettingsQuickSelect.tsx`, `ref_react`, `HomeScreen.tsx`, `PasswordStrengthLevel`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `ModulesEnum` be split into smaller, more focused modules?**
  _Cohesion score 0.03221288515406162 - nodes in this community are weakly interconnected._