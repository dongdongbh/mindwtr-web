# Eisenhower Matrix

The Eisenhower matrix sorts work by two questions: is it important, and is it urgent? Mindwtr can read a task's priority as one of the four answers. It is an optional way to look at your next actions.

The matrix is **off** by default.

---

## Turn it on

1. Make sure **Priorities** is on. On desktop it is in **Settings → GTD → Features**. On iOS and Android, show the Priority field in **Settings → GTD → Task editor**.
2. Open **Settings → GTD → Features** and turn on **Eisenhower matrix**. The switch shows only while Priorities is on.
3. In **Focus**, open **Group** (on phones: the view options button, then **Group**) and choose **Eisenhower matrix**.

If you turn Priorities off, the matrix turns off too.

## How priorities map to quadrants

While the matrix is on, every place in the app that shows a priority shows the quadrant name instead. The field is still called **Priority**.

| Priority | Quadrant | What to do |
|---|---|---|
| Urgent | **Important and urgent** | Do these first. |
| High | **Important, not urgent** | Plan a time for these. |
| Medium | **Urgent, not important** | Keep these short, or hand them off. |
| Low | **Neither** | Drop these, or leave them for later. |

::: warning Tasks you already set to Medium
A task that already has Medium priority shows as **Urgent, not important** as soon as you turn the matrix on. Look through those tasks once and move any that belong elsewhere.
:::

### Tasks without a priority

A task without a priority goes to **Urgent, not important** when it is in Today: due today, overdue, or starting today (start dates count while Focus includes them). Every other task without a priority goes to **Neither**.

A priority you set always wins over dates. A Low task that is due today stays in **Neither**.

## Put a task in a quadrant

- **Priority picker**: each choice shows its quadrant name and a one-line meaning.
- **Quick add**: type a quadrant token. The token works only while the matrix is on; otherwise it stays in the title.

  | Token | Quadrant | Priority stored |
  |---|---|---|
  | `/q1` | Important and urgent | Urgent |
  | `/q2` | Important, not urgent | High |
  | `/q3` | Urgent, not important | Medium |
  | `/q4` | Neither | Low |

  `/priority:<level>` still works, and it wins if you type both.
- **Desktop drag**: in the 2×2 grid, drag a task by its grip to another quadrant. Only the priority changes. Dates, status, and everything else stay as they were. A drop on **Neither** sets Low.

## What Focus shows

With **Group → Eisenhower matrix**, Focus puts Today and Next Actions together in one **Next Actions** section and splits it into the four quadrants. Each quadrant header has a short note on what to do with it.

- On a wide desktop window the quadrants form a 2×2 grid, and each one scrolls on its own. An empty quadrant says how to fill it.
- In a narrow window and on phones the quadrants stack as groups you can fold. Empty quadrants are hidden.
- **Today's Focus** stays on top. **Review Due** and **Upcoming** stay below.
- Filters, Sort, and saved Focus filters work as usual. A widget shows a saved filter with this grouping as a plain list.

## Other devices, older versions, MCP, and exports

- The switch syncs with your other GTD settings when GTD settings sync is on.
- A device on Mindwtr 1.4.0 or older shows the plain priority names and does not offer the matrix grouping. When that device saves its settings, your newer device keeps its matrix grouping.
- MCP, CSV and JSON exports, and shared task text always use the plain priority names (`low`, `medium`, `high`, `urgent`). The stored value never changes; only the name shown in the app does.

## How it fits GTD

GTD chooses the next action by context, time available, energy, and then priority. The matrix gives that last step clearer words. Use it after you have filtered Focus to what you can do here and now. Keep capturing, clarifying, and reviewing as before. Tasks in **Neither** are good candidates for Someday/Maybe at your next weekly review.

## Related

- [GTD Workflow: How Focus sorts available actions](/use/gtd-workflow#how-focus-sorts-available-actions)
- [Pomodoro Focus](/use/pomodoro-focus)
