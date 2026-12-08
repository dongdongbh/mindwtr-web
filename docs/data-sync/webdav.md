# WebDAV sync

WebDAV sync is for people who want a standard, self-controlled storage endpoint without running the Mindwtr Cloud server.

## When to use it

Use WebDAV if:

- You already have a WebDAV server
- You want cross-platform sync
- You prefer infrastructure you control
- You are comfortable managing server URLs and credentials

## Setup checklist

1. Export a backup.
2. Create a dedicated folder for Mindwtr on your WebDAV server.
3. Enter the server URL and credentials in Mindwtr.
4. Run manual sync on the first device.
5. Connect one additional device and confirm a test task syncs both ways.

::: tip Dedicated folder
Use a folder reserved for Mindwtr sync data. Do not mix app sync files with unrelated documents.
:::

::: warning Nextcloud and ownCloud addresses
Enter the WebDAV address, not the browser page address. In Nextcloud, open Files → File settings and copy the WebDAV URL (it looks like `https://server/remote.php/dav/files/USERNAME/`). Addresses containing `/apps/files` point to the web interface and cannot sync.
:::

## Troubleshooting

On desktop, remove saved WebDAV settings by clearing the URL in **Settings → Sync** and clicking **Save WebDAV**. This also clears the saved password. An active WebDAV backend switches off; another active backend is preserved. Switching backends alone retains the previous settings for reuse.

- Confirm the URL points to a writable folder.
- Check server certificate validity.
- Confirm upload and overwrite permissions.
- Watch for provider-side rate limits or file locking.
- If your server filters clients by `User-Agent`, allow `Mindwtr`.
- Export a backup before deleting server-side files.

