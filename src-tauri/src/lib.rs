#![cfg_attr(target_os = "windows", windows_subsystem = "windows")]

pub mod bridge;
mod bridge_commands;
mod screen_lock;

use serde::{Deserialize, Serialize};
use std::{fs, path::PathBuf, time::Duration};
use tauri::{
    menu::{Menu, MenuItem, PredefinedMenuItem},
    tray::{TrayIconBuilder, TrayIconEvent},
    // Wichtig: diese Typen so importieren
    webview::NewWindowResponse,
    window::{Color, Effect, EffectsBuilder},
    AppHandle,
    Emitter,
    Manager,
    Size,
    WebviewUrl,
    WebviewWindowBuilder,
    WindowEvent,
};
use tauri_plugin_autostart::MacosLauncher;
use tauri_plugin_deep_link;
#[cfg(debug_assertions)]
use tauri_plugin_deep_link::DeepLinkExt;
use tauri_plugin_global_shortcut;
use tauri_plugin_oauth;
use tauri_plugin_os;
use tauri_plugin_shell;
use tauri_plugin_single_instance;
use tauri_plugin_updater;

mod commands;
mod device_identity;
mod native_host_registration;

#[derive(Serialize, Deserialize, Debug)]
struct WindowSize {
    width: f64,
    height: f64,
}

const DEFAULT_WINDOW_WIDTH: f64 = 601.0;
const DEFAULT_WINDOW_HEIGHT: f64 = 400.0;
const MIN_WINDOW_WIDTH: f64 = 350.0;
const MIN_WINDOW_HEIGHT: f64 = 350.0;

#[cfg(target_os = "windows")]
fn glass_window_effects() -> tauri::utils::config::WindowEffectsConfig {
    EffectsBuilder::new()
        .effect(Effect::Acrylic)
        .color(Color(245, 248, 255, 64))
        .build()
}

#[cfg(target_os = "macos")]
fn glass_window_effects() -> tauri::utils::config::WindowEffectsConfig {
    EffectsBuilder::new()
        .effect(Effect::UnderWindowBackground)
        .state(tauri::window::EffectState::Active)
        .radius(18.0)
        .build()
}

fn clamp_window_size(size: WindowSize) -> WindowSize {
    WindowSize {
        width: if size.width.is_finite() {
            size.width.max(MIN_WINDOW_WIDTH)
        } else {
            DEFAULT_WINDOW_WIDTH
        },
        height: if size.height.is_finite() {
            size.height.max(MIN_WINDOW_HEIGHT)
        } else {
            DEFAULT_WINDOW_HEIGHT
        },
    }
}

fn clamp_window_size_to_monitor(
    window: &tauri::WebviewWindow,
    requested_size: WindowSize,
) -> WindowSize {
    let mut size = clamp_window_size(requested_size);

    let monitor = window
        .current_monitor()
        .ok()
        .flatten()
        .or_else(|| window.primary_monitor().ok().flatten());

    let Some(monitor) = monitor else {
        return size;
    };

    let scale_factor = monitor.scale_factor().max(0.1);
    let work_area = monitor.work_area();
    let max_width = (work_area.size.width as f64 / scale_factor - 32.0).max(MIN_WINDOW_WIDTH);
    let max_height = (work_area.size.height as f64 / scale_factor - 32.0).max(MIN_WINDOW_HEIGHT);

    size.width = size.width.min(max_width);
    size.height = size.height.min(max_height);

    size
}

fn get_window_size_file_path(app_handle: &AppHandle) -> Option<PathBuf> {
    let dir = app_handle.path().app_data_dir().ok()?;
    if !dir.exists() {
        std::fs::create_dir_all(&dir).ok()?;
    }
    Some(dir.join("window-size.json"))
}

fn save_window_size(app_handle: &AppHandle, size: WindowSize) {
    let Some(size_file) = get_window_size_file_path(app_handle) else {
        eprintln!("Failed to resolve app data directory for window size");
        return;
    };

    if let Ok(json) = serde_json::to_string(&clamp_window_size(size)) {
        if let Err(e) = fs::write(size_file, json) {
            eprintln!("Fehler beim Speichern der Fenstergröße: {:?}", e);
        }
    }
}

fn load_window_size(app_handle: &AppHandle) -> Option<WindowSize> {
    let size_file = get_window_size_file_path(app_handle)?;
    if size_file.exists() {
        if let Ok(data) = fs::read_to_string(&size_file) {
            if let Ok(size) = serde_json::from_str::<WindowSize>(&data) {
                return Some(size);
            }
            eprintln!("Invalid window-size.json; removing stored window size");
            let _ = fs::remove_file(&size_file);
        }
    }
    None
}

fn schedule_exit_watchdog() {
    std::thread::spawn(|| {
        std::thread::sleep(Duration::from_secs(5));
        std::process::exit(0);
    });
}

fn show_main_window(app: &AppHandle<tauri::Wry>) {
    app.state::<commands::CloseBehaviorState>()
        .cancel_hide_watchdog();

    if let Some(window) = app.get_webview_window("main") {
        let _ = window.show();
        let _ = window.unminimize();
        let _ = window.set_always_on_top(true);
        let _ = window.set_focus();
        let _ = window.set_always_on_top(false);
    }
}

fn get_requested_vault_file_path(args: &[String]) -> Option<String> {
    args.iter()
        .filter(|arg| !arg.starts_with("--"))
        .filter_map(|arg| {
            let trimmed = arg.trim_matches('"');
            let path = PathBuf::from(trimmed);
            let extension = path
                .extension()
                .and_then(|value| value.to_str())
                .map(|value| value.to_ascii_lowercase());

            match extension.as_deref() {
                Some("lock") => Some(path.to_string_lossy().to_string()),
                _ => None,
            }
        })
        .next()
}

fn emit_vault_file_open_request(app: AppHandle<tauri::Wry>, path: String, reveal_window: bool) {
    if reveal_window {
        show_main_window(&app);
    }

    std::thread::spawn(move || {
        for delay_ms in [250, 900, 1800] {
            std::thread::sleep(Duration::from_millis(delay_ms));
            let _ = app.emit("vault-file-open-requested", path.clone());
        }
    });
}

fn schedule_hide_watchdog(app_handle: AppHandle, generation: u64) {
    std::thread::spawn(move || {
        std::thread::sleep(Duration::from_millis(500));

        let state = app_handle.state::<commands::CloseBehaviorState>();
        if !state.is_current_hide_watchdog(generation) {
            return;
        }

        let Some(window) = app_handle.get_webview_window("main") else {
            return;
        };

        if window.is_visible().unwrap_or(false) {
            let _ = window.minimize();

            std::thread::sleep(Duration::from_secs(5));

            let state = app_handle.state::<commands::CloseBehaviorState>();
            if !state.is_current_hide_watchdog(generation) {
                return;
            }

            let Some(window) = app_handle.get_webview_window("main") else {
                return;
            };

            if window.is_visible().unwrap_or(false) {
                std::process::exit(0);
            }
        }
    });
}

fn emit_lock_vault(app: &AppHandle<tauri::Wry>) {
    app.state::<commands::CloseBehaviorState>()
        .mark_pending_lock_request();
    let _ = app.emit("tray://lock-vault", ());
}

#[cfg(debug_assertions)]
fn prevent_default_plugin() -> tauri::plugin::TauriPlugin<tauri::Wry> {
    use tauri_plugin_prevent_default::Flags;

    tauri_plugin_prevent_default::Builder::new()
        .with_flags(Flags::all().difference(Flags::CONTEXT_MENU))
        .build()
}

#[cfg(not(debug_assertions))]
fn prevent_default_plugin() -> tauri::plugin::TauriPlugin<tauri::Wry> {
    tauri_plugin_prevent_default::init()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(commands::CloseBehaviorState::new())
        .plugin(prevent_default_plugin())
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_oauth::init())
        .plugin(tauri_plugin_cli::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_single_instance::init(|app, args, _cwd| {
            if app.get_webview_window("main").is_some() {
                show_main_window(app);
            } else {
                println!("main window not ready yet");
            }

            if let Some(path) = get_requested_vault_file_path(&args) {
                emit_vault_file_open_request(app.clone(), path, true);
            }
        }))
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_autostart::init(
            MacosLauncher::LaunchAgent,
            // Autostart launches always pass --hidden.
            // The frontend decides whether to keep the app hidden or show it
            // based on the persisted START_BEHAVIOR setting.
            Some(vec!["--hidden"]),
        ))
        .setup(|app| {
            if let Err(error) = bridge::session::clear_session() {
                eprintln!("Failed to clear stale browser bridge session on startup: {error}");
            }

            if let Err(error) = native_host_registration::register_native_host(app.handle()) {
                eprintln!("Failed to register browser native host: {error}");
            }

            #[cfg(debug_assertions)]
            if let Err(error) = app.deep_link().register("clavispass-dev") {
                eprintln!("Failed to register clavispass-dev deep link for development: {error}");
            }

            let app_handle = app.handle().clone();
            let requested_vault_file_path =
                get_requested_vault_file_path(&std::env::args().collect::<Vec<_>>());
            let requested_size = load_window_size(app.handle()).unwrap_or(WindowSize {
                width: DEFAULT_WINDOW_WIDTH,
                height: DEFAULT_WINDOW_HEIGHT,
            });
            let initial_size = clamp_window_size(requested_size);
            let startup_background = Color(13, 13, 13, 0);

            let builder = WebviewWindowBuilder::new(
                &app_handle,
                "main",
                WebviewUrl::App("index.html".into()),
            )
            .title("ClavisPass")
            .fullscreen(false)
            .resizable(true)
            .inner_size(initial_size.width, initial_size.height)
            .min_inner_size(MIN_WINDOW_WIDTH, MIN_WINDOW_HEIGHT)
            .background_color(startup_background)
            .decorations(false);

            #[cfg(any(target_os = "windows", target_os = "linux", target_os = "macos"))]
            let builder = builder.transparent(true);

            #[cfg(any(target_os = "windows", target_os = "macos"))]
            let builder = builder.effects(glass_window_effects());

            let builder = builder
                .content_protected(true)
                .maximizable(false)
                .use_https_scheme(true)
                .zoom_hotkeys_enabled(false)
                .visible(false)
                .devtools(cfg!(debug_assertions));

            let main_window = builder
                .on_new_window(|url, _features| {
                    eprintln!("Blocked webview new-window request: {url}");
                    NewWindowResponse::Deny
                })
                .build()?;

            #[cfg(any(target_os = "windows", target_os = "macos"))]
            if let Err(error) = main_window.set_effects(glass_window_effects()) {
                eprintln!("Failed to apply glass window effects: {error}");
            }

            let size = clamp_window_size_to_monitor(&main_window, initial_size);
            let _ = main_window.set_size(Size::Logical(tauri::LogicalSize::new(
                size.width,
                size.height,
            )));
            let _ = main_window.center();

            if let Some(path) = requested_vault_file_path {
                emit_vault_file_open_request(app_handle.clone(), path, false);
            }

            #[cfg(desktop)]
            {
                let app_handle_for_lock = app.handle().clone();
                screen_lock::start(app_handle_for_lock);
            }
            // Tray setup
            let show_i = MenuItem::with_id(app, "show", "Show", true, None::<&str>)?;
            let lock_i = MenuItem::with_id(app, "lock_vault", "Lock Vault", true, None::<&str>)?;
            let settings_i = MenuItem::with_id(app, "settings", "Settings", true, None::<&str>)?;
            let separator_i = PredefinedMenuItem::separator(app)?;
            let quit_i = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;
            let menu =
                Menu::with_items(app, &[&show_i, &lock_i, &settings_i, &separator_i, &quit_i])?;

            TrayIconBuilder::<tauri::Wry>::with_id("main")
                .icon(app.default_window_icon().unwrap().clone())
                .menu(&menu)
                .show_menu_on_left_click(false)
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click { button, .. } = event {
                        if button == tauri::tray::MouseButton::Left {
                            let app = tray.app_handle();
                            show_main_window(app);
                        }
                    }
                })
                .on_menu_event(
                    |app: &AppHandle<tauri::Wry>, event| match event.id.as_ref() {
                        "show" => {
                            show_main_window(app);
                        }
                        "lock_vault" => {
                            emit_lock_vault(app);
                        }
                        "settings" => {
                            show_main_window(app);
                            let _ = app.emit("tray://open-settings", ());
                        }
                        "quit" => {
                            println!("quit menu item was clicked");
                            app.exit(0);
                        }
                        _ => {
                            println!("menu item {:?} not handled", event.id);
                        }
                    },
                )
                .build(app)?;

            // Fenstergröße wiederherstellen
            Ok(())
        })
        .on_window_event(|window, event| {
            if window.label() == "main" {
                if let WindowEvent::Resized(size) = event {
                    let app_handle = window.app_handle().clone();
                    let state = app_handle.state::<commands::CloseBehaviorState>();
                    let generation = state.schedule_resize_save();
                    let scale_factor = window.scale_factor().unwrap_or(1.0).max(0.1);
                    let size_data = WindowSize {
                        width: size.width as f64 / scale_factor,
                        height: size.height as f64 / scale_factor,
                    };
                    std::thread::spawn(move || {
                        std::thread::sleep(Duration::from_millis(300));

                        let state = app_handle.state::<commands::CloseBehaviorState>();
                        if state.is_current_resize_save(generation) {
                            save_window_size(&app_handle, size_data);
                        }
                    });
                }
                if let WindowEvent::CloseRequested { api, .. } = event {
                    let app_handle = window.app_handle();
                    let close_behavior = app_handle.state::<commands::CloseBehaviorState>();

                    if close_behavior.should_exit_on_close() {
                        schedule_exit_watchdog();
                        app_handle.exit(0);
                    } else {
                        close_behavior.mark_pending_lock_request();
                        let _ = window.emit("tray://lock-vault", ());
                        let generation = close_behavior.begin_hide_watchdog();
                        let _ = window.hide();
                        schedule_hide_watchdog(app_handle.clone(), generation);
                    }
                    api.prevent_close();
                }
            }
        })
        .invoke_handler(tauri::generate_handler![
            commands::save_key,
            commands::get_key,
            commands::remove_key,
            commands::is_system_auth_available,
            commands::authenticate_with_system,
            commands::close_main_window,
            commands::focus_main_window,
            commands::set_close_behavior,
            commands::claim_pending_lock_request,
            commands::update_tray_menu,
            commands::set_content_protection,
            commands::reset_window_size,
            commands::clear_clipboard_text,
            commands::read_clipboard_text,
            device_identity::get_device_identity,
            bridge_commands::bridge_publish_session,
            bridge_commands::bridge_clear_session,
            bridge_commands::bridge_list_pending_pairings,
            bridge_commands::bridge_list_paired_clients,
            bridge_commands::bridge_list_rejected_clients,
            bridge_commands::bridge_approve_pairing,
            bridge_commands::bridge_reject_pairing,
            bridge_commands::bridge_revoke_pairing,
            bridge_commands::bridge_claim_pending_writes,
            bridge_commands::bridge_complete_write_request
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
