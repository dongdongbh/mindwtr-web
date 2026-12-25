# User Guide: Desktop

The Mindwtr desktop app is built with [Tauri v2](https://tauri.app/), providing a lightweight, fast experience across Windows, macOS, and Linux.

## Overview

The desktop app features a sidebar navigation with all GTD views and a main content area.

On wide windows, Projects and Contexts have a separate navigation pane beside the main sidebar, so their lists can use the full available height. Collapse the pane when you want more room for tasks, and reopen it to switch projects or contexts. Narrow windows use compact navigation.

---

## Interaction Patterns

- On macOS, open **Mindwtr → Settings…** or press **⌘,** while Mindwtr is active.
- Use **Copy… → Copy Title** in a task’s **Other Options** menu, or press `Ctrl+C` / `Cmd+C` with a task highlighted. When multiple tasks are selected, the shortcut copies their titles one per line. A toast confirms the copy; copying selected text or text in an editor still works normally.
- Choose **Copy… → Copy description** to copy just the task description, including its Markdown and line breaks.
- Choose **Copy… → Copy task details** in the same submenu to copy the title, project, start and due dates, description, and checklist as plain text. Empty fields are omitted and checklist completion marks are included.
- **Single click** toggles task details.
- `Ctrl+click` (Windows/Linux) or `Cmd+click` (macOS) on a task title or empty row space selects or deselects it without pressing **Select** first. After selecting a task, `Shift+click` selects the range to another task. Plain clicks still toggle details.
- **Double click** on a task opens full edit mode. To rename just the title in place, pick **Rename task** from the task's `⋯` menu (Enter saves, Esc cancels).
- **Click outside** an open task editor to close it while nothing was changed; once a field was edited, closing requires Save, Cancel, or Esc.
- **Right click** opens context menus (projects, tasks).
- **Keyboard first**: global shortcuts and Vim/Emacs modes are optimized for desktop workflows.

If you keep pushing a task's due date later, its row shows a small hourglass badge with the number of postponements (after the third push) next to the due date. The badge is a nudge that the task may need re-clarifying, delegating, or dropping instead of another deferral.

Most task lists share the same control row for selecting tasks, filtering, sorting, grouping, and showing details. List density (Comfortable, Compact, or Condensed) is set in **Settings → General → Density**, or cycled with `Ctrl+Shift+C` / `Cmd+Shift+C`. Use **Group** to organize Inbox, Next, Waiting, Someday/Maybe, Reference, Done, Archived, and other list views by metadata such as context, area, project, or tag. Done and Archived add a **Completion date** grouping — Today, Yesterday, Previous 7 days, then one heading per calendar month for anything older (January 2026, December 2025, …), and Not completed — using your local calendar days, so each reads as a log of what you finished when. Empty groups are hidden, the ungrouped catch-all (No project, No context, General, and so on) comes last, and every group heading collapses — each list remembers which of its groups are folded per grouping mode on that device.

**Focus**, **Inbox**, **Next Actions**, **Waiting For**, and **Someday/Maybe** each remember their own **Group** choice, so grouping Focus by project leaves the Inbox as it was. On the first launch after updating, whatever grouping those lists shared carries over to all five, and from then on they are independent.

Drag a task onto **Inbox**, **Someday/Maybe**, **Waiting For**, **Reference**, or **History** in the sidebar to change its status; dropping it on **History** marks it done, and the toast offers **Undo**. Drag the task over the header of a folded sidebar group, such as **More**, to open that group while you drag. **Trash** is not a drop target. Drop the task on **Calendar**, or pause over Calendar while dragging, to open today with the task still in hand. Schedule view switches to Week so you can drop it on a day and time.

Hovering briefly over Start Date, Due Date, Review Date, Move to, Contexts, Priority, or Copy in a task menu opens its panel. Click and keyboard navigation still work, and single-letter hotkeys activate items in the menu and Copy submenu (underlined when opened or navigated with the keyboard). Opening a date shows its calendar inline inside the panel; changing a date and time still requires **Save**. Hovering does not apply changes or replace an edited draft.

## Reference

Reference is for notes and material you want to keep. Its rows and editor emphasize the title, description, project or area, people, tags, attachments, and links. Task scheduling and completion controls stay out of the way. Use **Status** in the editor to switch between Reference and task statuses. You can add checklist items even when the reference has no checklist yet. References have no Focus star. A reference's list has checkboxes: tick an entry to record it, for example a movie you have watched. Ticking every entry leaves the item in Reference; it is never marked done and never enters Focus. The ticks stay if you convert the reference to an action.

Search within Reference matches every space-separated term anywhere in the title or description, ignoring case. For example, `ke 1 2` matches `key1 key2 key3`. Terms are literal text; this field does not interpret quick-add or advanced search syntax.

Turn on **Include archived projects** in the Reference filters to find material from completed or archived projects. It starts off and applies only to this view on this device; deleted material stays excluded.

## Focus Mode

Choose **Select** in Focus to organize several tasks without leaving the view. Bulk controls appear only during selection. **Select all** includes the tasks in expanded sections and groups that match your filters, including rows outside the viewport. Collapsed sections and project-review cards are excluded. Reordering is unavailable during selection.

Use Focus Mode to hide the sidebar and keep the list centered (800px max width).

- Toggle with **Ctrl+\\** (Windows/Linux) or **Cmd+\\** (macOS)
- Great for deep work or reviews

### System Tray

Mindwtr runs in the background to handle auto-sync.

- On macOS, the menu bar icon is monochrome and follows the system appearance automatically.
- **Closing the window** minimizes the app to the system tray instead of quitting.
- **Click the tray icon** to show/hide the window.
- **Hover the tray icon** to see the Today's Focus count and as many task titles as fit on supported systems.
- **Right-click the tray icon** to Quit the application completely.
- **Launching at login** starts the window hidden in the tray automatically, as long as the tray icon is enabled; opening the app yourself always shows the window. Microsoft Store builds also show the window when launched at login because their startup task cannot pass the tray-start signal.

### macOS Widget

On macOS 14 and later, the desktop app brings a widget of its own.

- **Add it from the widget gallery** — click the date in the menu bar, then **Edit Widgets** — and pick **Mindwtr** in small, medium, or large. It shows today's focus tasks and updates as that list changes.
- **Click the task list** to open the desktop app. The widget also has a **Quick capture** button that opens only the existing floating Quick Add panel, not the main window. If Mindwtr is not already running, macOS may start it in the background to show the panel. The Mac widget also takes precedence over the iPhone widget the gallery used to offer through Continuity, which opened the app on the phone instead.
- The widget ships in the signed Developer ID build (the DMG) and the Mac App Store build.

## Views

### 📥 Inbox

Your capture zone. All new tasks land here before processing.

- Use **Search** below the Inbox header to filter tasks by title. It works with date and context filters. **Process Inbox** still covers the full queue.
- **Add tasks** using the input field at the bottom
- **Quick-add syntax** is supported (see [Getting Started](/start/getting-started))
- Use the star beside the Quick Add input when a new task should go straight into **Today's Focus**. The same star also sits in the task editor's header. Starring counts as clarifying: a starred capture is created as a **Next Action** rather than an Inbox item, and moving a starred task back to Inbox removes its star.
- **Process Inbox** using the clarify workflow
- **Mind Sweep** prompts you through common life/work areas when you want a guided capture session instead of a blank input.

### 🎯 Focus

In Focus task rows, an arrow marks Start and a calendar marks Due. Dates show **Today**, **Tomorrow**, or the full weekday for dates two to six local calendar days ahead, meaning that weekday’s next occurrence. Past dates and dates at least seven days away stay exact. Explicit times remain visible. This display applies automatically in Focus. Hover over a date to see its exact date and any specified time.

Your unified dashboard for daily engagement. Focus is not a full inventory of every task with status `next`; it narrows the list to work that is available now.

Focus sections appear in this order: **Today's Focus → Today → Next Actions → Review Due → Upcoming**.

- **Today's Focus**: Starred priority tasks whose start day has arrived. The configured limit applies to stars added for today; queued future-start stars use no current slots. Focused Next tasks also show a small filled star beside their title in task lists and on the Board.
- **Today**: Past due items; tasks due today or starting today, including those that start later today, sorted by time, with those rows showing their start time until it arrives.
- **Next Actions**: Other available next actions, including actions with due dates, filtered by context.
- **Review Due**: Open commitments whose review date has arrived; this reminder queue is separate from Weekly Review.
- **Upcoming**: Next actions that start — or recur — on another day within the next 7 days, each showing the date it will appear. Star a future-start Next action here to queue it for Today's Focus on its start day. Recurring tasks without a start date remain previews only.

Focus keeps future-start tasks and later tasks in sequential projects out of its actionable lists; deferred tasks landing within the next week still show in the **Upcoming** preview. Use **Contexts**, **Projects**, or **Search** when you need to inspect broader task inventory.

Starting with v1.3.4, **Settings → GTD → Include tasks starting today in Today** controls whether a start date alone puts a task in Today. It is on by default and syncs across devices. Turn it off to let available next actions stay in Next Actions unless another rule puts them in Today or Review Due. Start dates and times still control availability; due dates, Upcoming previews, and manually starred Today's Focus tasks keep their usual behavior.

**Default Next Actions order:** Focus puts due-soon actions first, undated actions next, and far-future due actions last. Within the same bucket it uses priority when enabled, then start time, creation date, title, and id. See [GTD Workflow in Mindwtr](/use/gtd-workflow#how-focus-sorts-available-actions) for the full logic.

**Features:**
- **Context Filters**: Filter Next Actions by context (e.g., @home, @work) or tag. The filter picker groups contexts and tags so long metadata lists stay scannable.
- **Group next actions by**: Group only Next Actions by context; tasks without a context appear under **No context**.
- **Saved Filters**: Save reusable Focus criteria such as projects, contexts, tags, priority, energy level, and time estimates. Click a saved filter to apply it; click it again or click **All** to clear it. To delete one, open its **…** menu, choose **Delete**, and confirm. Open **Filters** to inspect or edit the active filter criteria.
- **Zen Mode**: Toggle to hide everything except Today's Focus tasks.
- **Pomodoro (Optional)**: Enable in **Settings → GTD → Features → Pomodoro timer** to show a focus/break timer panel (15/3, 25/5, 50/10, plus one optional custom preset). Leave it as **Timer only**, or turn on **Link timer to task** to show the Timer task picker and **Mark task done** action.

**Task dates.** In **Filters → Task dates**, choose **Overdue**, **Today**, **Next 7 days**, **Overdue + next 7 days**, **Next 14 days**, **Next 30 days**, or **All upcoming**. A task matches if its start, due, or review date falls in the range. Rolling ranges include today and use local calendar days; All upcoming includes today and later dates. Choose **Any time** to remove this condition. Other filters and the view’s normal visibility rules still apply; this does not change Focus’s Upcoming section or include calendar events.

**Overdue** matches tasks whose due date has passed. **Overdue + next 7 days** combines overdue due dates with start, due, or review dates from today through the following six days, including later today. A past start or review date alone does not make a task overdue. Save this filter and select it in the Tasks widget for a task-only dated list.

### 📁 Projects

Multi-step outcomes containing related tasks.

- **Sequential mode**: Only the first available project task appears in Focus; in the project view the available action is highlighted and queued tasks render muted
- **Parallel mode**: All available project tasks can appear in Focus
- **Sequential scope**: Sequential projects can advance project-wide or section-by-section; section scope shows the first available task in each section.
- **Per section mode**: Set the project's **Flow Mode** to **Per section** to make each section Parallel or Sequential. Open a section's **⋯** menu and choose **Flow Mode → Parallel** or **Sequential**. A small label next to the section name shows the choice, only in Per section mode. A Sequential section offers only its first available task, with the same rules as Sequential projects: a Waiting first step holds the slot, and Focus may still show a starred or due task. You can always star the first task in the list, even when a later task is starred or due. A Parallel section, and tasks with no section, offer all their tasks. Sections never wait for each other, and section order creates no dependency. Switching from **Sequential → Within sections** starts every section as Sequential; switching from Parallel or **Sequential → Across sections** starts them as Parallel. Section choices are kept if you switch to another mode and back. Older app versions (1.3.6 and earlier) show a Per section project as Parallel.
- **Status**: Active, Waiting, Someday, Archived
- **Areas of Focus**: Group projects by higher-level areas (e.g., Work, Health) to keep your sidebar organized. Drag a project onto an area to move it there; while dragging, collapsed and empty areas (and **No area**) show up as drop targets too.
- **Move tasks by drag**: Use the task's drag handle in the open project's list to drag it onto another project in the sidebar to move it there (it lands after the target's existing tasks), or onto an area header to make it a direct area task. Works in every sort mode; a **Moved to …** toast offers one-click Undo, and archived projects don't accept drops.
- **Project tags**: Tag projects and filter by tag
- **References in projects**: reference tasks show in a References section below the project's task list — including references whose tags match the project's tags, so one reference can appear in several projects
- **Support notes**: Add planning notes and reference material
- **Sections**: Optional task groupings inside a project (phases, milestones, sub-workstreams). Sections are headings inside one project, not subtasks or separate projects. A sectioned project can also show its sections as side-by-side columns — the **Columns** toggle next to Sort — with drag between columns to change section and a held middle mouse button to pan; the choice is remembered per project on this device.
- **Start date and due date**: A project can carry its own start and due dates, alongside the review date in the project details. Together they give the project a span on the Timeline
- **Review date**: Set tickler dates for project review
- **Complete**: Use **Complete** in the project header's **...** menu when the outcome is reached — remaining tasks are completed with it, the project moves to the **Completed** section at the bottom of the sidebar, and **Reactivate** undoes it
- **Duplicate**: Right-click a project in the sidebar, or use **Duplicate** in the project header's **...** menu, to copy the whole project with its sections and tasks. The copy starts fresh — see [Reusable Lists](/use/reusable-lists)

Starting with v1.3.4, **Convert to section…** in the project actions menu moves a simple project into another project. Choose the destination and section name, then review the task count before confirming. Project notes become section notes; all non-deleted tasks move with their contents, status, and relative order intact, including completed and archived tasks. The source project moves to Trash. Moved tasks use the destination’s Area; the source project’s color is not carried over. **Undo** restores the original containers without replacing later edits to task contents.

Conversion requires active projects. Parallel projects can be converted into parallel destinations. A sequential project can also be converted into a destination already set to **Sequential → Within sections**: the new section keeps its task sequence, while other sections continue independently. A sequential project converted into a **Per section** destination becomes a Sequential section. Conversion never changes the destination’s flow mode. The source cannot have sections or project metadata that a section cannot retain, such as attachments, dates, tags, a priority star, or a custom task sort. Task attachments and dates do not block conversion. **Undo** also restores the source project’s sequential mode and task order.

Starting with v1.4.1, **Settings → GTD → New project tasks start as** sets the status of a task that you add inside a project: **Next** (the default) or **Someday**. A status that you type, such as `/waiting`, always comes first. If you choose Someday, a task with a star, a start date or a due date still starts as Next, also when Mindwtr reads the date from your text. A review date alone leaves it in Someday. Existing tasks do not change, and the choice syncs to your other devices.

Starting with v1.4.0, **Convert to project** in a section’s **⋯** menu turns that section into its own project. The new project takes the section’s name and notes, plus the original project’s Area and status. It is Sequential if the section was sequential, and Parallel otherwise. All non-deleted tasks in the section move into it in the same order, and the section is removed. A message shows the new project’s name and task count, with **Undo**. The original project must be active.

Starting with v1.4.0, **Move to project** in a section’s **⋯** menu moves that section and all its non-deleted tasks into another active project in the same order, keeping the section’s notes and offering **Undo**.

The **Project Section** field in the task editor assigns a task to one of the sections in its current project. It only has a useful value after the task belongs to a project that has sections.

drag the grip on a section header to reorder sections within the same project, in either list or columns view. The section menu’s Move up/down (or left/right) actions remain available. Dragging uses the same saved section order as those actions. To create a task directly in a section, use that section header’s **+** button; the project and section are filled in for you.

### 🏷️ Contexts

Filter tasks by location or tool context:

- `@home`, `@work`, `@errands`, `@agendas`
- `@computer`, `@phone`, `@anywhere`

Click a context or tag to show only its tasks. Ctrl-click another one (Cmd-click on macOS) to add it to the selection. With two or more selected, choose **All** or **Any**. Click the only selected one again to clear the selection.

Drag a task onto a context in this view’s sidebar to **add** that context. Existing contexts stay assigned, so the task can remain in the original filter. Dropping onto a context it already has does nothing. The **Added …** message offers **Undo**; tags, **No context**, and the combined contexts-and-tags filter remain navigation controls. Sorting stays unchanged.

### 🏷️ Tags

Filter tasks by energy level, mode, or topic:

- Energy: `#focused`, `#lowenergy`, `#creative`
- Topic: `#health`, `#finance`

### ⏳ Waiting For

Tasks with an assigned person show their name directly in the Waiting For list, even when extra details are hidden.

Track delegated items or tasks waiting on external events.

### 💭 Someday/Maybe

Organize tasks into Someday sections directly from this list.

- Right-click a task and choose **Move to section…**.
- Select several tasks to move them together with the same action. The picker includes empty sections, **No section**, and **New section…**.
- Use **New section…** in the list to create a heading. When grouped by Someday section, use **Add task** on a heading to create a task in that section.
- A saved move offers **Undo**. Section changes preserve the task’s status, project, project section, and dates. Manage section names and ordering in **Settings → Manage**.
- Someday projects can go in the same sections. When the list is grouped by Someday section, use **Move to section…** on a project row. The project keeps its tasks, its own sections and its area. Projects without a section appear under **No section**.

Incubate ideas you might want to pursue later.

### 🗓️ Calendar

In day and week views, deadlines with a time appear as **Due** markers at that time; date-only deadlines stay in the all-day lane. A task can show both its scheduled work block and its deadline. Deadline markers do not reserve time or require an estimate. Select a marker to edit the task; markers cannot be dragged or resized. Month cells keep a compact task row with the due time.

Time-based view of tasks with due dates or start times.

On wide layouts, the Calendar includes a **Plan next actions** panel for the selected day. It surfaces unscheduled Next Actions and due-but-unscheduled tasks so you can place them into open time without leaving Calendar. Collapse the panel when you want more room for the day/week grid.

Right-click a task in Calendar for the normal task actions, including **Remove from calendar**.

### 📋 Board View

Kanban-style drag-and-drop board with columns:

- **Inbox**: Unprocessed items
- **Next Actions**: Ready to work on
- **Waiting For**: Delegated items
- **Someday/Maybe**: Deferred items
- **Done**: Completed tasks

Drag cards within a column to set manual board order. Moving a task to another status clears its old column order so it can be ordered in the new column. Use the arrows in a column header to fold the column into a thin strip with its task count; **Done** starts folded. You can still drop a card on a folded strip.

Use the Board search field to narrow visible cards by title, notes, project, context, or tag. The filter button opens quick filters for contexts, tags, due dates, and projects; context and tag chips cycle through include, exclude (struck through), and off, and **Clear filters** removes both search text and active filters.

### 📊 Timeline

Timeline is off by default: turn it on in **Settings → GTD → Features → Timeline view** to add it to the sidebar.

Overview of dated work across time. Each task with dates is drawn as a horizontal bar running from its start date to its due date, colored by its project — or by its area when the project has no color of its own. Status icons appear beside task titles. Bars show the dates currently recorded, not an original plan, time spent, or a time estimate.

Use the **Status** filter to select several statuses. It starts with Inbox, Next, Waiting, and Someday. **Completed** also includes archived completed tasks, but excludes cancelled work; their completed or archived project context stays visible.

- Tasks with only a due date show as a diamond on that day, with the title beside it. Tasks with only a start date show a small round marker
- Tasks without dates don't appear here. Turn on **Show unscheduled** in the toolbar to also list active projects without dates; click a project's name to open it and set its dates
- A project with a start date or a due date gets its own solid bar, thicker than the task bars, above its tasks, even before any of those tasks have dates of their own; when only one of the two is set, the bar reaches to the earliest start or latest due date among those tasks; a project with only a due date and no dated tasks shows as a diamond
- Click the arrow before a project name to fold its tasks into one bar. **Collapse all** and **Expand all** in the toolbar fold or open every project. Each device remembers the folded projects and **Show unscheduled**
- A vertical line marks today; the view opens centered on it, re-centers when you change the zoom, and the **Today** button jumps back to it
- Three zoom levels — day, week, and month — trade detail for range

Click a bar to open the task, or a project's name to open the project. To edit dates directly:

- Drag a task bar to shift its existing start and due dates by calendar days. Dragging a one-date marker shifts only that date. Existing clock times are preserved in local time.
- Drag the left or right edge to adjust an existing start or due date, respectively; this does not create a missing date.
- A relative start follows its due date using the normal task editor rules, so resizing the due date can move the linked start too. Resizing the start directly replaces that relative link with an explicit date. Existing recurrence rules still apply.
- A project bar can be moved or resized only when the project is active and has both its own valid start and due dates. Moving it changes only the project's dates, never its tasks. A span inferred from one project date and its tasks is read-only; edit the project's dates in its details.
- Completed, cancelled, and reference tasks, and tasks in inactive projects, cannot be dragged.

Changes are previewed while dragging and saved on drop. **Escape** cancels a drag; a saved change offers **Undo**. If the same dates change elsewhere during a drag, the drop does not overwrite them. Timeline does not reschedule dependencies or holidays.

Timeline shares project and task ordering with **Projects**. Project groups follow area and project order; tasks follow their project’s section order and selected sort. With the project sort set to **Default**, use the row’s reorder handle to move a task within its section or a project within its area. With the handle focused, press **Space** to pick up, use the arrow keys to move, and press **Space** to drop or **Escape** to cancel.

Vertical reordering changes the shared order, including the execution sequence of sequential projects, without changing dates or moving tasks into another project or section. Tasks and projects hidden by Timeline filters retain their relative order. A project’s explicit sort choice is respected; switch it to Default in Projects to enable manual task reordering. Tasks without a project have no shared project order to edit.

**Done** and **Archived** are the two tabs of **History**, in the sidebar's **More** group.

### ✅ Done

Recently completed tasks. Use this as your short-term completion log for daily or weekly review.

If you finished a task earlier than you marked it Done, click its **Completed** timestamp to correct it. You can also right-click the complete button on any open task to mark it Done as of an earlier time. This helps when the completion time matters for your records or for "repeat after completion" scheduling.

Choose **Select** to pick tasks or **Select All**, then use **Move → Archived** to file the selection away early.

### 📦 Archived

Completed tasks that have been filed away. Archived tasks are hidden from normal task lists, but you can search or restore them here. Click a task's title to open its notes, subtasks, and attachments read-only, without restoring it. Click the **Completed** timestamp to correct it, or use the row's restore action to send the task back to the Inbox. A Tasks | Projects switch at the top shows archived projects instead: restoring one reactivates it (bringing back the tasks completed with it), and deleting moves it to the Trash. Click an archived project's name to open it in Projects, read-only, with the tasks that were completed with it.

Starting with v1.3.4, **Settings → Data → Archive retention** can automatically remove expired archived tasks and projects. It defaults to **Never**. Choose a positive whole number of days; enabling or shortening the period asks for confirmation and shows the items currently eligible. The policy and resulting deletions sync to your other devices.

The period starts when an item enters Archive, including cancelled items. Older records without a known archive date get a fresh full period when the enabled policy first sees them. Restoring an item ends its archive period; archiving it again starts a new one. Archived tasks in ongoing projects are kept. An archived project is removed together with its contents only when the whole group is eligible; newer or reactivated work and recent edits defer cleanup. Cleanup runs while the app is active and pauses during editing.

This permanently removes contents from the current library. Turning the setting off cannot restore removed items. Minimal deletion markers remain for sync safety; existing backups, recovery snapshots, exports, and provider version history are not erased.

Archived shares the control row used by the other task lists: **Filters** narrows by context, tag, priority, and time estimate, while **Sort** and **Group** both offer **Completion date**, since everything here is finished work. The newest completion comes first by default. Filter selections are shared across the task lists, so a context picked elsewhere narrows this list too.

Choose **Select** to pick tasks or **Select All**. You can move the selection back to Done without changing its completion time, restore it to Inbox, or move it to Trash. Mindwtr permanently deletes tasks only from Trash.

### 🗑️ Trash

Deleted tasks and projects, newest first. Restore items, delete them permanently, or use **Clear Trash** to empty everything at once. Choose **Select** to pick several tasks and projects (or **Select All**) and restore or permanently delete them in one step. Permanent deletion always asks for confirmation. Items left in Trash are removed for good after 90 days.

### 📝 Weekly Review

Guided GTD review wizard with steps:

1. Process Inbox
2. Review Calendar
3. Follow up Waiting For
4. Review Projects
5. Review Someday/Maybe

Use the **Process Inbox** action in the review to clear captured items before continuing through calendar, waiting-for, projects, and someday review.

See [Weekly Review](/use/weekly-review) for detailed guidance.

Daily Review’s Focus cards show start and due dates while keeping the star as the main action. In Weekly Review’s project step, you can complete a project without leaving the review. If unfinished tasks remain, confirmation explains that completing the project also completes those tasks; a missing next action alone never completes a project.



---

## AI Assistant (Optional)

Enable in **Settings → AI assistant**:

- **Clarify**: turn vague tasks into concrete next actions
- **Break down**: generate checklist steps for big tasks
- **Review analysis**: highlight stale tasks during review
- **Copilot**: context/tag/time suggestions while typing

AI is optional and only runs when you request it.

---

## Reusable Lists

Use checklists as templates:

- **Duplicate task**: copy a master list (packing, travel prep)
- **Reset checklist**: uncheck everything for reuse (groceries)

---

## Task Editor (View + Edit)

- Click a task to open a **read-only view** of all details.
- Press **Edit** (or `e`) to switch to edit mode.
- Sections with values open automatically when you start editing; empty sections follow your layout defaults. You can collapse any section for the rest of that editing session. Expanding a section scrolls it into view when needed, keeping its header visible if the section is taller than the available space.
- **Project Section** is an organizational field for tasks inside a sectioned project. Leave it blank for Inbox tasks, unassigned tasks, or projects without sections.
- **Description** sits right under the title as one **Add notes...** line that grows as you type. Single-value fields (Status, Destination, Section, the dates, Repeat, Priority, Energy, Estimate, Person) show their label and value on one line; click a row, or press `Enter` or `Space` on it, to change the value in a small menu or picker. The in-row editor scrolls with the list, so there is one scrollbar.
- Open a date field's calendar to pick quick suggestions beside the month grid: **Today**, **Tomorrow**, **+2 days**, **+3 days**, **Next week**, **Next month**, and **No date**.
- The **title** field understands the quick-add tokens too. Type `@`, `#`, `+`, `!`, `%` or `/` to open suggestions, then press `Enter` or `Tab`: the choice goes into its field (context, tag, project, area, person, date, status) and the token leaves the title. Text you type without accepting a suggestion stays in the title as written, so a title like `Review 100% target` is safe.
- In **Settings → GTD → Task Editor Layout**, choose **In the list** to edit where the task row was (or beside the list on a wide window), or **Pop-up** to open a centered editor without shifting the list.

The **Pop-up** editor gives **Details** more room on the left and puts task properties on the right in wide windows. In narrow windows, the title, Details and properties stack vertically. Properties keep your configured sections and expand/collapse behavior, while **Save** and **Cancel** stay visible. The in-row editor and Calendar task dialog keep their existing layouts.

On a wide window, **In the list** opens the editor in a pane beside the list instead of in the row. The pane has a toolbar at the top, with **Save** on the left and **Close** on the right, and saving keeps the pane open. The list and the pane scroll separately. Drag the pane's left edge to change its width, or focus the edge and use the arrow keys; Mindwtr remembers the width on this computer. Press `Esc` in the pane to close it; in the list, `Esc` first clears a task selection. While it is open, `j` and `k` still move through the list, and `e` opens the selected task in the pane. If sync, the [MCP server](/power-users/mcp) or the [Local API](/power-users/local-api) changes the task while the pane is open, fields you have not touched show the new value. A field you are editing that also changed elsewhere gets a mark and a note with the new value: choose **Use new value** or **Keep mine**. **Save** stays off until you choose. Board, Calendar and Timeline keep their own editors, and a narrow window keeps the editor in the row. If the task is marked done or deleted elsewhere while you have unsaved changes, Mindwtr asks whether to save them, discard them or keep editing. If the window becomes too narrow, a pane with unsaved changes floats over the list until you save or discard them.

---

## Calendar Integration

Mindwtr can overlay external calendars in the Calendar view. On macOS it can read Apple Calendar through EventKit; on all desktop platforms it can read direct ICS subscription URLs.
Add an **ICS URL** in **Settings → Integrations → Calendar** when you need an ICS subscription.
External events are read-only, but you can create a separate Mindwtr task from an event in Calendar; Mindwtr copies the event title, date/time, location, description, and calendar name where available.
Use **Plan next actions** in Calendar to turn the selected day into a planning surface: review unscheduled work, choose a task, and schedule it into a free slot while keeping due dates as deadlines.
On macOS, **Push tasks to calendar** can also write scheduled/due Mindwtr tasks into a selected writable Apple Calendar target. See [Calendar Integration](/use/calendar-integration) for setup details.

### 🔍 Global Search

Powerful search with operators to find anything instantly.

**Open:** Press `/` or `Ctrl/Cmd + K` or click the search icon.

Search hides Done and Archived items by default. When hidden items match your query, a "N more in Done and Archived" button appears above the results; click it to include them. Search text is optional: open **Filters** to narrow results by status, scope, area, due date, location, context, or tag.

#### Search Operators

| Operator    | Example            | Description                   |
| ----------- | ------------------ | ----------------------------- |
| `status:`   | `status:next`      | Filter by task status         |
| `-status:`  | `-status:done`     | Exclude a status              |
| `context:`  | `context:@home`    | Filter by context             |
| `tag:`      | `tag:#focused`     | Filter by tag                 |
| `@` `#` `%` | `@home #focused %Tom` | Short for `context:`, `tag:` and `person:` |
| `assigned:` | `assigned:Tom`     | Filter by person              |
| `project:`  | `project:HomeReno` | Filter by project name or ID (also `project:none`) |
| `location:` | `location:office`  | Filter by task location       |
| `where:`    | `where:office`     | Alias for task location       |
| `id:`       | `id:abc123`        | Find an exact task ID         |
| `-id:`      | `-id:abc123`       | Exclude an exact task ID      |
| `due:`      | `due:today`        | Tasks due on date             |
| `due:<=`    | `due:<=7d`         | Tasks due within 7 days       |
| `start:`    | `start:>=tomorrow` | Tasks starting from date      |
| `created:`  | `created:>=30d`    | Tasks created in last 30 days |
| `date:none` | `date:none`        | Tasks with no due, start, or review date (also `due:none`, `start:none`, `review:none`) |
| `OR`        | `@home OR @work`   | Match either condition        |

A leading `-` negates any operator, not just the two shown: `-context:@computer` lists only tasks that don't require `@computer`, `-tag:#deep` hides a tag, `-project:HomeReno` excludes a project.

**Date formats:** `today`, `tomorrow`, `7d` (7 days), `2w` (2 weeks), `1m` (1 month), `2025-01-15`

#### Saved Searches

Saved Searches are shortcuts for reusable search queries:

1. Enter your search query with operators
2. Click **"Save Search"** button
3. Name your search (e.g., "Work tasks due soon")
4. Access from the **Saved Searches** section in the sidebar

**To delete a saved search:** Open the saved search, then click the trash icon.

**Sort:** Each saved search has its own **Sort** control and remembers its sort. The first option, **Use global setting**, follows your global task sort. Saved searches that never set a sort keep following it. Sorting changes only the order, not which tasks match.

Saved Searches are separate from **Saved Filters** in Focus. Focus Saved Filters sync as filter criteria and are edited from the Focus filter controls.

---

## Quick Capture

Quick Capture shows an editable **Destination** before you save: the applicable project or section, your default Area, or no destination. You can still save after typing only a title. Selecting an Area does not change the task's status. Choose **None** to clear the destination explicitly; it will not be replaced by your default Area. An explicit picker selection takes precedence over destination syntax in the title.

The destination shown when you save stays with text and audio captures, including Android captures waiting to be processed. Later default changes or transcription do not redirect them. If the chosen destination becomes unavailable, the capture is retained rather than silently moved elsewhere.


### Global Hotkey

Capture tasks from anywhere on your desktop without switching windows:

1. Press the global hotkey (`Ctrl+Alt+M`)
2. Type your task with quick-add syntax
3. Press Enter to add to Inbox
4. Continue what you were doing

You can change or disable this shortcut in **Settings → General → Input → Global quick add shortcut**.
Defaults follow platform conventions:
- macOS: `Ctrl+Option+M` (default), `Ctrl+Option+N`, `Ctrl+Option+Q`, or legacy `Cmd+Shift+A`
- Linux: `Ctrl+Alt+M` (default), `Ctrl+Alt+N`, `Ctrl+Alt+Q`, or legacy `Ctrl+Shift+A`
- Windows: disabled by default so Mindwtr never silently takes a key combination away from other apps; `Ctrl+Alt+M` is the recommended choice when you enable one
- Avoid the legacy `Ctrl+Shift+A` option: Chrome, Word, and Excel all use it, and a global hotkey overrides them system-wide

To use your own combination, click **Record** next to the setting and press the keys. Mindwtr refuses a combination that types a character, a letter or digit with only one modifier (such as `Ctrl+C`), and `Cmd+Space`, `Ctrl+Space` and `Cmd+Tab` on macOS. On Windows and Linux, if another app already uses the combination, your previous shortcut keeps working and Mindwtr tells you.

**Flatpak/Wayland note:** Some compositors do not allow app-registered global shortcuts. In that case, bind your desktop shortcut to `mindwtr --quick-add` instead (Flatpak: `flatpak run tech.dongdongbh.mindwtr --quick-add`).

### Tray Icon

Click the system tray icon for instant capture:

- Quick-add input appears
- Use natural language syntax
- Task goes directly to Inbox

### Add Task Dialog Shortcuts

The Add Task dialog is fully keyboard-driven:

- `Enter`: save and close
- `Shift+Enter`: save and keep the dialog open for the next task (batch capture)
- `Ctrl+Enter` (`⌘Enter` on macOS): save and open the task in the full editor
- `Esc`: close without saving
- While a suggestion popup is open (`@`, `#`, `+`, `%`, `!`, `/`), `↑`/`↓` move through the suggestions and `Enter` or `Tab` inserts the highlighted one

### Quick-Add Syntax

Mindwtr parses natural language when adding tasks:

| Syntax       | Example           | Result              |
| ------------ | ----------------- | ------------------- |
| `@context`   | `@home`           | Adds context; `@person/todd` adds a nested one |
| `#tag`       | `#focused`        | Adds tag            |
| `+Project`   | `+HomeReno`       | Assigns to project  |
| `+Multi Word` | `+New Project`    | Assigns to "New Project" |
| `+"Quoted Name"` | `+"New Project" call Bob` | Quotes delimit a multi-word name mid-sentence (also `!"Area Name"`, `@"Two words"` and `#"two words"`) |
| `!Area`       | `Plan roadmap !Work` | Assigns to area       |
| `%Person`     | `Ask %Jim for budget` | Sets Assigned to (the person the task involves; status is unchanged); `%"Full Name"` for new multi-word names |
| `/area:<name>` | `/area:Personal` | Assigns to area (no spaces) |
| `/due:date`  | `/due:friday`     | Sets due date       |
| `/remind-due:<duration>` | `/remind-due:1d` | Due reminder lead time |
| `/remind-start:<duration>` | `/remind-start:30m` | Start reminder lead time |
| `/energy:<level>` | `/energy:medium` | Sets energy level (`low`, `medium`, `high`) |
| `/priority:<level>` | `/priority:high` | Sets priority (`low`, `medium`, `high`, `urgent`) |
| `/estimate:<duration>` | `/estimate:45m` | Sets the time estimate |
| `/note:text` | `/note:call back` | Adds description    |
| `/status`    | `/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox` | Sets status |

Add an advance reminder while capturing a task: `Call dentist /due:tomorrow 3pm /remind-due:1d` or `Meeting /start:tomorrow 10am /remind-start:30m`. The matching `/due:` or `/start:` must include a time. Use a whole number followed by `m`, `h`, `d`, or `w`; due reminders support up to 7 days, while start reminders support 5, 15, 30, or 60 minutes. Use `0m` to turn an advance reminder off. Invalid values stay visible and must be corrected before saving. These commands use the existing reminder settings and do not enable notifications that are turned off. Multiple independent reminder dates are not supported.

`/estimate:5m`, `/estimate:45m`, and `/estimate:1h30m` set estimated effort; `/duration:` is an alias. Custom values keep their exact minutes. Successfully parsed commands are removed from the title; invalid or incomplete commands stay visible. Ordinary prose such as “Watch a 30-minute lecture” does not set an estimate. An estimate selected explicitly in a capture form takes precedence; the calendar composer keeps its selected duration. When **Time estimates** is turned off in Settings, `/estimate:` and `/duration:` are not parsed and stay in the title, and the syntax help does not list them.

**Date formats:** today, tomorrow, friday, next week, in 3 days, 2025-01-15, 26.06., 26.06.2026

A date or time phrase at the end of what you type becomes the due date: `Grab a coffee with Marta Jun 23 6pm` creates a task due June 23 at 6pm. Detection only reads the end of the text, so a title like "Review June report" stays untouched. By default those matched words stay in the title; turn on **Clean up quick add text** (Settings → GTD) to remove them too, leaving "Grab a coffee with Marta". The setting covers only this ambiguous case — syntax the parser recognizes and applies always leaves the title. Turn off **Detect natural-language dates** (Settings → GTD, on by default) to keep date phrases literal with no date set. Explicit tokens like `/due:friday` work regardless and take priority over detection. Both settings sync across your devices. When the app runs in German, Spanish, French, Italian, Japanese, Dutch, Portuguese, Russian, Swedish, or Chinese, date phrases in that language are detected too — English phrases keep working in every language.

---

## Audio Capture & Transcription

Capture tasks using your voice with AI-powered transcription.

### Setup

1. Go to **Settings → AI Assistant**.
2. Enable **Speech to Text**.
3. Choose a **Provider**:
   - **OpenAI / Gemini**: Requires an API key (cloud-based).
   - **Offline (Whisper)**: Runs locally on your device. Click **Download** to fetch the model once.
4. Configure **Processing Mode**:
   - **Smart Parse**: Extracts dates (`tomorrow`), priorities, and projects from your speech.
   - **Transcript Only**: Transcribes text verbatim into the task.

### Using Audio Capture

- **Quick Add**: Toggle the capture mode to **Audio** (microphone icon) in the Quick Add bar.
- **Record**: Click the microphone to start recording. Speak your task naturally. In Quick Add audio mode, press Enter to start recording, then press Enter again to stop and save once recording has started. The recording button keeps keyboard focus during startup.
- **Finish**: Click stop to transcribe. The text will populate the input field.
- **Task editor**: The description field has its own microphone button. It records and transcribes into the description with the same provider and processing mode.
- **Attachments**: Enable "Save audio attachments" in **Settings → General** to keep the original voice note.

---

## Notifications & Reminders

Mindwtr sends desktop notifications to keep you on track:

### Types of Notifications

- **Due date reminders**: Alerts when tasks are due
- **Start time alerts**: Reminds you when it's time to begin
- **Recurring task reminders**: Notifications for recurring items

**Date-only reminders:** In Settings → Notifications, choose separate local times for date-only Start and Due reminders. Both are Off by default and stay on this device. For example, a due date of Thursday can notify at 09:00 while remaining an all-day deadline. Explicit task times take precedence; notification switches and the task’s Send/Skip or Start only/Due only policy still apply. The editor shows the default time and lets you choose Skip. Advance and existing repeat reminders use the same effective time. Changing or turning Off a default replaces pending alerts without replaying past reminders. No task date, availability, overdue rule or Review reminder changes. After travel, reminders use the device’s local time when schedules refresh. During a daylight-saving gap the clock moves forward by the gap; during a repeated hour the first occurrence is used. The explicit-time requirements below remain the default when these options are Off.

**Before start** adds an optional alert 5, 15, or 30 minutes, or 1 hour before an explicit start time. It is Off by default. Set a start time, then choose the lead in the task editor’s Reminders controls. A 15:00 start with a 30-minute lead alerts at 14:30; the task’s actual start and availability stay unchanged. Changing the start reschedules the alert. Removing its time stops the alert but keeps the chosen lead. Date-only starts never send alerts, and past advance times are not caught up. This follows Send/Skip, start-reminder settings, and notification permission. Browser/PWA notifications still require the app to be running; this option does not add closed-browser delivery. Older versions do not schedule this alert.

**Advance reminder** adds one alert before a task’s due time. In the task editor’s Reminders section, choose 5, 15, or 30 minutes, 1 hour, 1 day, 2 days, or 1 week before (also 120 minutes). It is Off by default and requires a due date with an explicit time; the normal due-time alert remains enabled. Moving the deadline moves the advance alert too. Day and week choices keep the same local clock time across daylight-saving changes. If the advance time has already passed when you set it, no catch-up alert is sent.

Advance alerts follow the task’s Send/Skip choice, due-reminder settings, and notification permission. Clearing the due time stops scheduling them without erasing the chosen lead time. Update all devices to use this option; older versions do not schedule advance alerts.

Tasks with a due time can set **Repeat reminder** to 5, 10, 15, 30, or 60 minutes after the due reminder. **Repeat reminder: Off** still allows the first due reminder.

**Settings → Notifications → Default task reminders** chooses **Send** or **Skip** for new tasks. Each task has **Start/due reminders**: **Use default** (showing its current effect), **Send**, or **Skip**. Existing tasks keep their previous send/skip behavior until you deliberately choose **Use default**. The initial default is Send.

Choose **Start only** or **Due only** for one reminder tied to that date. With an advance time selected, the earlier reminder replaces the alert at the date's time; repeat reminders are inactive. For example, keep Monday 4pm as the start and Tuesday 8am as the due time, choose **Due only**, then **120 min before** to get one alert at Tuesday 6am. Completing the task beforehand cancels it. The selected date must include a time, and device notification permissions and start/due notification switches still apply. Review reminders remain separate.

**Send** keeps the existing behavior, including additional advance and repeat reminders. Switching modes preserves those choices. Update all synced devices before using selective reminders: older clients skip them and may discard the selection when editing the task.


Skip withdraws pending start/due reminders and their repeats without erasing the repeat interval. Review reminders, daily digests, and Pomodoro alerts are separate. Send still requires an explicit start/due time, enabled task/start/due notifications, and device permission; it does not enable those switches for you.

The default follows the **GTD** settings-sync group; each task's choice syncs with the task. Device notification switches remain local. Upgrade all syncing devices to use inheritance: older versions use the last saved send/skip value, do not follow later default changes, and may lose **Use default** when saving a task.

### Test a task reminder

1. Edit a task and set its **Due date** to a time a few minutes ahead. **Date only** does not schedule a timed alert.
2. In **Start/due reminders**, choose **Send**. On 1.3.6 and earlier, turn **Skip reminders** off.
3. Save the task. In **Settings → Notifications**, enable task notifications and due reminders. On macOS, also allow Mindwtr in **System Settings → Notifications**.
4. Wait for the due time. If you edited the task on another device, let this computer sync the new time first.

### Settings

Configure notifications in Settings:
- Enable/disable notifications

**Platform notes:**
- **macOS** will prompt for notification permission the first time you enable it.
- **Linux** requires a running notification daemon (GNOME/KDE, etc.). Native packages, including `.deb` and AppImage, contact that daemon directly and do not require a notification portal; Flatpak uses the portal. If an alert is missing, export **Settings → Diagnostics**: `Linux desktop notification submitted` means the daemon or portal acknowledged the request, not that a toast appeared. `Linux desktop notification delivery failed` records the delivery failure without task content.

---

## Task Management

### Creating Tasks

1. Use the input field at the bottom of any list view
2. Use the global hotkey from anywhere
3. Click the tray icon for quick capture
4. On Flatpak/Wayland, bind `flatpak run tech.dongdongbh.mindwtr --quick-add` as a custom shortcut if the built-in hotkey is unavailable
5. Type your task title with quick-add syntax
6. Press Enter to add

### Editing Tasks

- Click on a task to open the edit panel
- Edit: title, status, contexts, tags, description, location
- Set: due date, start date, review date, time estimate, recurrence
- Manage checklist items
- Description markdown supports unordered lists and task checkboxes (`- item`, `[ ] item`, `[x] item`)
- With the list **Details** toggle on, task rows show the first description line rendered as Markdown; expand a row to read the full description
- Type `[[` in task descriptions or project notes to link another task or project from a floating picker
- Those links are navigational only; they do not sync completion state between tasks
- Markdown checkboxes in the description are notes-only; they do not affect the task checklist
- Paste multi-line text into a checklist item to create one item per line (bullets, numbering, and `[x]` markers are recognized)
- Assign to a project from the editor, or from a task row's `⋯` menu — pick **Project…** to move the task into a project or out of the one it is in
- In that **Project…** picker, type a new name and choose **Create**. The new project is saved immediately; the task moves only when you choose **Save**. **Cancel** leaves the task unchanged and keeps the project you created.

### Task Properties

| Property          | Description                                         |
| ----------------- | --------------------------------------------------- |
| **Status**        | inbox, next, waiting, someday, done, archived       |
| **Priority**      | low, medium, high, urgent                           |
| **Contexts**      | Location/tool tags (e.g., @home, @work)             |
| **Tags**          | Energy/mode tags (e.g., #focused, #lowenergy)       |
| **Due Date**      | When the task is due                                |
| **Start Date**    | When to start working on it                         |
| **Review Date**   | Tickler date for review                             |
| **Time Estimate** | 5min, 10min, 15min, 30min, 1hr, 2hr, 3hr, 4hr, 4hr+ |
| **Recurrence**    | daily, weekly, monthly, yearly + strategy           |
| **Checklist**     | Sub-items for multi-step tasks                      |
| **Description**   | Markdown-formatted notes with preview               |
| **Attachments**   | Files and links attached to the task                |
| **Location**      | Physical location                                   |
| **Assignee / Person** | The person a task involves (delegated, waiting on, or to discuss with); used by the People view and `assigned:` search |
| **Project**       | Parent project assignment                           |
| **Section**       | Optional group within a project                     |

**Attachments:** The **Add link** field accepts both URLs and local file paths (e.g., `/home/user/doc.pdf`, `C:\Users\you\file.txt`, or `file://...`).

**Link folder…** opens a folder picker and links that folder to the project or task. Click it to open the folder in Finder or File Explorer. The link works on the computer where you picked the folder.
See [Attachments](/use/attachments) for sync, cleanup, and audio notes.

### Recurring Tasks

When you complete a recurring task, Mindwtr automatically creates the next instance with updated dates.

- **Strict** (default): keeps a fixed schedule cadence.
  Example: every 5 days remains anchored to the planned cycle.
- **Repeat after completion**: shifts the next due date from completion time.
  Example: complete now, next is due 5 days later.
- **Ends: Never / On date / After N occurrences**: choose whether the series runs forever, stops on a specific date, or stops after a fixed number of occurrences.
  `After N occurrences` counts the current task as part of the series total.

In task lists, the recurrence icon stays visible when details are hidden; the full schedule description appears in the task details.

Mindwtr keeps one active instance of a recurring task. The Calendar shows that current instance when it has a due date or start time; future occurrences are not pre-filled until the current one is completed unless **Show future occurrences in Calendar** is enabled for a planning-only preview.

You can toggle this in the task editor recurrence field using **Repeat after completion**.
Use the same recurrence sheet to set an end date or an occurrence count when you need the series to stop automatically.


---

## Bulk Actions

In the development version, Bulk organize lets you set or clear the person and priority independently. Keep existing preserves the value on each selected task. To change task status too, choose it separately. Priority appears when priorities are enabled.

In **Bulk organize**, start typing in **Contexts** or **Tags** to choose an existing value from autocomplete. Separate multiple values with commas; you can still type a new context or tag. These values are added when you choose **Apply to selected**.

Choose **Inbox** as the status in **Bulk organize** to return selected tasks for processing. Their project, notes, tags, and dates stay unchanged unless you also edit those fields.

In **Bulk organize**, search for a project or area, or type a new name and choose **Create** without losing your task selection or other form fields. Creation saves and selects the destination; tasks move only after **Apply to selected**. Cancelling the bulk edit leaves your tasks unchanged and keeps any destination you created. If creation fails, your selection and form stay available for retry.

Select multiple tasks to perform batch operations:

1. Click **"Select"** in the list header, or use modifier-click selection
2. Click tasks to select/deselect them
3. Use the action bar to:
   - **Status**: Change status for all selected
   - **Destination**: Choose an existing project, an area directly, or no destination for all selected tasks. Choosing an area moves the tasks out of their projects; choosing no destination clears project, section, and area assignments without changing status. Moving to the same project preserves each task’s section; moving elsewhere clears its old section.
   - **Add Tag**: Add a tag to all selected
   - **Remove Tag**: Remove one or more tags from all selected tasks
   - **Add Context**: Add a context to all selected tasks
   - **Remove Context**: Remove a context from all selected tasks
   - **Delete**: Delete all selected
4. Click **"Done"** to exit selection mode

### Sorting

Use the sort dropdown to order tasks by:
- Default (status-based)
- Due date
- Start date
- Review date
- Priority (highest first, tasks without a priority last; shown while Priorities is enabled; available in projects too, not offered in Done or Archive)
- Time estimate (shortest first, tasks without an estimate last; shown while Time estimates is enabled)
- Title (alphabetical)
- Created (oldest/newest)
- Completion date (Done only) — newest first, with anything never completed last

Inside a project, the chosen sort is remembered per project and syncs to your other devices. Projects without a chosen sort use manual order, and drag-reordering stays available while a project is on Default.

---

## Hierarchical Contexts & Tags

Organize with nested contexts and tags:

| Example          | Matches                         |
| ---------------- | ------------------------------- |
| `@work`          | `@work`, `@work/meetings`, etc. |
| `@work/meetings` | Only `@work/meetings`           |
| `#health`        | `#health`, `#health/diet`, etc. |

Filtering by a parent context includes all children.

---

## Keyboard Shortcuts

Mindwtr supports **Standard** (Gmail/Todoist-style), **Vim**, and **Emacs** keybinding presets. Change it in **Settings → Advanced → Keyboard and window**.

See [Desktop Keyboard Shortcuts](/use/keyboard-shortcuts) for the complete list.

**Quick reference (Standard):**
- `/`: Open search
- `?`: Show shortcuts help
- `gi`: Go to Inbox
- `gn`: Go to Next
- `gf`: Go to Focus
- `j/k`: Move selection down/up
- `Enter`: Open selected task
- `Shift+Enter`: Edit selected task
- `e`: Mark done / not done
- `x`: Select / deselect task for batch actions
- `#`: Delete task
- `z`: Undo last complete/delete

**Quick reference (Vim):**
- `j/k`: Move selection down/up
- `Enter`: Open selected task
- `e`: Edit selected task
- `x`: Toggle done
- `dd`: Delete task
- `yy` copies the selected task’s title; `yi` copies its title and description as plain text. With no description, `yi` copies only the title. These shortcuts are available in Vim mode, outside text fields and dialogs.

`Ctrl+Z` / `Cmd+Z` undoes the last task completion or deletion in every preset.

In every preset, `s` followed by a letter sets the selected task's status directly (`si` Inbox, `sn` Next, `sw` Waiting, `ss` Someday, `sd` Done, `sa` Archived) and shows an undo toast. `Insert` jumps to the add-task input (or opens quick add where a list has none).

---

## Settings

Access Settings from the sidebar.

### General
- **Appearance**: System, Light, Dark, E-Ink, Nord, Catppuccin Macchiato, Dracula, Gruvbox Light, Gruvbox Dark, Sepia, or OLED / Midnight. Choose **System (Light / OLED Dark)** for the normal light palette in light mode and OLED in dark mode. **OLED / Midnight** stays black in either mode.
- **Font**: Pick any font installed on this computer, or keep the app default. Click the field to browse the list or start typing to narrow it. The list comes from the operating system, and a chosen font that is later uninstalled falls back to the default.
- **Density**: Comfortable, Compact, or Condensed list rows
- **Language**: 24 languages: English, Chinese (Simplified), Chinese (Traditional), Hindi, Spanish, Arabic, French, Portuguese (Brazil), Russian, German, Japanese, Persian, Vietnamese, Turkish, Korean, Italian, Polish, Dutch, Czech, Swedish, Danish, Hungarian, Ukrainian, and Indonesian
- **Sidebar views**: Hide sidebar entries you don't use, such as Someday/Maybe, Calendar, or Board, or turn on **Next Actions** as its own sidebar item under Lists (off by default). Inbox and Projects always stay visible. The choice applies to this device only, and hidden views keep their data and are still reachable from search. An ordinary launch opens Inbox if the view Mindwtr would otherwise open is hidden. An explicit view link still opens its destination.

### Notifications

**Task Reminders:**
- Enable/disable task notifications for due dates and start times

**Daily Digest:**

Morning and evening digests have their own switches. They work even when **Task Reminders** is off; notification permission is still required.

- **Morning Briefing**: Summary of due today, overdue, and focus tasks
- **Evening Review**: Prompt to review and wrap up the day
- Configure times (e.g., 9:00 AM, 8:00 PM)

**Weekly Review:**
- **Reminders**: Get a weekly notification to start your review
- **Review Day/Time**: Customize when you want to be reminded

### GTD
- **Auto-Archive**: Automatically move Done tasks to Archived after a set number of days (default: 7 days), or choose **Never** to keep completed tasks in Done. Reducing the delay immediately archives existing Done tasks that are now older than the new limit. Otherwise the check runs every time the app starts, and correcting a task's completion time to something older than the limit files it away straight away.
- **Focus task limit**: Choose how many tasks can be marked for Today's Focus
- **Features**: Optional signals you can enable when needed:
  - **Priorities**: Show a priority flag on tasks
  - **Eisenhower matrix**: Show priorities as the four Eisenhower quadrants and add the matrix grouping to Focus (shown while Priorities is on). See [Eisenhower Matrix](/use/eisenhower-matrix).
  - **Time Estimates**: Add a duration field for time blocking. The task editor lists the standard durations plus a **Custom** choice, where you type your own, such as `2h30`. There is no setting for which durations are listed.
- **Inbox Processing**: Keep guided inbox processing for teaching GTD, or switch the default to **Quick** mode for a compact one-screen flow
  - Choose whether to show the 2-minute shortcut, ask for project early, include contexts/tags, allow scheduling, and offer reference during processing
- **Task Editor Layout**: Choose which fields are shown by default, move fields between sections, and reorder them
  - Choose the editor opening style: **In the list** replaces the task row while editing, or opens a pane beside the list on a wide window; **Pop-up** keeps the list in place
  - You can move fields like **Due Date** into **Scheduling** and choose which sections expand by default
- **Manage**: Maintain your reusable metadata from one place
  - Edit **Areas**, **People**, **Contexts**, and **Tags** without hunting through individual tasks
  - People keep reusable assignee names, notes, and reference links for delegated work and suggestions
  - See [Areas and People](/use/areas-people) for where to create Areas and People while assigning them

### Data & Sync

**Sync Backend:**
- **Cloud Sync**: Dropbox in supported builds, plus iCloud on macOS where available
- **Folder / File Sync**: File sync via a shared JSON file/folder (Google Drive, Syncthing, OneDrive, etc.)
- **Advanced / Custom Server**: WebDAV or Self-Hosted Mindwtr Cloud

**Settings sync options:**
- Choose which preferences sync across devices (theme, language/date format, GTD defaults, external calendar URLs, AI settings, Saved Filters)
- API keys, custom AI endpoint URLs (including the speech-to-text endpoint), extra request parameters, and local model paths are never synced; enter a custom endpoint once on each device

**Sync status:**
- Sidebar footer shows last sync time and online/offline status

For WebDAV, configure:
- Server URL (folder URL; Mindwtr stores `data.json` inside)
- Username and Password

See [Data and Sync](/data-sync/) for detailed setup.

**Workspaces**: keep separate task lists on one computer, for example Personal and Work. Each workspace has its own tasks, attachments, sync server, credentials and settings, so nothing from one reaches the other's server. Add one in **Settings → Data → Workspaces**. With two or more, a workspace switcher appears in the sidebar above the area filter, and the window title shows the open workspace's name. One workspace is open at a time. Switching saves your changes and restarts Mindwtr; it does not wait for a sync. Only the open workspace syncs and sends reminders. Deleting a workspace removes its tasks, attachments and settings from this computer and leaves its sync server unchanged. The MCP server and command line open the default workspace; for another one, pass its `mindwtr.db` (shown as **Data folder** in its row) with `--db`. iCloud sync is available only in the default workspace.

The HTTP sync banner can be dismissed for that destination on this device. A different destination shows the warning again, and Sync settings still indicates HTTP use. Dismissal does not enable insecure connections or encrypt the connection.

### Advanced
- **Keyboard and window**: keyboard shortcut preset (Standard, Vim, or Emacs), window decorations, close behaviour, tray icon, and **Launch at Startup**. Click the card to open it.
- **Privacy** (Windows and macOS): **App lock** asks for Windows Hello, or Touch ID or your Mac password, when Mindwtr opens. Turning it on asks once first. **Require unlock** sets how long Mindwtr can be in the background, or open with no keyboard or mouse input, before it locks: **Immediately**, **After 1 minute**, **After 5 minutes** or **After 15 minutes**. Lock it yourself with `Ctrl+Shift+L` (`Cmd+Shift+L` on macOS) or **Lock Mindwtr** in the tray menu. While it is locked, the tray tooltip and reminders show no task titles, Quick Add opens the lock screen instead, and unsaved edits stay as they were. The lock hides the app window only: the macOS widget, the [local API](/power-users/local-api) and the [MCP server](/power-users/mcp) can still read your data. If Windows Hello or Touch ID stops being available on the computer, the lock screen offers **Turn off app lock**. The setting belongs to this computer and covers every workspace. Linux does not have it.

### About
- Version info
- Check for updates
- **Send feedback** for bug reports, feature requests, or other notes when the build has feedback enabled. You can include a reply email if you want follow-up.
- Links to website and GitHub

---

## See Also

- [Desktop Installation](/start/desktop-installation)
- [Desktop Keyboard Shortcuts](/use/keyboard-shortcuts)
- [Data and Sync](/data-sync/)

## Create a project from a checklist {#checklist-project-conversion}

**Create project from task** offers **Turn checklist items into project tasks** when the task has a checklist. It starts unchecked each time. Leave it off to keep the original task and checklist inside the project.

When selected, each checklist item becomes a task in a new project, preserving order and checked state. Checked items remain done without an invented completion date. Notes, attachments, start/due/review dates, and tags transfer to the project; the new tasks retain tags, contexts, priority, and energy. Focus is not copied. The original task moves to Trash. Choose a different project name if that name already exists in the Area.

Expansion is available for Inbox, Next, and completed tasks, with any parent project active. Recurrence, relative dates, repeating reminders, timed dates with reminders, assignees, locations, time estimates, and recorded time must be cleared first or kept on the original task by leaving expansion off. The dialog explains why expansion is unavailable.

**Undo** restores the original task and removes the generated project/tasks only while they remain unchanged. Later edits or added tasks prevent Undo from overwriting work. A failed save can retry the same conversion without creating duplicates. Individual checklist-item extraction is not included.

## Add an Inbox item to a checklist {#inbox-to-checklist}

Right-click an Inbox item and choose **Add to checklist…**, then pick a task. The item becomes one unchecked entry in that task's checklist, and the Inbox item moves to Trash. **Undo** in the notice puts both back. The action only appears for an Inbox item that is just a title. If it has notes, attachments, dates, tags, contexts, a project, a reminder or other details, the action stays hidden so nothing is lost. An area that Mindwtr filled in as your default capture area does not count. Tasks that already have a checklist are listed first.

Project pickers list active projects first, then Someday and Waiting projects under a **Someday / Waiting** heading.

## Inbox session recap

After completing tasks from the desktop Inbox, expand **Completed in this session** below the remaining items to see what you just handled. The group starts collapsed. It shows only successful completions made through Inbox in the current workspace; unrelated completions do not appear.

These tasks remain Done and do not count toward Inbox or enter processing again. Undoing completion, reopening, or deleting a task removes it from the recap. The recap is temporary: it clears on reload or workspace change and is not synced history.
