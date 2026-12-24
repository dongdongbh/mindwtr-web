# Attachments (Files, Links, Audio)

Mindwtr lets you attach files and links to **tasks** and **projects**. Attachments are optional and sync across devices when sync is enabled.

## Automatic page titles

Starting with Mindwtr 1.4.0, save a single web address in Quick Add to keep the original link and look up its page title in the background. On mobile, a title supplied by the sharing app takes precedence. When you add a bare URL to a task’s attachments, only the link label changes. You can rename either yourself.

Lookups contact the linked website directly. Turn off **Look up page titles** under Settings › GTD on desktop or Settings › General on mobile on devices where you prefer to keep links private. Offline capture still works. In the browser, the website must allow cross-origin requests for its title to appear.

---

## What you can attach

- **Files** (PDFs, images, docs, etc.)
- **Links** (URLs, web pages, reference links)
- **Audio notes** (when "Save audio attachments" is enabled)
- **Obsidian notes** on desktop, when the Obsidian integration is enabled

### Browser / PWA

Online browser uploads work with **self-hosted Mindwtr Cloud** when sync encryption is off. You can select or drop files into a task, paste an image into Quick Add, or paste an image into a task description. Other backends remain unsupported; Mindwtr does not switch your backend or disable encryption.

Files are held in the draft until **Save**, with a **50 MiB per-file limit**; your server or proxy may impose a smaller limit. If an upload fails, keep the draft open and retry or remove that file. Text-only capture still works offline. Closing the tab loses unsaved file selections. A failed task sync does not make draft cleanup delete files already referenced by the saved task.

After saving, sync and open the attachment on another updated device. Cross-origin deployments must allow authenticated uploads through CORS, including PUT and its request headers. Interrupted saves can leave unused server files; do not run server orphan cleanup until all devices have synced, because it cannot see references saved only on an offline device.

From v1.3.9, opening a cloud attachment in the browser previews PDF, raster images, audio, video and plain text. HTML, SVG, XHTML, XML and unknown types download instead. Task, project and Inbox links refuse executable browser protocols.

---

## Add attachments

### Desktop

- Open a task or project.
- In **Attachments**, click **Add file** or **Add link**.
- Or drag files from your file manager onto an open task editor to attach them.
- For links, paste a URL or local file path.
- In task attachments, **Attach Obsidian Note** appears only after you enable the Obsidian integration.
- Paste an image, such as a screenshot, into a task description. Mindwtr saves it as an attachment and shows it in the description.
- Paste part of an email or web page into a task description. From v1.4.1, Mindwtr keeps its links, bold and italic text, lists, headings and quotes as Markdown. Pictures inside the copied text are saved as attachments and shown in place. Pictures that load from the web are not downloaded: they stay as links, and tracking pixels are left out. Project notes and section notes keep the pictures too, as attachments of the project. In Inbox processing, pictures pasted into the notes become attachments of the item. Press **Ctrl+Shift+V** (**Cmd+Shift+V** on macOS) to paste plain text only.

From v1.3.9, desktop opens supported local documents and folders normally. Executable files, scripts, shortcuts, application bundles and unknown file types open their containing folder instead of launching. Network and device paths are refused; copy the file locally and attach it if needed. These checks use the actual file, not the attachment’s displayed title.

### Mobile

- Open a task.
- Use **Add attachment** to pick a file or add a link.
- Paste a picture, or part of an email or web page, into a task description. A pasted picture is saved as an attachment and shown in the description. Pasted text keeps its links, bold and italic text, lists, headings, and quotes as Markdown. Pictures from the web become links and are not downloaded. A picture embedded in copied text is left out.
- Audio notes are added automatically if you record voice capture and **Save audio attachments** is enabled.

**Add link** on desktop and mobile accepts multiple links pasted at once, one per line. Paste URLs on mobile; desktop also accepts local file paths. Blank lines are ignored, and links keep their pasted order. If any line is invalid, no links are added; an error shows that line and the pasted text stays so you can fix it. In a task draft, use **Save** or **Cancel** as usual. A single desktop file path may still contain spaces.

### Copies vs. links

- **Add file** stores a copy of the file inside Mindwtr's own storage. The attachment keeps working even if the original file is later moved, renamed, or deleted. Removing the attachment deletes Mindwtr's copy, not your original file.
- **Add link** stores a pointer. Paste a URL, or on desktop a local file path (or use **Link to file…** to browse for one), when you want to reference a file without copying it. A path link breaks if the file moves, which is expected of a link.
- Each attachment row shows which one it is: a paperclip means Mindwtr holds a copy of the file, a link icon means it is a pointer (the tooltip shows the full target).
- File attachments added on desktop before v1.1.0 reference the original path instead of holding a copy (they show the link icon); re-attach a file to convert it into a copy.
- **Attachment files are not inside a JSON backup.** The backup stores each attachment's metadata and path only; on desktop the copies themselves live in an `attachments` folder beside `mindwtr.db`, and you have to copy that folder separately. See [Backup and Restore](/data-sync/backup-restore).

---

## Audio attachments

When you enable **Save audio attachments** (Settings → General), Mindwtr keeps the original voice note alongside the transcript. This is useful if you want to replay or share the recording later.

### Linux audio playback dependencies

Audio playback on Linux uses **GStreamer**. If you see errors like `autoaudiosink not found`, install the GStreamer plugins:

**Arch / Manjaro**
```bash
sudo pacman -S gstreamer gst-plugins-base gst-plugins-good gst-plugins-bad gst-plugins-ugly gst-libav
```

**Debian / Ubuntu / Mint**
```bash
sudo apt install gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly gstreamer1.0-libav
```

**Fedora** (RPM Fusion required for some codecs)
```bash
sudo dnf install gstreamer1-plugins-base gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugins-ugly gstreamer1-libav
```

## Sync behavior

- Attachment metadata syncs with tasks/projects.
- Actual files sync after metadata.
- An attachment is not a one-time snapshot: editing the file after attaching it propagates the new content. Each sync cycle checks the files it touches for a changed modification time and size, confirms a real change with a content hash, re-uploads that file, and other devices re-download it.
- Detection of edits to **linked** (external-path) files is desktop-first. Phones re-download updated files on every backend, but only detect their own edits to files in the app's own storage, on File Sync, WebDAV, and iCloud.
- If two devices edit the same file before syncing, the file resolves whole-file last-writer-wins — the later edit replaces the earlier one, with no merging inside the file.
- If a file is missing locally, the attachment stays visible and can be re-downloaded when available.
- Cleanup checks references known to the current device. If another device has not synced yet, shared remote attachment files are not globally reference-counted.

> Tip: Large files can slow sync. Prefer smaller attachments or links when possible.

---

## Cleanup

Mindwtr cleans up **orphaned attachments** (files no longer referenced by any task/project). Cleanup removes local copies and sync metadata. Backends with versioned deletion, such as WebDAV, can also remove the remote object.

- Desktop: You can also run cleanup manually in **Settings → Data → Attachment cleanup**.
- Mobile: Cleanup runs automatically during sync.

File Sync keeps immutable attachment generations in the shared folder after cleanup because a lagging device may still reference them. This protects attachment data, but the folder can grow over time. To reclaim space, make a filesystem copy of the entire shared File Sync folder, including `data.json` and `attachments/`, and store that copy outside the sync service. Let every device finish syncing before you remove generation files that you have verified are obsolete. Do not delete other Mindwtr sync files or a generation you cannot identify.

---

## Related

- [Data and Sync](/data-sync/)
- [User Guide Desktop](/use/desktop)
- [User Guide Mobile](/use/mobile)

## UpNote links

You can add an UpNote note link through **Add link**, or use an explicit Markdown link in a task description or project note:

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr opens the link only when you click or tap it. UpNote must be installed on that device. If opening fails, Mindwtr offers **Copy link** so you can keep using the original address. Mindwtr stores the link; UpNote manages the note and its synchronization.
