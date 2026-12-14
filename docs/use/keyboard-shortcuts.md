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
- In Standard mode, use `e` to mark done, `x` to select tasks for batch actions, `S` to add or remove the selected task from today's focus, `F2` to rename it, `Shift+Enter` to edit, `#` to delete, and `z` to undo.
- In Vim mode, use `e` to edit, `x` to toggle done, and `dd` to delete.
- `yy` copies the selected task’s title; `yi` copies its title and description as plain text. With no description, `yi` copies only the title. These shortcuts are available in Vim mode, outside text fields and dialogs.
- Use `Ctrl+Z` / `Cmd+Z` to undo the last task completion or deletion in any preset.
- Use `Ctrl+Shift+Z` / `Cmd+Shift+Z` to redo what you just undid, in any preset. In Vim mode, `u` also undoes and `Ctrl+R` redoes. If the task changed after the undo, redo leaves it alone and tells you.
- Use `Shift+↑` / `Shift+↓` to extend the selection and `Ctrl+A` / `Cmd+A` to select every task in the list, in any preset. `Esc` clears the selection. In Vim mode, `V` starts a line selection that `j`, `k`, `gg`, and `G` extend. With tasks selected, marking done, deleting, and the `s` keys act on all of them, with undo, and `.` moves to the selection toolbar.
- Use `s` followed by a letter to set the selected task's status in any preset: `si` Inbox, `sn` Next, `sw` Waiting, `ss` Someday, `sd` Done, `sa` Archived. A toast confirms the change with an undo button.
- Use `Insert` to jump to the add-task input (it opens quick add in views without one).
- Use `Ctrl+Shift+L` / `Cmd+Shift+L` to lock Mindwtr when the app lock is on (Windows and macOS, from v1.3.8). It works inside text fields too.
- Press `1`-`9` (outside any text field) to switch to an Area by sidebar order, and `0` to clear the Area filter; the `Shift+A` chord followed by the number still works too. Plain `a` adds a task in the current context.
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
