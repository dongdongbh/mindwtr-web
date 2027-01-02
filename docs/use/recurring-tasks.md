# Recurring Tasks

Use recurring tasks for work that should come back on a schedule or after you complete it: reviews, chores, routines, renewals, and maintenance tasks.

Recurrence lives in the task editor. If you are using quick capture, create the task first, then open it for editing.

## Set Up a Recurring Task

1. Open the task.
2. Edit the task.
3. Find the **Recurrence** field in the scheduling section.
4. Choose **Daily**, **Weekly**, **Monthly**, or **Yearly**.
5. Adjust the repeat details.
6. Save the task.

The recurrence controls appear on desktop and mobile in the task edit screen.

A due date is optional. If you leave the start, due, and review dates blank, completing the task gives the next occurrence a start date based on the completion day and repeat rule; it does not add a deadline. For example, completing an undated daily task today creates the next task with a start date of tomorrow. Set a start date to choose when the first occurrence should become available, and a due date only when it has a deadline.

## Repeat Options

| Option | Use it for |
| --- | --- |
| **Daily** | Habits and daily routines. |
| **Weekly** | Weekly reviews, meetings, errands, or maintenance. |
| **Monthly** | Bills, monthly reviews, subscriptions, or monthly checklists. |
| **Yearly** | Annual renewals, taxes, registrations, and anniversaries. |

Each repeat type can use **Repeat every** to skip intervals. For example, every 2 weeks or every 3 months.

Weekly tasks can choose specific weekdays. Monthly tasks can repeat on one day each month or on several days you pick (such as the 1st and the 16th), or use **Custom** for patterns such as a specific weekday or the last day of the month.

For the last Monday–Friday date of each month, choose **Custom → Last → Weekday (Mon–Fri)**. This skips weekends, but does not account for public holidays. If you sync devices, update them all before using this pattern.

## Only in Certain Months

A daily, weekly, or monthly repeat can skip part of the year. On desktop, open the repeat settings and check **Only in these months**. On iPhone, iPad, and Android, open the repeat settings of the task, choose **Daily**, **Weekly**, or **Monthly**, and turn on **Only in these months**. Then pick the months. For example, choose **Daily** with January for a task you do every day in January, or **Weekly** on Saturday with July for a summer chore. The month of the task's date is selected first. At least one month must stay chosen. To repeat in every month again, turn the option off.

Mindwtr skips the other months. A daily task limited to January that you complete on January 31 comes back on January 1 of the next year. **Ends** still stops the series on its date or after its count. A repeat cannot be limited to odd or even years yet, such as every day of January in 2027, 2029, and 2031.

Update every device before you use this option. Mindwtr 1.4.0 and older keep the months on most edits, but their monthly **Custom** dialog drops them, and if one of them completes the task, the next task repeats in every month.

## Short Months and the End of the Month

Monthly and yearly repeats remember the day of the month you originally set as an anchor. When a month is too short, the date moves to that month's last day, then returns to the anchor as soon as a longer month comes around.

- A task anchored on the 30th lands on February 28, then returns to the 30th in March.
- To repeat on the last day of every month, set the first date on the **31st** of any month. An anchor of 31 lands on each month's real last day: September 30, October 31, November 30, February 28.

The anchor comes from the date you set, so a task created for September 30 stays on the 30th — it does not jump to October 31. After-completion repeats compute each next date from the day you completed the task instead, so they have no fixed anchor.

## Fixed Schedule or After Completion

By default, Mindwtr keeps a fixed schedule. Use this for deadlines or commitments that should stay tied to the calendar.

Examples:

- Pay rent every month.
- Review finances on the first Saturday.
- Renew insurance every year.

Turn on **Repeat after completion** when the next task should be based on when you finish the current one.

Examples:

- Water plants 3 days after you last did it.
- Clean filters 2 weeks after completion.
- Follow up 1 month after the previous follow-up.

For a new task, set the date of the first time you want to do it, and leave the task open. You do not need to mark it Done to start the repeat. Mark it Done only when you have done it: Mindwtr counts the interval from that day. For example, a task that repeats every 60 days has its first date on January 17. If you complete it that day, the next one is on March 18. If you complete it on January 20, the next one is on March 21. If you complete it before its date, Mindwtr counts from that date, so the next one is still on March 18.

The start date is the day the task first appears. Mindwtr does not add the interval to it. If you have already done the task once, for example on November 18, right-click the complete button (long-press **Done** on mobile) and choose that day as the completion time. The next task then starts on January 17. A date without a time sends a notification only if you set a time under **Settings → Notifications → Date-only start reminders**.

On desktop, iPhone and iPad, the repeat settings also show a preview of the next date. With **Repeat after completion**, the preview shows the next date you would get if you completed the task today. Once the task's date has passed, this preview moves forward by one day every day. The date of the task itself does not move. From version 1.4.2, this preview says **If done today, next**.

When an after-completion repeat also picks weekdays or a day of the month, the next task lands on the first matching day in the last week (or month) of the interval. Completing "every 2 weeks on Sunday" on a Tuesday brings it back the Sunday after next, not the coming Sunday.

If you finished a task earlier but only mark it Done later, complete it with the actual time instead (right-click the complete button on desktop, or long-press **Done** in the mobile status menu), and the next occurrence is scheduled from when you finished.

## Skip One Occurrence

For a fixed-schedule recurring task with a start, due, or review date, open the task's menu and choose **Skip this occurrence**. Mindwtr archives that occurrence without marking it complete and creates the next scheduled task. If the series has reached its **Ends** limit, no new task is created. You can skip another missed date the same way.

**Repeat after completion** tasks cannot be skipped this way because their next date depends on when the current task is completed.

## Ending a Recurrence

Use **Ends** to control when the series stops:

| Setting | Meaning |
| --- | --- |
| **Never** | Keep creating the next task after each completion. |
| **On date** | Stop when the next occurrence would go past the selected date. |
| **After** | Stop after the selected number of occurrences. |

## Calendar Preview

Mindwtr keeps one active task for a recurring series. It creates the next real task when you complete the current one or skip a fixed-schedule occurrence.

Turn on **Show future occurrences in Calendar** when you want a planning preview of the series. The calendar paints every occurrence in the visible month, week, or schedule range — a daily task fills every visible day. These previews help you plan ahead, but they are not extra active tasks.

## What Happens When You Complete It

When you complete a recurring task, Mindwtr creates the next task with the same title, project, area, contexts, tags, notes, reminders, and other task details. By default, checklist items are reset for the next occurrence.

If the task has a due date, start date, or review date, Mindwtr advances those fields according to the recurrence rule. Date-only values stay date-only.

When both start and due dates are set, the repeat rule follows the due date and keeps the gap to the start date. For example, a weekday rule with a start one day before the deadline can produce a Sunday start for a Monday deadline. For a routine that should start on weekdays and has no deadline, use a start date without a due date.

Before v1.3.5, a fixed-schedule task with a start date and no due date advanced one interval after a late completion, even if the next date had already passed. From v1.3.5, completing it late skips missed occurrences while keeping the original cadence. A date-only start can fall on the day you completed it; a start with a time must be later than the completion time. **Skip this occurrence** still advances just one interval. Turn on **Repeat after completion** to base the next occurrence on when you finish: completing a daily task today schedules the next one for tomorrow. Neither mode automatically completes or discards an unfinished task at midnight. Start, due, and review dates keep their spacing when they move forward.

The next task stays out of Focus and Next actions until its date arrives. A future start date defers it as usual, and a recurring task without a start date is deferred until its next date (the earlier of its due and review dates). A next occurrence scheduled for a future day therefore stays out of those lists. Deferred occurrences remain visible in **Projects** and **Search**.

This rule applies to every recurring task from the moment it exists, not only to the next occurrence after a completion. A one-off task with a due date stays visible ahead of its deadline so you can work on it early, but a recurring task treats that same date as the day it should reappear — so two tasks with the same due date can behave differently in Focus when one of them repeats. To surface a recurring task before its date, give it a start date: it appears in Focus and Next actions from that day while keeping its deadline.

An ordinary recurring task with checklist items has **Reset checklist for the next occurrence**, enabled by default, in its checklist editor. Turn it off to carry checked and unchecked states into the next occurrence, including when you skip one. Changing this setting does not change the current checklist. Each occurrence gets an independent copy: later edits do not rewrite earlier or already-created occurrences. A fully checked checklist does not automatically complete an ordinary routine. List-mode tasks always reset. Use updated apps on every device and an updated self-hosted server: older versions can drop this preference or reset progress when creating the next occurrence.

## Related Pages

- [GTD Workflow in Mindwtr](/use/gtd-workflow)
- [Daily Review](/use/daily-review)
- [Calendar Integration](/use/calendar-integration)
