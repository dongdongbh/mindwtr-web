# Weekly Review

The Weekly Review is the **secret weapon** of GTD. It keeps your system trusted and current.

> "If you don't have a Weekly Review discipline, you simply won't trust your system past a couple of days." — David Allen

Between reviews, your lists and reality drift apart: work finishes, priorities move, new commitments arrive. The Weekly Review is where you close that gap, and it is what lets you stop rescanning everything in your head. Done well, it leaves you knowing both what to do next and what you can safely ignore.

---

## Why Weekly Review?

Without regular review:
- Lists get stale
- Trust erodes
- Captured items pile up
- Projects stall
- Stress returns

With weekly review:
- System stays current
- Mind stays clear
- Nothing falls through cracks
- You engage with confidence

---

## When to Review

**Schedule:** Same time, same day each week
**Popular times:**
- Friday afternoon (end the work week clean)
- Saturday/Sunday morning (start fresh)

**Duration:** 30-90 minutes

> **Tip:** You can set a recurring reminder for your Weekly Review in **Settings → Notifications**. Use this to protect your review time.

---

## The Mindwtr Review Wizard

Mindwtr provides a guided weekly review. Access it from:
- **Desktop:** Weekly Review in sidebar
- **Mobile:** Review tab or drawer

### Step 1: Process Inbox

**Goal:** Inbox Zero

Review each inbox item:
1. Is it actionable?
2. What's the next action?
3. Clarify and organize

**In Mindwtr:**
- See your inbox count
- Process items using the clarify workflow
- Use the **Process Inbox** action from the review step, then return to the review when the inbox is clear
- If your inbox is empty but your head is not, use **Mind Sweep** from the review to capture loose thoughts before moving on
- Mobile weekly review also shows a Mind Sweep nudge in the review flow, so you can start a guided capture pass before leaving the Get Clear step
- Empty the inbox completely

### Step 2: Stale Items

**Catch what's drifting:**
- Next actions and waiting-for items untouched for 14+ days
- Active projects with no recent activity

**In Mindwtr:**
- The review surfaces these for you, with no review dates required
- Items you deferred on purpose don't count as stale: a task or project with a future review date (or a task with a future start date) is left alone until that date arrives
- Update, complete, or let each one go (move to Someday, archive, or delete)
- Tap a stale project to see its tasks: edit them in place, add a task, or open the project
- The step is skipped when nothing has gone stale
- If AI review is enabled, AI suggestions appear in this step (see below)

From v1.3.8, a Next task waiting behind an earlier step in a sequential project or section is excluded from ordinary inactivity warnings. Waiting For items and stale projects still have their own checks. Calendar and deadline visibility, and explicit review dates, are unchanged. Staleness still measures time since the last edit: an old task may appear as stale as soon as it reaches the front of its sequence.

### Step 3: Review Calendar

**Look back 14 days:**
- Did you miss anything?
- Any completed appointments need follow-up?
- Capture new actions that arose

**Look ahead 14 days:**
- What's coming up?
- What preparation is needed?
- Capture any new tasks

**In Mindwtr:**
- Review the Calendar view
- Check past and upcoming events
- Add any needed actions

### Step 4: Waiting For

**Review delegated items:**
- Review one person at a time from **Settings -> Manage -> People**: their task count opens Global Search on that person (see [Areas and People](/use/areas-people))
- Have you received what you're waiting for?
- Do you need to send a reminder?
- Update notes with latest status

**In Mindwtr:**
- View all waiting tasks
- Follow up on stale items
- Move completed items to Done
- Waiting For follows the task's review date; if none is valid, it uses the task's start date. A future date keeps it in the collapsed "Not due yet" group until that date arrives. An explicit review date that has arrived allows follow-up even before the task starts. Tasks with neither date remain available for follow-up; if everything is deferred, the step is skipped

### Step 5: Review Projects

**For each active project:**
- Does it have at least one next action?
- Is it still relevant?
- Has it been completed?

**In Mindwtr:**
- See projects with/without next actions
- Add next actions where missing. The Add task prompt accepts the full [quick-add syntax](/use/desktop#quick-add-syntax) (`@context`, `#tag`, `%person`, `/waiting`, `/due:` …), and **Save & edit** creates the task and opens it in the editor without leaving the review
- Complete a project without leaving the review. On mobile, expand its card and choose **Complete**. If unfinished tasks remain, a confirmation explains that they will be completed too.
- Open a project from its card to edit the project itself. On desktop and in the web app, the project page then shows **Back to weekly review**, which reopens the review at the same step. Reopening the review later also continues at the same step

From v1.3.8, project review shows current steps first and puts blocked Next tasks under a collapsed **Later in sequence** group. Expand it to inspect or edit the plan in sequence order. Project summaries reflect the current steps: a Waiting head shows Waiting; a future-start head can show Scheduled. The main Review page offers the same disclosure, while its **Due for review** view keeps tasks whose explicit review date has arrived visible. Expanding a group changes no task status, order, dates, or project membership.

### Step 6: Someday/Maybe

**Review incubated items:**
- Do you want to activate any?
- Should any be deleted?
- Are any still relevant?

**In Mindwtr:**
- Browse Someday/Maybe list
- Promote items to Next Actions
- Archive or delete stale items
- Items with a future review date wait in a collapsed "Not due yet" group until their date arrives

Expand a Someday section to review its tasks and projects together. Projects appear even before you add a task. You can leave either in Someday when you move on.

### Complete

**You're ready for the week ahead:**
- All inboxes empty
- Calendar reviewed
- Projects have next actions
- Lists are current

The recap runs from your configured start of the current week through today. Expand Details to see the titles of completed tasks and the count for each project. Switch to Area to see the same completions grouped by Area. If the Time estimate field is on, it also counts how many of those completed tasks carried an estimate and totals their estimates, and with Time spent on it adds the time tracked on those same tasks, which is time recorded against them rather than time you put in during the week. When nothing was completed, the look-back is left out.

The final screen shows a short summary of where the system stands: whether your Inbox is empty, whether every active project has a next action, and how many Waiting For items have sat untouched for more than two weeks. Each line reflects the same rules the review steps use, and lines with nothing to report stay hidden.

---

## Optional AI Review

If enabled, Mindwtr can analyze the stale items from Step 2 and suggest:
- Move to Someday/Maybe
- Archive
- Break down
- Keep

You always choose which suggestions to apply.

---

## Detailed Review Checklist

### Get Clear

- [ ] Collect loose papers and materials
- [ ] Process physical inbox
- [ ] Process email inbox
- [ ] Process notes and voicemails
- [ ] Empty your head (capture any lingering thoughts)

### Get Current

- [ ] Review action lists (mark completed, add new)
- [ ] Review previous calendar (capture follow-ups)
- [ ] Review upcoming calendar (prepare, capture actions)
- [ ] Review waiting-for list (follow up, update)
- [ ] Review projects (ensure each has next action)
- [ ] Review someday/maybe (activate or delete)

### Get Creative

- [ ] Review goals and vision ([note prompts](/start/faq#how-do-gtd-horizons-map-to-mindwtr)); choose a separate recurring review if a monthly or longer cadence suits you better
- [ ] Any new ideas or initiatives?
- [ ] What would make next week great?

---

## Splitting the Review

If 90 minutes feels too long, split into two sessions:

### Session 1: Get Clear (Friday, 45-60 min)
- Collect everything
- Process inboxes to zero

### Session 2: Get Current & Creative (Weekend, 45-60 min)
- Review all lists
- Update projects
- Look ahead

---

## Tips for Consistent Reviews

### Environment

- Same time each week
- Same location
- Minimize distractions
- Consider background music

### Make It Ritual

- Start with tea or coffee
- Use a checklist
- Celebrate completion

### When You Skip

If you miss a week:
- Don't beat yourself up
- Do a shorter review to catch up
- Get back on schedule

---

## Common Review Mistakes

1. **Skipping the review**: Systems fail quickly without it
2. **Just scanning lists**: Actually process and update
3. **Rushing through**: Give it proper time
4. **Not capturing**: Write down new items discovered
5. **Ignoring stuck items**: Address or delete stale tasks

---

## See Also

- [GTD Overview](/use/gtd-overview)
- [GTD Workflow in Mindwtr](/use/gtd-workflow)

## Share a reflection

At the final Weekly Review step, choose **Share my reflection** to preview a card with the date and an optional note of up to 140 characters. Choose Reflection, Minimal, or Ripple to suit your note. Sharing is optional and does not finish the review for you. Nothing is pulled from your tasks or projects; the note is cleared when you close the preview.

On desktop, save the PNG or copy it when image clipboard access is available. On mobile, use the system share sheet to send or save the image using an available destination. Check the preview before sharing.

The image, official Mindwtr icon, and QR code are generated on your device without a network request. Every card includes a QR code pointing to [Mindwtr downloads](https://mindwtr.app/get?ref=share) for all platforms. You can create the image offline; opening the download page later requires an internet connection and a reachable website.
