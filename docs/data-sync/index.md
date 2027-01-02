# Data and Sync

Mindwtr stores data locally and supports multiple synchronization options between devices.

Mindwtr does **not** run a hosted cloud service. Sync is local‑first and user‑configured: you choose how the `data.json` file (and `attachments/`) moves between devices. Nothing moves until you set up one of the options below. Once configured, it keeps working on its own.

Current desktop and mobile builds split settings into two pages:
- **Settings → Sync** for backend setup, sync options, history, and recovery snapshots
- **Settings → Data** for backup/restore/import, attachment cleanup, and diagnostics

This page is the user-facing setup and recovery guide for the docs site. For maintainer-level merge rules and diagnostics fields, see [Sync Algorithm](/data-sync/sync-algorithm).

For desktop vault import and note deep links, see [Obsidian Integration](/power-users/obsidian).

---

## Data Storage

### Desktop

Data is stored in a local SQLite database, with a JSON sync/backup file:

| Platform    | Database (SQLite)                                  | JSON (sync/backup)                                     |
| ----------- | -------------------------------------------------- | ------------------------------------------------------ |
| **Linux**   | `~/.local/share/mindwtr/mindwtr.db`                 | `~/.local/share/mindwtr/data.json`                     |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db`                      | `%APPDATA%/mindwtr/data/data.json`                          |
| **macOS**   | `~/Library/Application Support/mindwtr/data/mindwtr.db`  | `~/Library/Application Support/mindwtr/data/data.json`      |

Config is stored separately:

| Platform    | Location                                      |
| ----------- | --------------------------------------------- |
| **Linux**   | `~/.config/mindwtr/config.toml`               |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml`               |
| **macOS**   | `~/Library/Application Support/mindwtr/config/config.toml` |

> Legacy Tauri builds used `~/.config/tech.dongdongbh.mindwtr/` and `~/.local/share/tech.dongdongbh.mindwtr/` on Linux. These are auto-migrated when detected.

### Mobile

Data is stored in a local SQLite database, with a JSON sync/backup file:

- **SQLite DB**: `mindwtr.db`
- **JSON backup**: `data.json`

---

## Sync Backends

Mindwtr directly supports five sync backends:

- **Native iCloud / CloudKit Sync**: Apple-only native sync for core data and attachment assets where available
- **File Sync**: a user-selected folder/file (`data.json` + `attachments/`)
- **Dropbox OAuth Sync**: direct Dropbox App Folder sync in supported builds
- **WebDAV**: any compatible WebDAV endpoint
- **Mindwtr Cloud (Self-Hosted)**: your own `apps/cloud` endpoint

![Setting up sync: pick a backend in Settings, enter the folder, server URL or sign-in, then press Save, which tests the target. WebDAV also needs a write test and a passphrase is optional. Side branches show a refused setup, a paused sync and a retry.](/assets/diagrams/sync-setup.svg)

[Open the interactive diagram](/assets/diagrams/sync-setup.html){target="_self"}

### At a glance

| Backend | Platforms | Setup effort | Relative speed | Conflict handling | Best for |
| --- | --- | --- | --- | --- | --- |
| **File Sync** (folder) | Native desktop/mobile | Low, pick a folder | Fastest (plain filesystem) | File-level; the folder provider sees one file | Syncthing, existing cloud-drive clients, LAN |
| **WebDAV** | Native apps; browser/PWA with CORS | Medium, server URL + credentials | Slower, HTTP round-trip per request | App-controlled, per-item merge | Nextcloud/ownCloud/Fastmail, remote BYOS |
| **Mindwtr Cloud (self-hosted)** | Native apps + browser/PWA | Higher, deploy `apps/cloud` + token | Fast, single endpoint, server merges on write | App + server-side merge | Several devices editing concurrently |
| **Dropbox** | Supported native builds | Low, OAuth sign-in | Moderate, provider API | App-controlled, per-item merge | Easiest cloud option without your own server |
| **iCloud / CloudKit** | Apple builds | Low, toggle in Settings | Fast, per-record sync | Per-record CloudKit merge | Apple-only device sets |

Speed differences matter most with large attachments, which WebDAV and Dropbox transfer as individual uploads/downloads. See [Data lifecycle](/data-sync/data-lifecycle) for what actually moves during a sync.

### Data ownership

| Mode | Does a copy leave the device? | You control | Remote copy |
| --- | --- | --- | --- |
| **Sync off** | No | The device and its backups | None |
| **File Sync** | Only if another tool replicates the selected folder | The folder and any provider or device that syncs it | `data.json` and attachment files in that folder |
| **Dropbox** | Yes | The connected Dropbox account | `/Apps/Mindwtr/data.json` and attachments in the app folder |
| **iCloud / CloudKit** | Yes | The Apple ID and iCloud account | CloudKit records and attachment assets |
| **WebDAV** | Yes | The endpoint, account, and credentials | `data.json` and attachments on that WebDAV server |
| **Mindwtr Cloud (self-hosted)** | Yes | The deployment, storage, and access token | Sync data and attachments on that server |

Native apps use a local SQLite database as the source of truth. The browser/PWA build instead keeps its local dataset in origin-scoped browser storage, so clearing site data or changing the site origin removes access to that local copy. File Sync is unavailable in the browser. Browser WebDAV works only when the server’s CORS policy allows the PWA origin.

File-based sync uses human-readable JSON and keeps attachments as files, so treat the selected folder, provider account, or server as trusted storage. Mindwtr does not operate a hosted sync service. Direct Dropbox requests are not proxied through the Mindwtr developer, and Dropbox tokens stay on your device.

In **Settings → Sync**, supported builds show these as one backend selector, then explain the selected setup path:

- **Cloud Sync**: **Dropbox** and **iCloud** on Apple platforms
- **Folder / File Sync**: **File**
- **Advanced / Custom Server**: **WebDAV** and **Self-Hosted**

Existing Dropbox setups continue to work; they are simply shown as the top-level **Dropbox** backend under the **Cloud Sync** explanation instead of being nested under a self-hosted/cloud-provider picker.

### Direct vs indirect provider support

- **Directly supported providers/protocols**: native iCloud / CloudKit on supported Apple builds, WebDAV servers, the Mindwtr self-hosted endpoint, and Dropbox OAuth (supported builds).
- **Indirectly supported providers**: iCloud Drive, Google Drive, OneDrive, Syncthing, network shares, and Dropbox via File Sync.
- **Important**: native iCloud sync is **Apple-only**. Android, Windows, and Linux should use File Sync, WebDAV, Mindwtr Cloud, or Dropbox instead.

**Quick guidance:**
- **Dropbox**: easiest cross-platform cloud option in supported builds; connect with OAuth and Mindwtr uses its Dropbox App Folder.
- **Syncthing**: device-to-device file sync. Best on the same LAN/subnet. For remote sync, use a Syncthing relay or a mesh VPN (Nebula/Tailscale).
- **WebDAV**: use a provider that supports WebDAV (e.g., Nextcloud, ownCloud, Fastmail, self-hosted).
- **iCloud**: use native iCloud sync on supported Apple builds, including attachment assets, or iCloud Drive via File Sync.
- **Google Drive/OneDrive**: use File Sync (and Android bridge apps when needed).

## Sync Recommendations

- **Easiest plug-and-play cloud sync:** Dropbox OAuth in supported builds.
- **Best Apple-only setup:** native iCloud / CloudKit on supported Apple builds.
- **Best BYOS remote sync:** WebDAV or Mindwtr Cloud (Self-Hosted). The app controls the sync cycle and merges per item.
- **Android + Windows without a cloud account:** File Sync with Syncthing over your own Wi-Fi — follow the Syncthing setup order below, and let both devices finish their first Syncthing exchange before opening Mindwtr on the second one.
- **File Sync (Syncthing/Dropbox/etc.):** works, and Mindwtr still merges per item whenever it reads the file — but the folder tool replicates `data.json` on its own schedule, and when two devices write before it converges, **that tool resolves the collision at whole-file level** (newest file wins, or a `sync-conflict` copy forks), so one side's version can be set aside before Mindwtr can merge it.
- **Best practices for File Sync:** avoid editing on two devices at the same time, and wait for sync to finish before opening the app on another device. If conflicts appear, keep the newest `data.json` and delete the `data.json.sync-conflict-*` copies.

### Desktop Proxy

On desktop, Mindwtr can use an optional HTTP(S) proxy for network requests such as WebDAV, Dropbox, self-hosted Cloud sync, and external calendar subscriptions.

Set it in **Settings → Advanced → Network → Proxy URL**. Use a full URL such as `http://proxy-host:port` or `https://proxy-host:port`. Leave it blank to use the default network behavior, including any supported `HTTP_PROXY` / `HTTPS_PROXY` environment variables.

The in-app field is intentionally minimal: it is a single proxy URL, not a full proxy manager. SOCKS, PAC files, and per-backend proxy rules are not configured there. The setting is not synced across devices.

## Conflict Recovery

Mindwtr normally resolves item conflicts automatically. If a task you deleted comes back after syncing, the most common cause is a concurrent edit on another device inside the delete-vs-live ambiguity window. When revision numbers tie and operation times are within 30 seconds, Mindwtr preserves the live edit so it does not silently discard work.

What to do:
1. Open **Settings → Sync** and check the latest sync status/history for conflicts.
2. If the returned task is still unwanted, delete it again after all devices have finished syncing.
3. If both devices still disagree, sync each device manually one at a time, then keep the version you want and delete/restore once more.
4. If you need to recover older data, use **Settings → Data** or **Settings → Sync → Recovery snapshots** before making more edits. On iPhone and iPad with v1.4.0 or later, recovery snapshots are in **Settings → Data → Backup**.

### 1. Native iCloud / CloudKit Sync (Apple-only)

Mindwtr includes a native **iCloud** backend on supported Apple builds.

- **Guide**: [iCloud Sync](/data-sync/icloud)
- **Best for**: Apple-only device setups where you want a simpler experience than managing a shared folder
- **Not for**: Android, Windows, or Linux devices in the same sync setup

This backend is available on iPhone, iPad, and macOS. If you prefer a folder-based setup on macOS, you can still use **iCloud Drive + File Sync** instead.

### 2. File Sync

Sync via a shared JSON file with any folder-based sync service:

- Dropbox
- Google Drive
- Syncthing
- OneDrive
- iCloud Drive
- Any network folder

#### iCloud Drive as File Sync (macOS + iOS)

iCloud Drive also works with Mindwtr through **File Sync** if you want to sync through a shared folder instead of the native CloudKit backend.

Recommended setup:
1. On macOS, create a folder like `iCloud Drive/Mindwtr`.
2. In Mindwtr desktop, set **Sync Backend = File** and pick that folder.
3. Export once to create `data.json` and `attachments/`.
4. Wait for iCloud Drive to finish uploading.
5. On iOS, in Mindwtr mobile **Settings → Sync → Select Folder**, choose the same iCloud Drive folder in Files.
   - If a provider is greyed out in the iOS folder picker, select any JSON file inside the target folder. Mindwtr will still use that folder for `data.json` and `attachments/`.

Important:
- Sync both `data.json` **and** `attachments/`. Attachments are part of sync data.
- Do not move only `data.json` without `attachments/`, or attachment metadata/files can drift.
- If iCloud Optimize Storage offloads files, let Files re-download before running a manual sync.

#### iOS file bookmarks for Google Drive, OneDrive, and other Files providers

On iOS, Google Drive, OneDrive, and similar providers can be used through **File Sync** when they expose a file in the Files picker. If folder selection is unavailable, pick an existing JSON file in the target folder; Mindwtr stores a security-scoped bookmark and uses it for later reads and writes.

This file-scoped provider mode syncs `data.json`. Attachment folders are not available through every Files provider bookmark, so use native iCloud/CloudKit, Dropbox, WebDAV, or self-hosted Cloud when attachments need to sync reliably. If iOS reports that bookmark access expired, re-select the sync file in **Settings → Sync**.

#### Syncthing Notes (Recommended Setup)

Syncthing works well with Mindwtr, but the initial setup order matters.
Devices must be able to reach each other: best on the same subnet/LAN, or via a relay/mesh VPN (e.g., Nebula or Tailscale) if you want remote syncing.

**Recommended flow:**
1. Create a single Syncthing folder (e.g., `Mindwtr/`) and let it fully sync.
2. On desktop, choose that folder in **Settings → Sync** with the **File** backend selected.
3. **Export Backup** to that folder to create `data.json` and `attachments/`.
4. Wait for Syncthing to finish syncing to your phone.
5. On mobile, select the same folder in **Settings → Sync**.

**Why you see `attachments (1)` / `attachments (2)`**
Syncthing creates duplicate folders when both devices create or modify the same folder at the same time. This often happens if both devices open Mindwtr before the initial sync completes.

**How to fix duplicates:**
1. Pick the “real” `attachments/` folder (usually the one with more files).
2. Move files from `attachments (1)`/`attachments (2)` into `attachments/`.
3. Delete the duplicate folders and let Syncthing converge.

**Important:** Don’t sync `~/.local/share/mindwtr` directly. Mobile storage is sandboxed. Use the file sync folder + `data.json` instead.
If you already synced the app data directory, switch to a dedicated sync folder and re-select it in Settings.

#### Google Drive on Android (File Sync) and Dropbox File-Sync Fallback

Google Drive does **not** provide WebDAV. If you want to use Google Drive with file sync on Android, you need a bridge app that keeps a local folder in sync (so Mindwtr can read/write `data.json` directly).

Dropbox users on Android can use native Dropbox sync in supported builds. If you prefer file sync, the same bridge-app approach also works for Dropbox.

Examples:
- **Dropsync** (Dropbox)
- **Autosync** (Google Drive)
- **FolderSync** (generic)

Then point Mindwtr to the local synced folder in **Settings → Sync**.

#### OneDrive on Android (Recommended Setup)

Android’s official OneDrive app does **not** keep a local folder in continuous two‑way sync.
To use OneDrive reliably with Mindwtr on Android, install a “bridge” app:

- **OneSync (Autosync for OneDrive)**
- **FolderSync**

Then:
1. Create a OneDrive folder for Mindwtr (on desktop).
2. Use the bridge app to sync that folder to a local folder on Android.
3. In Mindwtr, select that local folder in **Settings → Sync** (Mindwtr will use `data.json` inside).

#### Flatpak (Linux)

The Flatpak build runs in a sandbox and asks for no filesystem access of its own. When you pick a sync folder, the desktop's file portal grants access to just that folder, and Mindwtr may show the path as something like `/run/user/1000/doc/abcd/Mindwtr`.

- That path is the portal's mapping to the folder you chose, not a separate Mindwtr data directory.
- Point Syncthing and other sync tools at the folder you originally chose. They cannot see the portal path, which exists only inside Mindwtr's sandbox.

Check that `data.json` appears in the folder you selected. If it does not, the portal grant is not working on your setup, and you can give Mindwtr direct access to one folder as a fallback:

```bash
flatpak override --user --filesystem="$HOME/Mindwtr" tech.dongdongbh.mindwtr
```

Restart Mindwtr afterwards. This is a troubleshooting step rather than the normal setup — the portal is the intended path, so please report it if you need this.

### 3. WebDAV Sync

Sync directly to a WebDAV server:

- Nextcloud
- ownCloud
- Fastmail
- Any WebDAV-compatible server

Mindwtr now creates missing parent folders automatically before the first `PUT`, so you can point it at a new empty folder without manually pre-creating every level.

WebDAV uses HTTPS for public URLs. Plain HTTP is allowed automatically for recognized local/private targets such as `localhost`, `127.0.0.1`, `10.x.x.x`, `172.16.x.x` through `172.31.x.x`, `192.168.x.x`, loopback/private IPv6 addresses, `*.local`, and `*.home.arpa`. For custom DNS, VPN hostnames, Tailscale, ZeroTier, and any name that is not recognized as local/private, use HTTPS or enable **Allow insecure connections (HTTP)** in the sync settings. Data then travels unencrypted, so only use the override on a network you trust. On iOS the switch cannot lift Apple's own rule: iOS blocks plain HTTP to a full domain name, such as a Tailscale `*.ts.net` name, even with the switch on. Use HTTPS for those names on iPhone and iPad; with Tailscale, `tailscale serve` gives the server an HTTPS address.

### 4. Mindwtr Cloud (Self-Hosted)

For advanced users, Mindwtr includes a simple sync server (`apps/cloud`) that can be self-hosted.

- **Protocol**: Simple REST API (GET/PUT)
- **Auth**: Bearer token (mapped to a specific data file on the server)
- **Deployment**: Node.js/Bun
- **Docker setup**: [Docker Deployment](/power-users/docker-deployment)
- **Operations guide**: [Cloud Deployment](/data-sync/cloud-deployment)

Important client note:

- **HTTPS is required for public Mindwtr Cloud URLs.** Plain HTTP is allowed automatically for local/private targets such as `localhost`, `127.0.0.1`, `10.x.x.x`, `172.16.x.x` through `172.31.x.x`, `192.168.x.x`, loopback/private IPv6 addresses, `*.local`, and `*.home.arpa`.
- If you are exposing Cloud outside a trusted LAN, put the server behind HTTPS with a reverse proxy such as `caddy`, `nginx`, or `traefik`.
- Use HTTPS for custom DNS, VPN hostnames, Tailscale, ZeroTier, and any name that is not recognized as local/private, or enable **Allow insecure connections (HTTP)** in the sync settings to accept that hostname over plain HTTP. Data then travels unencrypted, so only use it on a network you trust. On iOS the switch cannot lift Apple's own rule: iOS blocks plain HTTP to a full domain name, such as a Tailscale `*.ts.net` name, even with the switch on. Use HTTPS for those names on iPhone and iPad; with Tailscale, `tailscale serve` gives the server an HTTPS address.

### 5. Dropbox OAuth Sync

Mindwtr also supports direct Dropbox sync in supported desktop/mobile builds.

- **Scope**: Dropbox App Folder (`/Apps/Mindwtr/`)
- **Synced data**: `data.json` and `attachments/*`
- **Auth**: OAuth 2.0 + PKCE
- **Setup**: choose **Dropbox** in **Settings → Sync**, connect your account, then run **Test connection**
- **Guide**: [Dropbox Sync](/data-sync/dropbox)

---

## How Sync Works

### Auto-Sync

Mindwtr automatically syncs in the following situations:

- **On startup**: shortly after the app launches.
- **On data changes**: shortly after task/project changes, with a short debounce so rapid edits sync together.
- **On app focus**: when the desktop app regains focus, throttled to every 30 seconds; this still runs without local edits so remote changes can be pulled promptly.
- **On app blur/background**: when you switch away from the desktop app, but only if there are pending local changes to push.
- **Periodic desktop heartbeat**: every 15 minutes while Mindwtr is running.

Automatic retries after backend failures start after about one minute and increase to ten minutes after repeated failures. A provider-supplied retry delay can override that schedule. Manual sync remains available.

### Sync on Phones and Battery

On Android and iOS the triggers above apply with two differences. Mindwtr syncs when you leave the app and again when you return to it if the last sync is older than 30 seconds. For WebDAV, self-hosted cloud, Dropbox and iCloud it also registers a scheduled background job with a 15-minute minimum interval, also while the app is closed; the operating system decides when it can actually run; File Sync never registers that job and only syncs while the app is open. After each automatic cycle the app waits at least nine times the length of that cycle before starting the next one (minimum 5 seconds, maximum 5 minutes), so a large library syncs less often rather than continuously.

The cost of one cycle grows with the size of your library and with how much changed. Sync encryption is not a battery factor: encrypting or decrypting the document takes a few milliseconds per cycle, and the deliberately slow key derivation runs only when you set, change or enter the passphrase.

If sync still uses more battery than you want:

- **Restrict background usage** for Mindwtr in the Android battery settings. This stops only the scheduled job; syncing while the app is open is unaffected. It is safe for your data: every cycle is one complete read, merge and write, and a cycle the system interrupts simply runs again from the start the next time the app is open.
- **Use File Sync** with a sync app of your choice if you do not need Mindwtr itself to sync in the background.

Background scheduling is automatic and the interval picker is removed. When you next open the app, previously saved intervals, including Off, move to the same automatic schedule. Turning sync off entirely still disables background sync. Scheduled jobs may be delayed or skipped by the operating system; manual sync and syncing while the app is open remain available.

### Settings Sync Options

Mindwtr can sync select preferences across devices. Configure in **Settings → Sync → Settings sync options**.

Available options include:
- **Appearance** (theme)
- **Language & date format**
- **GTD preferences** (default schedule time, Focus task limit, task editor layout)
- **External calendar URLs** (ICS subscriptions)
- **AI settings** (models/providers)
- **Saved Filters** (Focus filter presets)

> API keys, custom AI endpoint URLs (including the speech-to-text endpoint), extra request parameters, and local model paths are never synced. Enter a custom endpoint once on each device.
> Settings conflict resolution is group-based. If two devices edit different fields in the same settings group at nearly the same time, the newer group update can overwrite the older one.

### Merge Strategy

Mindwtr uses **revision-aware Last-Write-Wins (LWW)** per item:
- Each task, project, section, and area carries an `updatedAt` timestamp.
- When available, revision metadata (`rev` and `revBy`) is used before falling back to plain timestamps.
- Soft-deleted items (tombstones) are preserved so deletions propagate correctly across devices.

Delete-vs-live conflicts use the **last operation time**, not just the raw `updatedAt`:
- For deleted items, Mindwtr compares `deletedAt` against the live item's latest update.
- If the delete and live edit are more than 30 seconds apart, the newer operation wins.
- Inside that 30-second ambiguity window, a higher revision number still wins when available. Otherwise, Mindwtr preserves the live item instead of eagerly letting the tombstone win.
- Practical effect: if you delete a task on one device within about 30 seconds of editing it on another device, the edited live task may reappear after sync. Delete it again after the devices have synced if you meant to remove it.

Clock-skewed future timestamps more than 5 minutes ahead of the merge clock are clamped during merge safety checks so a bad device clock does not dominate forever. If both sides are clamped into the future, Mindwtr still preserves their relative ordering instead of treating them as a false tie.

Detailed merge tie-breaks, retry behavior, and conflict examples live in [Sync Algorithm](/data-sync/sync-algorithm). This page keeps the storage and operational overview only.

Archive retention (available from v1.3.4, off by default) is separate from tombstone retention. Expiration removes archived contents from the current library and creates deletion markers dated at the actual deletion time. The default tombstone-retention period remains **90 days**; a parent marker can remain longer while surviving children reference it. Archive retention does not erase existing backups, recovery snapshots, exports, or provider-managed version history. See [Archived on desktop](/use/desktop) or [History on mobile](/use/mobile) for eligibility and confirmation behavior.

### Conflict Visibility & Clock Skew

After each sync, Mindwtr stores sync stats in settings:

- **Conflicts**: total conflict count and a small sample of conflicting IDs
- **Clock skew**: max observed timestamp skew between devices
- **Timestamp fixes**: when `updatedAt < createdAt`, timestamps are corrected during merge

You can see these details in **Settings → Sync** (desktop and mobile). Large skew values usually indicate device clocks are out of sync.
On mobile, sync history entries are collapsed by default; tap to expand.

### Attachment Sync & Cleanup

- Attachments are synced **after** metadata merges.
- Missing attachments remain as placeholders until downloaded.
- Mindwtr cleans orphaned local attachment copies and metadata. Desktop users can also start cleanup from **Settings → Data**.
- WebDAV and other backends with versioned deletion can remove the remote object. This cleanup uses the references known to the current device, not a global reference count. Let devices sync before deleting shared attachments, and reattach the file if cleanup removes a remote copy another device still needs.
- File Sync clears the orphaned metadata and local bookkeeping but keeps immutable attachment generations in the shared folder. A lagging device may still reference one of those files, so Mindwtr cannot prove that automatic deletion is safe. The folder can grow over time.

To reclaim File Sync space, first make a filesystem copy of the entire shared File Sync folder, including `data.json` and `attachments/`, and store that copy outside the sync service. Then let every device finish syncing. Remove only attachment generation files that you have verified no device needs. Deleting the Mindwtr data document, lock files, or a generation you cannot identify can cause data loss.

---

## Desktop Sync Setup

### File Sync

1. Open **Settings → Sync**
2. Set **Sync Backend** to **File**
3. Click **Browse…** and select a folder in your sync service
4. Click **Save**

Mindwtr will automatically sync on startup and when data changes.

### WebDAV Sync

1. Open **Settings → Sync**
2. Set **Sync Backend** to **WebDAV**
3. Enter your WebDAV server details:
   - **URL**: Folder URL; Mindwtr will store `data.json` inside (e.g., `https://nextcloud.example.com/remote.php/dav/files/user/Mindwtr`)
   - **Username**: Your WebDAV username
   - **Password**: Your WebDAV password
4. Click **Save WebDAV**

If the target folder path does not exist yet, Mindwtr will try to create the missing parent collections automatically before uploading `data.json`.

Mindwtr tests the server's write safety before it starts syncing. The server must return a strong ETag for `data.json` and honor `If-None-Match` and `If-Match` conditions for creates, replacements, and deletes. Saved WebDAV setups without a recorded safety proof run the same test before they sync. If the check fails, Mindwtr stops sync and reports that the server is incompatible; use a server or configuration that supports these conditions before trying again.

On desktop, clear the WebDAV URL and click **Save WebDAV** to remove the saved WebDAV settings and password. If WebDAV is active, sync switches off; another active backend stays selected. Switching backends alone keeps the previous settings for reuse. You do not need to edit configuration or credential-binding files manually.

> **Linux note:** If your desktop session does not provide a Secret Service keyring (for example `org.freedesktop.secrets` is unavailable), Mindwtr falls back to plaintext secrets storage in `~/.config/mindwtr/secrets.toml`, with owner-only file permissions. These credentials are separate from the task database.

> **Flatpak (v1.3.3):** Credentials use the Secret portal and an encrypted local store. Direct access to the host keyring is not required. Existing plaintext fallback credentials are removed only after a verified encrypted write. If you previously enabled keyring access through Flatseal and saved credentials only in the host keyring, reconnect Dropbox or re-enter the affected passwords once; those host entries are not deleted. If the portal is unavailable or access is declined, Mindwtr retains its local plaintext fallback and shows a warning. This change is not included in v1.3.2.

> **Snap (v1.3.10 and later):** Mindwtr uses the desktop Secret portal to encrypt locally stored credentials. If the portal is unavailable or access is denied, Mindwtr warns when it saves a credential in plaintext.

> **Tip:** For Nextcloud, the URL format is:
> `https://your-server.com/remote.php/dav/files/USERNAME/path/to/folder`
>
> URLs with explicit ports are supported (e.g., `https://example.com:5000/mindwtr`).

## Mobile Sync Setup

Mobile sync requires manually selecting a sync folder due to Android/iOS storage restrictions.

On iOS, some cloud providers may not expose folder selection in Files. In that case, select any JSON file inside the target sync folder; Mindwtr will resolve and use the folder path for sync.

On Android, choose an on-device folder for File Sync. To use Google Drive, have a separate folder-sync app mirror the cloud folder to that local folder, then select the local folder in Mindwtr. Do not select the Google Drive cloud location directly. See **Google Drive on Android (File Sync) and Dropbox File-Sync Fallback** above. Dropbox or WebDAV are direct alternatives.

### 1. Export Your Data First

1. Go to **Settings → Data**
2. Tap **Export Backup**
3. Save the file to your sync folder. On Android, use the same on-device folder that you will select in Mindwtr

### 2. Select Sync Folder

1. In **Settings → Sync**
2. Tap **Select Folder**
3. Navigate to your sync folder
4. Select the folder that contains (or will contain) `data.json`

### 3. Auto-Sync

Mobile now syncs automatically:
- When the app goes to background
- After data changes, with a backend-aware debounce (remote: 2 seconds for the first change and 5 seconds for continued changes; file: 8 and 15 seconds) and pacing based on recent sync duration
- When returning to the app after more than 30 seconds for remote backends or 45 seconds for file sync

You can also tap **Sync** manually anytime in Settings.

---

## SQLite + JSON Sync Bridge

Mindwtr uses SQLite as the primary local store. `data.json` is the sync and backup snapshot, not a second equal source of truth.

- **Cold start / normal reads**: the app reads local SQLite-backed storage.
- **Outgoing sync**: pending local saves are flushed first, then the current snapshot is exported to `data.json` / remote storage.
- **Incoming sync**: external JSON is validated, normalized, merged with local data, and persisted back into SQLite-backed storage.
- **Device-local sync diagnostics**: fields such as `lastSyncStats`, `lastSyncHistory`, and pending remote write recovery metadata stay local and are stripped from remote payloads.

Desktop and mobile do **not** freeze editing during sync. Instead, if local data changes while a sync write is in progress, the app aborts that cycle and queues a fresh one so the newer local snapshot is not overwritten.

See [ADR 0009](https://github.com/dongdongbh/Mindwtr/blob/main/docs/adr/0009-sqlite-json-sync-bridge.md) for the full contract.

---

## Sync Workflow

### Two Devices

**Initial setup:**
1. Set up desktop with sync folder
2. Export backup, save to sync folder
3. On mobile, select that folder

**Daily use:**
1. Make changes on Device A
2. Wait for sync service to replicate
3. On Device B, trigger sync (Settings → Sync)

### Multiple Devices

The same workflow applies. Avoid editing on multiple devices simultaneously to prevent conflicts.

---

## Troubleshooting Checklist

- **Confirm `data.json` exists** in your sync folder and is being updated.
- **Read the setup message.** When you set up WebDAV, self-hosted Cloud, Dropbox, or File Sync and the location holds no data yet, Mindwtr says "No Mindwtr data was found here". This is normal on your first device. On a second device, check that the address, folder, or account is the same as on the first one. The message does not stop the setup.
- **Wait for Syncthing to fully sync** before opening Mindwtr on the second device.
- **Use “Sync” manually** in Settings if you want an immediate pull/push.
- **Check for duplicate attachment folders** (`attachments (1)`, etc.) and merge them.
- **Make sure device clocks are correct** (large skew causes conflicts).
- **Verify folder permissions** (Android SAF may block write access to some folders).

---

## Backup and Export

### Export Data

**Desktop:**
- Use **Settings → Data → Export Backup**
- Sync backends also keep `data.json` updated automatically when sync is enabled

**Mobile:**
1. Go to **Settings → Data**
2. Tap **Export Backup**
3. Save to your desired location

For a readable or portable task export, open the **Backup** fold under **Settings → Data** and choose:

- **Export CSV** for a spreadsheet-friendly task file that Mindwtr can safely re-import without duplicating existing task IDs.
- **Export as TaskNotes** for a ZIP containing one Markdown file per task with YAML frontmatter, ready for the Obsidian TaskNotes plugin and compatible with Mindwtr's Obsidian import.

Exports, restores, and imports create a recovery snapshot where supported. After an import, restore, or merge, use **Undo** in the result message to roll back immediately.

### Restore from Backup

Mindwtr can restore local data directly from a backup JSON file on both desktop and mobile.

Flow:
1. Open **Settings → Data**
2. Choose **Restore Backup**
3. Pick a Mindwtr backup JSON file
4. Review the backup summary and confirm

Before restore, Mindwtr validates the file and creates a recovery snapshot when the platform supports it. Restore is a full local replacement, not a merge.

- **Desktop**: a recovery snapshot is created in the app data snapshot folder before restore
- **Mobile**: a local recovery snapshot is created in app storage before restore
- **If the file is invalid**: restore is blocked and your current data stays untouched

See [Backup and Restore](/data-sync/backup-restore) for the detailed flow.

## Imports and Migrations

Use these guides when bringing task data from another app into Mindwtr. Imports add data to Mindwtr; they do not configure sync.

### Mindwtr CSV / ZIP Import

Use **Settings → Data → Import Data → Import Mindwtr CSV** to import a documented task spreadsheet or a ZIP containing CSV files. The format covers status, projects, sections, areas, contexts, tags, assignees, priority, energy, start/due/review dates, completion, checklists, repeat rules, and manual order. Re-importing a Mindwtr export skips task IDs that already exist instead of duplicating or overwriting them.

### TickTick CSV / ZIP Import

Mindwtr can import TickTick backups from **Settings → Data → Import from TickTick**.

- Supports TickTick **CSV** backups and **ZIP** backups containing the CSV export
- Creates Mindwtr areas from TickTick folders
- Creates Mindwtr projects from TickTick lists
- Preserves supported task status, dates, priorities, tags, notes, and recurrence
- Converts supported checklist/subtask data into Mindwtr checklist items

See [TickTick Import](/import/ticktick) for details and supported mappings.

### Todoist CSV / ZIP Import

Mindwtr can import Todoist exports from **Settings → Data → Import from Todoist**.

- Supports a single Todoist CSV export or a ZIP backup containing multiple project CSVs
- Creates Mindwtr projects from Todoist projects
- Preserves Todoist sections as Mindwtr sections
- Converts Todoist subtasks into checklist items
- Places every imported active task in its generated project as a **Next Action**

Recurring Todoist schedules are not recreated automatically. Mindwtr imports the task once and keeps the original recurrence text in the description.

See [Todoist Import](/import/todoist) for details and supported mappings.

### DGT GTD JSON / ZIP Import

Mindwtr can import DGT GTD exports from **Settings → Data → Import from DGT GTD**.

- Supports a DGT GTD JSON export or a ZIP archive containing the exported JSON file
- Creates Mindwtr areas from DGT folders
- Creates Mindwtr projects from DGT projects
- Preserves DGT checklists as Mindwtr checklist tasks
- Preserves DGT contexts and tags on imported tasks
- Keeps supported repeat rules and warns when a DGT repeat pattern must be imported once with the original text preserved

Standalone DGT tasks stay in Mindwtr without forcing them into new projects, so you can organize them afterward if needed.

See [DGT GTD Import](/import/dgt-gtd) for details and supported mappings.

### OmniFocus CSV / JSON / ZIP Import

Mindwtr can import OmniFocus exports from **Settings → Data → Import from OmniFocus**.

- Supports OmniFocus **CSV** exports, including UTF-8 and UTF-16 CSV files
- Supports Omni Automation / Shortcuts **JSON** exports and **ZIP** archives
- Creates Mindwtr areas from OmniFocus folders when metadata is available
- Creates Mindwtr projects from OmniFocus projects or referenced project names
- Keeps standalone OmniFocus actions outside projects so you can organize them later
- Preserves supported OmniFocus notes, tags, defer dates, due dates, completion state, and recurrence from the JSON path
- Converts simple nested tasks into checklist items when possible and flattens deeper hierarchy with the original path preserved

If recurrence or hierarchy fidelity matters, prefer the Omni Automation JSON / ZIP path over CSV. Planned dates and duration text are preserved in the imported description when Mindwtr does not have a direct field for them.

See [OmniFocus Import](/import/omnifocus) for details and supported mappings.

### Microsoft To Do CSV import

In Mindwtr Desktop, import a Tasks CSV exported from classic Outlook for Windows. Review the supported fields and the export steps. [Import from Microsoft To Do](/import/microsoft-to-do)

### Apple Reminders Import (iOS)

On iPhone and iPad, Mindwtr can import incomplete Apple Reminders. Starting with v1.4.0, open **Settings → Sync → Apple Reminders**. On earlier versions, open **Settings → Data → Import from Apple Reminders**.

- Choose the Apple Reminders list to use as the capture source
- Adds new incomplete reminders to Mindwtr **Inbox**
- Preserves reminder titles and notes as task titles and descriptions
- Skips completed, titleless, and already imported reminders
- Can optionally delete imported reminders from Apple Reminders after Mindwtr adds them to Inbox
- **Import automatically**: once a list is chosen, this switch runs the same import each time Mindwtr opens or returns to the foreground, so reminders captured on the go land in Inbox without a manual tap. iOS does not let apps read Reminders in the background, so the check happens only when the app is open. A short notice appears when something was imported.

Apple Reminders import is a one-way import path, not a sync backend.

### Backup Strategy

- Regular exports to sync folder
- Keep local config folder backed up
- The sync file serves as a backup
- Recovery snapshots are saved automatically before restore/import operations

---

## Troubleshooting

### Sync Not Working

1. **Check sync folder path**
   - Ensure the path exists and is accessible
   - Verify permissions

2. **Check sync service**
   - Is Dropbox/Google Drive running?
   - Is the file synced across devices?

3. **Temporary file errors**
   - If a sync service is mid‑write (e.g., Syncthing), the JSON can be temporarily invalid.
   - Wait a moment and sync again.

4. **Manual sync**
   - Click Sync Now (desktop) or Sync (mobile)
   - Check for any error messages

### Data Conflicts

If you see unexpected data:
1. Export a backup of current data
2. Check the sync folder for the latest file
3. Manually review and merge if needed

### Mobile Sync File Not Found

1. Ensure the file exists in your cloud folder
2. Re-select the file in Settings → Sync
3. Check file permissions

### Reset Sync

Use these steps when a damaged sync folder cannot be repaired in another way. They are for a sync folder without sync encryption. Every device keeps its own full library, so you do not import anything.

1. If sync still works, sync every device once.
2. On each device, use **Export Backup** and keep the file outside the sync folder.
3. Close Mindwtr on every device.
4. Move `data.json` and `data.json.bak` out of the sync folder to a safe place. Leave the `attachments` folder where it is, because a backup does not contain the attached files.
5. Open Mindwtr on the device with the most complete data and sync. When it has finished, do the same on the other devices, one at a time. Each device adds what only it has.

Do not use **Restore Backup** for this. It replaces the data on that device, and the next sync can delete newer tasks on your other devices.

---

## Data Format

The `data.json` file structure:

```json
{
  "tasks": [
    {
      "id": "uuid",
      "title": "Task title",
      "status": "next",
      "contexts": ["@home"],
      "tags": ["#focused"],
      "dueDate": "2025-01-15T09:00:00Z",
      "recurrence": {
        "rule": "weekly",
        "strategy": "strict",
        "byDay": ["MO", "WE"]
      },
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z",
      "deletedAt": null
    }
  ],
  "projects": [
    {
      "id": "uuid",
      "title": "Project name",
      "status": "active",
      "color": "#3B82F6",
      "areaId": "area-uuid",
      "tagIds": ["#client", "#feature"],
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "sections": [
    {
      "id": "uuid",
      "projectId": "project-uuid",
      "title": "Section title",
      "order": 1,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "areas": [
    {
      "id": "uuid",
      "name": "Research",
      "color": "#3B82F6",
      "icon": "🔬",
      "order": 0,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "people": [
    {
      "id": "uuid",
      "name": "Alex",
      "note": "Design lead",
      "referenceLink": "https://example.com/alex",
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "settings": {
    "theme": "dark",
    "language": "en"
  }
}
```

---

## Privacy

- All data is stored locally on your device
- Sync happens through your own cloud service
- Task data, project data, notes, attachments, and sync content are not sent to Mindwtr servers
- Builds configured with heartbeat analytics may send a small app-health event; it does not include task, project, note, file, AI prompt, or account content. It carries a random install id and a random profile id. The profile id is stored in your synced data, so your devices count as one profile instead of several people. See the [Privacy Policy](https://mindwtr.app/privacy).
- You control your data completely

## Security and Encryption

### Sync Encryption

File Sync, WebDAV, and Dropbox can be protected with a passphrase you choose. Everything Mindwtr writes to the sync location — the data file, its backups and recovery snapshots, and attachments — is encrypted on your device before it is written or uploaded, using AES-256-GCM with a key derived from your passphrase with Argon2id. Encrypted files carry an `.enc` marker in their name; attachments keep their names and hold encrypted bytes. Merging and what each device shows in the app are unchanged.

Turn it on in **Settings → Sync → Encryption**, which appears while one of those three backends is selected. The same place changes the passphrase or turns encryption off again. Each of those rewrites the active sync data and picks up where it left off if it is interrupted. You can also set the passphrase before ever running a sync — the key is stored on the device, and the first sync then uploads everything already encrypted.

Read these before you enable it:

- **WebDAV needs a server that enforces conditional writes.** Before enabling, Mindwtr checks that the server returns strong ETags and refuses a create or replace whose precondition fails. Servers that accept such writes anyway cannot host encrypted sync and enabling is refused there; plain sync keeps working. Known to fail this check: Fastmail, Koofr, Jianguoyun, dufs. Nextcloud enforces it.
- **Update every device first.** Versions without encryption support cannot read an encrypted sync location. Their local data is safe and merges in normally once they are updated and unlocked.
- **The passphrase cannot be recovered.** Write it down or keep it in a password manager. If it is lost, the synced copies can never be read again; the data already on your devices stays readable.
- **Earlier versions kept by the provider stay as they are.** Whatever version history Dropbox, your WebDAV server, or your file-sync tool retained from before encryption remains readable with the old key or as plain text.
- **The provider still sees the shape of the folder**: how many files it holds, roughly how large they are, and when they changed.

A device that does not have the passphrase pauses automatic sync and asks for it once; declining keeps sync paused until it is entered. A wrong passphrase asks again and never modifies the stored files, and files that cannot be read are never repaired or deleted.

**Upgrade an existing encrypted library (v1.3.9).** Update Mindwtr on every device before upgrading. In **Settings → Sync → Encryption**, choose **Upgrade sync encryption** on a device with a complete, saved local copy and enter the current passphrase. Older versions cannot read the upgraded files. Keep a separate backup of your local library and attachments before proceeding.

An interrupted format upgrade can resume, but an older interrupted encryption-enable or passphrase-change operation may require assisted recovery. Keep all local copies and remote files; do not remove them to force the upgrade.

The upgrade stops if the local and synced copies differ, an attachment cannot be verified, or canonical local storage cannot be read. Compare your trusted copies and resolve the difference before retrying; do not delete the remote library to bypass the check. Interrupted upgrades can be retried. Fresh devices without a verified local copy must wait for another device to complete the upgrade before unlocking.

**In 1.4.0, do not choose Upgrade using this local library to get past a stuck upgrade.** That option can remove attachments from the sync location that only another device's library uses. Finish the upgrade on the device that started it or on another device, or wait for 1.4.1, which finishes an interrupted upgrade once another device has completed it and keeps those attachments.

The upgrade retains encrypted historical recovery archives and a recovery inventory, which need additional storage. **Keep the passphrase used for the upgrade:** changing the active passphrase or turning encryption off does not rewrite these archives. Keep the archive files and inventory together for recovery; do not treat them as ordinary unused attachments.

Sync encryption does not cover self-hosted Mindwtr Cloud, iCloud/CloudKit, or the app's own local database on each device.

If you run your own server and do not want it to be able to read your tasks, the choice is between self-hosted Mindwtr Cloud and a WebDAV server with sync encryption. Mindwtr Cloud reads the task data to merge, capture, publish the calendar feed and serve MCP; encrypted WebDAV keeps the server blind and gives up those extras.

| | Self-hosted Mindwtr Cloud | WebDAV with sync encryption |
| --- | :---: | :---: |
| Sync between devices | Yes | Yes |
| Attachments | Yes | Yes |
| Server cannot read tasks | No | Yes |
| Capture endpoint | Yes | No |
| Calendar feed from the server | Yes | No |
| MCP from the server | Yes | No |


### Storage Protection

Where sync encryption does not apply, protection at rest comes from the device, server, or provider that holds the data:

- **On device**: data is stored in SQLite inside the app's private storage. Use operating-system encryption — FileVault (macOS), BitLocker (Windows), LUKS (Linux), or the standard device encryption on iOS and Android — to protect the local copy.
- **iCloud (CloudKit)**: synced records are encrypted in transit and on Apple's servers with Apple-managed keys. Mindwtr does not use CloudKit's encrypted-field APIs, so task fields are not end-to-end encrypted, including under Advanced Data Protection.
- **Dropbox and WebDAV without sync encryption**: transfers use TLS and providers usually encrypt their storage, but the provider holds the keys and can technically read the sync document.
- **Self-hosted Cloud**: privacy depends on how the server is run. A VPN protects access and traffic; encrypting the server's disk (for example with LUKS) is what protects the stored copy.

For a backend sync encryption does not cover, or while some devices still run an older version, point File Sync at a folder that something else encrypts — an encrypted filesystem or a gocryptfs/Cryptomator mount — or combine it with Syncthing's untrusted-device mode so relays hold only ciphertext (a beta Syncthing feature; trusted devices still keep readable copies).

---

## See Also

- [User Guide Desktop](/use/desktop)
- [User Guide Mobile](/use/mobile)
- [Getting Started](/start/getting-started)
- [Attachments](/use/attachments)
