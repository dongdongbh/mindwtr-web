# Desktop keyboard shortcuts

Mindwtr desktop supports keyboard-first use with Standard (Gmail/Todoist-style), Vim, and Emacs presets. Press `?` in the app to open the current shortcut help for the preset you are using.

## Quick start

- In the development version, use `Alt+←` to go back and `Alt+→` to go forward within the active Mindwtr window. Mouse Back and Forward buttons follow the same history.
- Use **Copy Title** in a task’s **Other Options** menu, or press `Ctrl+C` / `Cmd+C` with a task highlighted. When multiple tasks are selected, the shortcut copies their titles one per line. A toast confirms the copy; copying selected text or text in an editor still works normally.
- Choose your preset in **Settings -> Advanced -> Keyboard and window -> Keyboard Shortcuts**.
- Press `?` in the app to open the current shortcut sheet for the preset you are using. The sheet ends with a quick-add syntax table listing every token (`/start:`, `/note:`, `@context`, `+Project`, …).
- Use `/` to search.
- Use `gi` for Inbox, `gn` for Next Actions, and `gf` for Focus (Standard and Vim modes).
- Use `a` to add a task when Mindwtr is focused. It is contextual: inside a project the add dialog opens with that project preset, and views with an inline add field focus it instead.
- Use `j` and `k` to move selection, and `Enter` to open the selected task.
- In Projects, use → from the main sidebar to enter the project list, ↑/↓ to choose a project, and → again to enter its tasks. In Vim mode, use `l`, `j`/`k`, and `l`. Use ← or `h` to return from tasks to the project list, then again to the main sidebar. Tab also reaches project rows, including in narrow windows.
- In Standard mode, use `e` to mark done, `x` to select tasks for batch actions, `F2` to rename it, `Shift+Enter` to edit, `#` to delete, and `z` to undo.
- In every mode, use `S` (Shift+S) to add the selected task to today's focus or remove it.
- In Vim mode, use `e` to edit, `x` to toggle done, and `dd` to delete.
- `yy` copies the selected task’s title; `yi` copies its title and description as plain text. With no description, `yi` copies only the title. These shortcuts are available in Vim mode, outside text fields and dialogs.
- Use `Ctrl+Z` / `Cmd+Z` to undo the last task completion or deletion in any preset.
- Use `Ctrl+Shift+Z` / `Cmd+Shift+Z` to redo what you just undid, in any preset. In Vim mode, `u` also undoes and `Ctrl+R` redoes. If the task changed after the undo, redo leaves it alone and tells you.
- Use `Shift+↑` / `Shift+↓` to extend the selection and `Ctrl+A` / `Cmd+A` to select every task in the list, in any preset. `Esc` clears the selection. In Vim mode, `V` starts a line selection that `j`, `k`, `gg`, and `G` extend. With tasks selected, marking done, deleting, and the `s` keys act on all of them, with undo, and `.` moves to the selection toolbar. `Shift+J` / `Shift+K` (or `Alt+↑` / `Alt+↓`) move the selected tasks together.
- Use `Shift+K` / `Shift+J` (Standard and Vim) or `Alt+↑` / `Alt+↓` (any preset; `Option` on a Mac, where `Ctrl+Cmd+↑` / `Ctrl+Cmd+↓` also work) to move the selected task up or down. This works in a project sorted by Default, in Today's Focus, in a Board column, and in the project list. At the end of a project section, the task moves into the next section. Hold the key to keep moving, and press `Ctrl+Z` / `Cmd+Z` to put the task back. In a sorted list nothing moves, and a message says so.
- Press `o` to add a task below the selected task and `O` to add one above it (Standard and Vim). In Emacs mode, press `Ctrl+O`. In a project sorted by Default, a title field opens in place, in the same section, and accepts the quick-add syntax. `Enter` saves and opens the next field below, and `Esc` closes the field. Elsewhere, the keys open quick add with the task's project and section filled in.
- Use `s` followed by a letter to set the selected task's status in any preset: `si` Inbox, `sn` Next, `sw` Waiting, `ss` Someday, `sd` Done, `sa` Archived. A toast confirms the change with an undo button.
- Use `Insert` to jump to the add-task input (it opens quick add in views without one).
- Use `Ctrl+Shift+L` / `Cmd+Shift+L` to lock Mindwtr when the app lock is on (Windows and macOS, from v1.3.8). It works inside text fields too.
- Press `1`-`9` (outside any text field) to switch to an Area by sidebar order, and `0` to clear the Area filter; the `Shift+A` chord followed by the number still works too. Plain `a` adds a task in the current context.
- Use `Ctrl+F` / `Cmd+F` in any preset to put the cursor in the current view's filter box. In Focus it opens the filter panel first. `Esc` goes back to the list.
- Use `gP` (Standard and Vim) or `Alt+Shift+P` (Emacs) to open the selected task's project. The task is selected and highlighted there.
- Use `g1`-`g9` (Standard and Vim) or `Alt+1`-`Alt+9` (Emacs) to open your saved searches in sidebar order. The digits alone still switch areas.
- Use `Ctrl+Shift+N` / `Cmd+Shift+N` in any preset to start a new project.
- Fold the section or group that holds the selected task. In Vim mode, `za` folds or unfolds it, `zo` and `zc` open and close it, and `zR` and `zM` open and close all of them. In Standard and Emacs modes, `[` and `]` close and open it, and `{` and `}` close and open all of them. Folding works on project sections and on the groups in Focus, Someday, and Next Actions.
- The task menu (`.`) also has Tags… (`g`), Time Estimate… (`i`), Recurrence… (`y`), Reminders… (`b`), Description… (`h`), Create project from task (`j`), and Completion time… (`l`). The editor items open the task editor at that field. Completion time… sets when an open task was done, or changes a done task's completion time.
- Use `Ctrl+Alt+S` to run manual sync on desktop.
- In the right-click / Shift+F10 context menu: ↑/↓ move between items, → opens a submenu panel and ← comes back, Enter activates, and inside a submenu panel Enter saves the value and closes the menu; Esc closes and returns focus to the task.

Shortcuts are ignored while typing in editable fields when the shortcut would conflict with text entry.

The desktop guide remains the canonical reference for the current shortcut tables, quick-add customization, keyboard behavior notes, and edge cases.

## Global quick add

Change or disable the global Quick Add shortcut in **Settings -> General -> Input**. Global shortcuts depend on desktop platform permissions and packaging.

The global Quick Add shortcut is different from the app-focused `a` shortcut. The global shortcut can fire from other apps; `a` only works while Mindwtr itself has focus and you are not typing in a text field.

## See also

- [Desktop guide](/use/desktop)
- [Getting started](/start/getting-started)
