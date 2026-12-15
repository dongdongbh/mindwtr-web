# Importing Data From Other Apps

This guide covers moving tasks into Mindwtr from another task manager. It is for full migrations, not for quick one-off captures.

## Before You Import

A migration is a good moment to leave old clutter behind. If your previous app has hundreds of stale tasks, consider moving only your current projects, active next actions, and trusted reference items.

Mindwtr can import full exports from supported apps, but a smaller, deliberate migration usually fits GTD better than copying every old task into a new system.

## Available Importers

Mindwtr has first-class importers for a small set of apps where the export format is structured enough to map safely:

- [TickTick Import](/import/ticktick) - CSV or ZIP backups from TickTick
- [Todoist Import](/import/todoist) - CSV exports or ZIP backups
- [DGT GTD Import](/import/dgt-gtd) - JSON exports or ZIP backups
- [OmniFocus Import](/import/omnifocus) - CSV, JSON, or ZIP exports
- [Microsoft To Do import](/import/microsoft-to-do) for a Tasks CSV from classic Outlook for Windows
- [Apple Reminders Import](/data-sync/#apple-reminders-import-ios) - iOS-only import for incomplete reminders from a selected Reminders list, manually or automatically each time the app opens
- [Mindwtr CSV Import](/import/mindwtr-csv) - a documented CSV layout for every app that has no importer of its own

Open **Settings → Data** and choose the import action for your file. File importers show a preview before adding anything.

Native importers are the best path when your old app is listed. They preserve more structure than plain text, and they handle app-specific details such as folders, lists, tags, dates, checklists, and recurrence when the source export exposes them.

## Import Fidelity at a Glance

The earlier importers were reviewed on August 9, 2026 against the importer code at Mindwtr commit [e787c2e](https://github.com/dongdongbh/Mindwtr/commit/e787c2e8cbe1ac93330a55d89fe5edc677f0eefe). The importer fixtures cover Todoist CSV and ZIP, TickTick 7.1 CSV and ZIP, DGT schema version 3 JSON and ZIP, OmniFocus CSV, UTF-16 CSV, JSON, and ZIP, and Mindwtr CSV as a single file and inside a ZIP. Export formats can change, so use the preview and the app-specific guide before confirming.

| Source | Best input | Mindwtr preserves | Check after import |
| --- | --- | --- | --- |
| [TickTick](/import/ticktick) | CSV or ZIP backup | Folders as areas, lists as projects, tags, priorities, dates, checklists, completion state, and supported recurrence | Attachments, presentation details, warnings, and parent-child mapping |
| [Todoist](/import/todoist) | CSV or ZIP backup | Projects, sections, active tasks, descriptions and comments, priorities, due dates, labels, and subtasks as checklist items | Recurrence, which imports once with its original text; skipped or malformed rows |
| [DGT GTD](/import/dgt-gtd) | JSON or ZIP backup | Folders as areas, projects, contexts, tags, checklists, priorities, due dates, completion state, and supported recurrence | Unsupported recurrence and skipped archive entries |
| [OmniFocus](/import/omnifocus) | Omni Automation JSON or ZIP for best fidelity; CSV is supported | Folders as areas, projects, tags, contexts, notes, dates, completion state, simple nesting, and supported recurrence | Deep nesting, planned dates and duration text, repeat rules kept verbatim as a note, and CSV-specific loss |
| [Microsoft To Do](/import/microsoft-to-do) | Classic Outlook for Windows Tasks CSV | Tasks in a project named after the file, notes, categories as tags, priorities, status, and dates | Skipped dates and any tasks from lists outside the exported folder |
| [Apple Reminders](/data-sync/#apple-reminders-import-ios) | A selected list on iOS | Titles and notes from incomplete reminders | Dates and other fields, skipped items, and the optional source-deletion choice |
| [Mindwtr CSV](/import/mindwtr-csv) | A CSV file, or a ZIP of CSV files, using the documented column names | Areas, projects, sections, statuses, contexts, tags, assignees, priority, energy, start, due, review and completion dates, checklists, location, manual order, and supported recurrence | Repeat rules Mindwtr cannot express, which are reported with their row; unparsed dates; duplicate IDs; and rows skipped for having no title |

## Verify or Roll Back

1. Keep the original export and make a fresh [Mindwtr backup](/data-sync/backup-restore) before importing.
2. Check the preview counts and warnings. Cancel if the project or task totals look wrong.
3. After import, compare one project and a few representative tasks with the source. Check titles, project or status, dates, tags or contexts, notes, checklists, and recurrence.
4. If the mapping is wrong, tap **Undo import** on the result message, or restore the recovery snapshot later from **Settings → Sync → Recovery Snapshots** (on iPhone and iPad with v1.4.0 or later, **Settings → Data → Backup → Recovery Snapshots**), adjust the source export, and try again. Importing the same export twice can duplicate tasks in some importers.

## Alternative Migration Methods

If your app is not listed, use one of the fallback paths below. These are intentionally simpler than native importers and are useful for the long tail of apps that export plain text, CSV, or JSON.

### Copy & Paste

The fastest fallback is to copy a list of tasks and paste it into Quick Add / Quick Capture.

Mindwtr uses blank lines to choose between one task and a batch:

- If the pasted text contains any blank line, Mindwtr keeps the whole paste as one task and joins its nonblank lines into one title.
- If the pasted text has no blank lines, each nonblank line becomes a separate task.

From v1.4.1, the **Create N tasks?** question also offers **Create as one task**. It keeps the paste as one task: the first line becomes the title, and quick-add syntax on that line still works. The other lines become the description, with their line breaks. If the text contains `/note:`, the text before it is the title, and everything after it, on every line, becomes the description. Text you already typed counts too, so you can type `Meeting notes /note:` and then paste the notes.

Desktop:

1. Open Quick Add.
2. Paste multiple lines into the task field.
3. If Mindwtr detects a batch, confirm **Create tasks**.

Mobile:

1. Open Quick Capture.
2. Paste multiple lines into the task field.
3. Tap Save and confirm the bulk create prompt if Mindwtr detects a batch.

For a batch, each line is parsed with Mindwtr quick-add syntax, so you can include metadata inline:

```text
Email Bob about Q3 report +Work @computer #followup /due:friday
Book dentist appointment @phone
Outline conference talk +Speaking #ideas /note:Draft the rough structure first
```

This does not reconstruct deep hierarchy or recurrence, but it is often the cleanest way to bring over the tasks that still matter.

### Plain Text

If your old app can export a `.txt` file, use Mindwtr's text import from the capture UI.

Desktop:

1. Open Quick Add.
2. Click **Import .txt**.
3. Choose a plain text file.
4. Confirm the bulk create prompt.

Mobile:

1. Open Quick Capture.
2. Tap **More**.
3. Tap **Import .txt**.
4. Choose a plain text file.
5. Confirm the bulk create prompt.

Use one task per line. Add quick-add tokens on the same line when you want Mindwtr to set metadata during import:

```text
Pay water bill +Home /due:2026-07-01
Renew passport +Personal @errands #admin
Send slides to Ana +Work /note:Use the final deck from the shared folder
```

Mindwtr uses explicit quick-add commands such as `/note:` instead of a hidden tab-note format. This makes the text file readable before import and uses the same parser as normal capture.

### CSV to Quick-Add Text Script

For apps that export CSV but do not have a native Mindwtr importer, convert the CSV into a plain text quick-add file, then import that `.txt` file.

Mindwtr includes a small dependency-free helper script:

```bash
node scripts/migration/csv-to-quickadd-text.mjs export.csv \
  --output mindwtr-import.txt \
  --title "Title" \
  --project "Project" \
  --tags "Tags" \
  --contexts "Contexts" \
  --due "Due" \
  --note "Note"
```

The script writes one quick-add line per CSV row. It can map:

- a title column into the task title
- a project/list column into `+Project`
- comma- or semicolon-separated tags into `#tag`
- comma- or semicolon-separated contexts into `@context`
- a due-date column into `/due:...`
- a note column into `/note:...`

If your CSV uses different column names, pass those names with the options above. For example:

```bash
node scripts/migration/csv-to-quickadd-text.mjs tasks.csv \
  --output mindwtr-import.txt \
  --title "Task" \
  --project "List" \
  --tags "Categories" \
  --due "Due Date" \
  --note "Notes"
```

This script is a starting point, not a supported app-specific importer. It will not preserve nested tasks, attachments, recurrence, or app-specific fields unless you adapt it. The native [Mindwtr CSV Import](/import/mindwtr-csv) now covers most of what this script was written for, and it keeps sections, statuses, checklists, and areas that quick-add text cannot express, so reach for the script only when you need its exact quick-add output.

### CLI, Local API, and MCP

Technical users can write their own importer against Mindwtr's automation surfaces:

- [Local API](/power-users/local-api)
- [MCP Server](/power-users/mcp)
- `bun run mindwtr:cli -- --help` from the repository checkout

Use this path when your old app exports structured JSON or CSV and you want more control than plain text gives. These tools go through Mindwtr's normal data model, but custom migration scripts are self-serve.

### AI-Assisted Migration (MCP)

If you already use an AI agent (Claude Desktop, Claude Code, Codex, Gemini CLI), the [MCP Server](/power-users/mcp) turns it into the most flexible importer of all. Connect the agent to Mindwtr, hand it your old app's data in whatever form it exists (a CSV, a JSON export, or even the app's raw SQLite database file), and describe the migration you want:

```text
Here is my old app's SQLite database. Read its projects and tasks and
recreate them in Mindwtr: lists as projects, keep due dates and notes,
skip completed tasks.
```

The agent works out the source format on its own, maps fields onto Mindwtr's data model, and creates areas, projects, and tasks through the same tools normal captures use. No converter script and no column renaming: this path covers apps that have no importer and no clean export at all.

Three practical notes:

- Make a [backup](/data-sync/backup-restore) first. MCP writes go through Mindwtr's normal data model, but there is no import preview or one-tap undo on this path; recovery is by restoring a snapshot.
- Migrate one small project first and inspect the result before handing over the full database.
- The export's contents pass through the AI model you use, so check that your provider's data handling is acceptable to you before feeding it private tasks.

## If Your App Is Not Listed

Use this order:

1. Check whether your app can export to a format Mindwtr already imports.
2. Export a CSV, rename its columns to the [Mindwtr CSV](/import/mindwtr-csv) names, and import it natively. This is the highest-fidelity fallback.
3. Try copy/paste or plain text for the active tasks you still need.
4. Use the CSV helper script if you want quick-add text you can edit by hand before importing.
5. Use the Local API, CLI, or MCP if you need a custom structured migration.

If you want a native importer for a specific app, open a GitHub Discussion or issue with:

- the app name
- the export format it provides
- a small redacted sample export
- which fields matter most to preserve

Native importers are prioritized by demand and by how clearly the source format maps to Mindwtr's GTD model.
