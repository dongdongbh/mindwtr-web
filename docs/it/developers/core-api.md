# Core API

Documentazione dell’API del pacchetto `@mindwtr/core`.

---

## Installazione

Il pacchetto core viene importato direttamente dall’app per computer, dal server cloud e dal server MCP. Dalla `1.4.0`, le app native per iOS (`apps/ios-native`) e Android (`apps/android-native`) includono `@mindwtr/core` in `core-host.js` e lo chiamano attraverso il contratto con l’host nativo, dentro JavaScriptCore e QuickJS (la vecchia app congelata `1.3.x` in `apps/mobile` lo importava direttamente da React Native):

```typescript
import { 
    useTaskStore, 
    setStorageAdapter,
    parseQuickAdd,
    mergeAppData 
} from '@mindwtr/core';
```

---

## Tipi

Gli esempi qui sotto mostrano i campi usati più spesso e non sono completi. Importa i tipi esportati da `@mindwtr/core`, oppure usa `packages/core/src/types.ts` come definizione di riferimento.

### Task

```typescript
type RelativeStartOffsetUnit = 'minute' | 'hour' | 'day' | 'week';

interface RelativeStartOffset {
    amount: number;                  // Offset <= 0, e.g. -3 days before due; 0 = on the due date
    unit: RelativeStartOffsetUnit;
}

interface Task {
    id: string;                    // UUID
    title: string;                 // Task title
    status: TaskStatus;            // Current status
    taskMode?: 'task' | 'list';    // 'list' = checklist-first task
    priority?: TaskPriority;       // 'low' | 'medium' | 'high' | 'urgent'
    energyLevel?: TaskEnergyLevel; // 'low' | 'medium' | 'high'
    assignedTo?: string;           // Waiting-for person
    startTime?: string;            // ISO date string
    relativeStartOffset?: RelativeStartOffset; // Recomputes startTime from dueDate
    dueDate?: string;              // ISO date string
    recurrence?: Recurrence | RecurrenceRule;
    showFutureRecurrence?: boolean; // Calendar-only preview of the next recurring occurrence
    tags: string[];                // e.g., ['#focused']
    contexts: string[];            // e.g., ['@home', '@work']
    checklist?: ChecklistItem[];   // Sub-items
    description?: string;          // Notes
    attachments?: Attachment[];    // Files/Links
    location?: string;             // Physical location
    projectId?: string;            // Parent project ID
    sectionId?: string;            // Parent section ID
    areaId?: string;               // Parent area ID (optional direct grouping)
    isFocusedToday?: boolean;      // Today's priority
    pushCount?: number;            // Number of times due date was pushed later
    repeatReminderMinutes?: number; // Due-time repeat reminder preset: 5, 10, 15, 30, or 60
    textDirection?: 'auto' | 'ltr' | 'rtl';
    timeEstimate?: TimeEstimate;   // Presets through '4hr+', or `custom:${number}` minutes
    reviewAt?: string;             // Tickler date
    completedAt?: string;          // When completed
    rev?: number;                  // Monotonic revision counter for sync
    revBy?: string;                // Device ID that issued `rev`
    createdAt: string;             // Creation timestamp
    updatedAt: string;             // Last update timestamp
    deletedAt?: string;            // Soft-delete timestamp
    purgedAt?: string;             // Permanently deleted (tombstone only)
    order?: number;                // Manual ordering within a project
    orderNum?: number;             // Legacy alias accepted from older payloads
}
```

### TaskStatus

```typescript
type TaskStatus = 
    | 'inbox' 
    | 'next' 
    | 'waiting' 
    | 'someday' 
    | 'reference'
    | 'done' 
    | 'archived';
```

### Recurrence

```typescript
type RecurrenceRule = 'daily' | 'weekly' | 'monthly' | 'yearly';
type RecurrenceStrategy = 'strict' | 'fluid';
type RecurrenceWeekday = 'MO' | 'TU' | 'WE' | 'TH' | 'FR' | 'SA' | 'SU';
type RecurrenceByDay = RecurrenceWeekday | `${'1' | '2' | '3' | '4' | '-1'}${RecurrenceWeekday}`;

interface Recurrence {
    rule: RecurrenceRule;
    seriesId?: string;                   // Stable recurring-series identity
    strategy?: RecurrenceStrategy;      // Defaults to 'strict'
    byDay?: RecurrenceByDay[];          // Weekly/monthly weekday pattern
    count?: number;                     // Total occurrences in the series, including the current task
    until?: string;                     // ISO date/datetime when the series should stop
    completedOccurrences?: number;      // Internal counter used to preserve COUNT across generated tasks
    rrule?: string;                     // Optional RFC 5545 fragment
}
```

- `strategy: 'strict'` mantiene il ritmo previsto ancorato al calendario.
- `strategy: 'fluid'` significa «ripeti dopo il completamento».
- `count` ferma la serie quando è stato creato il numero totale di occorrenze.
- `until` ferma la serie quando la prossima attività generata cadrebbe dopo la data e ora indicate.
- `completedOccurrences` è un metadato interno, sicuro per la sincronizzazione; i client devono conservarlo quando rileggono e riscrivono gli oggetti di ripetizione.
- I client devono conservare anche `seriesId` e gli eventuali metadati di ancoraggio quando rileggono e riscrivono gli oggetti di ripetizione.
- `showFutureRecurrence` appartiene all’attività, non all’oggetto di ripetizione. Chiede al Calendario di mostrare la prossima occorrenza, solo per pianificare; i client devono conservare questo booleano quando rileggono e riscrivono le attività.

### Project

```typescript
interface Project {
    id: string;
    title: string;
    status: 'active' | 'someday' | 'waiting' | 'archived';
    color: string;                 // Hex color code
    areaId?: string;               // Parent Area ID
    tagIds: string[];              // Associated tags
    order: number;                 // Sort order within area
    isSequential?: boolean;        // Show only first task in Next Actions
    isFocused?: boolean;           // Priority project (max 5)
    supportNotes?: string;         // Planning notes
    attachments?: Attachment[];    // Files/Links
    reviewAt?: string;             // Tickler date
    rev?: number;                  // Monotonic revision counter for sync
    revBy?: string;                // Device ID that issued `rev`
    createdAt: string;
    updatedAt: string;
    deletedAt?: string;
}
```

### Section

```typescript
interface Section {
    id: string;
    projectId: string;
    title: string;
    description?: string;
    order: number;                 // Sort order within project
    isCollapsed?: boolean;         // UI collapsed state
    rev?: number;                  // Monotonic revision counter for sync
    revBy?: string;                // Device ID that issued `rev`
    createdAt: string;
    updatedAt: string;
    deletedAt?: string;            // Soft-delete timestamp
}
```

### Area

```typescript
interface Area {
    id: string;
    name: string;
    color?: string;
    icon?: string;
    order: number;
    rev?: number;
    revBy?: string;
    createdAt: string;
    updatedAt: string;
    deletedAt?: string;            // Soft-delete tombstone for sync
}
```

### Person

```typescript
interface Person {
    id: string;
    name: string;
    note?: string;
    referenceLink?: string;
    rev?: number;                  // Monotonic revision counter for sync
    revBy?: string;                // Device ID that issued `rev`
    createdAt: string;
    updatedAt: string;
    deletedAt?: string;            // Soft-delete tombstone for sync
}
```

### Attachment

```typescript
interface Attachment {
    id: string;
    kind: 'file' | 'link';
    title: string;
    uri: string;
    mimeType?: string;
    size?: number;
    createdAt: string;
    updatedAt: string;
    deletedAt?: string;
}
```

### AppData

```typescript
interface AppData {
    tasks: Task[];
    projects: Project[];
    sections: Section[];
    areas: Area[];
    people?: Person[];
    settings: {
        theme?: 'light' | 'dark' | 'system';
        language?: 'en' | 'vi' | 'zh' | 'zh-Hant' | 'es' | 'hi' | 'ar' | 'de' | 'ru' | 'ja' | 'fr' | 'pt' | 'pl' | 'ko' | 'cs' | 'it' | 'tr' | 'nl' | 'fa' | 'sv' | 'hu' | 'uk' | 'system';
        weekStart?: 'system' | 'monday' | 'sunday' | 'saturday'; // absent or 'system' = follow the device locale
        dateFormat?: string;
        timeFormat?: string;
        filters?: { areaId?: string };
        syncPreferences?: SettingsSyncPreferences;
        attachments?: {
            lastCleanupAt?: string;
            pendingRemoteDeletes?: PendingRemoteAttachmentDelete[];
        };
        externalCalendars?: ExternalCalendarSubscription[];
        calendar?: { viewMode?: 'month' | 'day' | 'week' | 'schedule' };
        gtd?: {
            defaultScheduleTime?: string;
            inboxProcessing?: InboxProcessingSettings;
            weeklyReview?: { includeContextStep?: boolean };
            dailyReview?: { includeFocusStep?: boolean };
            pomodoro?: PomodoroSettings;
        };
        ai?: {
            enabled?: boolean;
            provider?: 'gemini' | 'openai' | 'anthropic' | 'openai-compatible';
            model?: string;
            reasoningEffort?: 'low' | 'medium' | 'high';
            speechToText?: SpeechToTextSettings;
        };
    };
}
```

Il valore `'openai-compatible'` di `ai.provider` resta sul dispositivo che l’ha scelto. Le impostazioni sincronizzate e i backup riportano invece `'openai'`, e ogni dispositivo mantiene la sua scelta tra OpenAI ufficiale e Compatibile con OpenAI.

---

## Store

### useTaskStore

Hook dello store Zustand per accedere a stato e azioni nelle viste React (computer e web, più la vecchia app congelata React Native `1.3.x`). Le app native per iOS e Android usano lo stesso store attraverso semplici interrogazioni e comandi del contratto con l’host.

```typescript
import { useTaskStore } from '@mindwtr/core';

function MyComponent() {
    const { tasks, projects, addTask, updateTask } = useTaskStore();
    // ...
}
```

### Stato dello store

| Proprietà   | Tipo                  | Descrizione                     |
| ----------- | --------------------- | ------------------------------- |
| `tasks`     | `Task[]`              | Tutte le attività visibili (non eliminate) |
| `projects`  | `Project[]`           | Tutti i progetti visibili       |
| `areas`     | `Area[]`              | Tutti gli ambiti                |
| `people`    | `Person[]`            | Tutte le persone gestite visibili |
| `settings`  | `AppData['settings']` | Impostazioni dell’app           |
| `isLoading` | `boolean`             | Stato di caricamento            |
| `error`     | `string \| null`      | Messaggio di errore             |

### Azioni dello store

La maggior parte delle azioni dello store che modificano i dati restituisce un risultato strutturato, invece di lanciare un’eccezione, per i normali errori di validazione:

```typescript
type StoreActionResult = {
    success: boolean;
    error?: string;
    id?: string;
};
```

#### Operazioni sulle attività

```typescript
// Create
addTask(title: string, initialProps?: Partial<Task>): Promise<StoreActionResult>;

// Update
updateTask(id: string, updates: Partial<Task>): Promise<StoreActionResult>;

// Move
moveTask(id: string, newStatus: TaskStatus): Promise<StoreActionResult>;

// Delete (Soft)
deleteTask(id: string): Promise<StoreActionResult>;

// Restore
restoreTask(id: string): Promise<StoreActionResult>;

// Duplicate
duplicateTask(id: string, asNextAction?: boolean): Promise<StoreActionResult>;

// Reset Checklist
resetTaskChecklist(id: string): Promise<StoreActionResult>;

// Batch Operations
batchUpdateTasks(updates: Array<{ id: string; updates: Partial<Task> }>): Promise<StoreActionResult>;
batchMoveTasks(ids: string[], newStatus: TaskStatus): Promise<StoreActionResult>;
batchDeleteTasks(ids: string[]): Promise<StoreActionResult>;
```

#### Operazioni sui progetti

```typescript
// Create
addProject(title: string, color: string, initialProps?: Partial<Project>): Promise<Project | null>;

// Update
updateProject(id: string, updates: Partial<Project>): Promise<StoreActionResult>;

// Delete
deleteProject(id: string): Promise<StoreActionResult>;

// Restore
restoreProject(id: string): Promise<StoreActionResult>;

// Toggle Focus
toggleProjectFocus(id: string): Promise<void>;

// Reorder
reorderProjects(orderedIds: string[], areaId?: string): Promise<void>;
reorderProjectTasks(projectId: string, orderedIds: string[], sectionId?: string | null): Promise<void>;
```

#### Operazioni sugli ambiti

```typescript
// Create
addArea(name: string, initialProps?: Partial<Area>): Promise<Area | null>;

// Update
updateArea(id: string, updates: Partial<Area>): Promise<StoreActionResult>;

// Delete (soft, detaches linked projects/tasks)
deleteArea(id: string): Promise<StoreActionResult>;

// Restore (restores the area tombstone only)
restoreArea(id: string): Promise<StoreActionResult>;

// Reorder
reorderAreas(orderedIds: string[]): Promise<void>;
```

L’eliminazione e il ripristino degli ambiti evitano di proposito le tracce di eliminazione a cascata. Eliminare un ambito toglie `areaId` e `areaTitle` dai progetti collegati e toglie i valori `areaId` diretti delle attività; sezioni e attività dei progetti restano attaccate ai loro progetti. Ripristinare un ambito non riassegna i figli che erano stati staccati mentre era eliminato.

#### Operazioni sulle persone

```typescript
// Create
addPerson(name: string, initialProps?: Partial<Person>): Promise<Person | null>;

// Update metadata
updatePerson(id: string, updates: Partial<Person>): Promise<StoreActionResult>;

// Rename and optionally update exact task assignments
renamePerson(id: string, name: string, options?: { updateTasks?: boolean }): Promise<StoreActionResult>;

// Delete (soft, does not clear task assignments)
deletePerson(id: string): Promise<StoreActionResult>;
```

#### Operazioni sulle sezioni

```typescript
// Create
addSection(projectId: string, title: string, initialProps?: Partial<Section>): Promise<Section | null>;

// Update
updateSection(id: string, updates: Partial<Section>): Promise<StoreActionResult>;

// Delete
deleteSection(id: string): Promise<StoreActionResult>;
```

#### Operazioni sui tag

```typescript
// Delete (from all tasks and projects)
deleteTag(tagId: string): Promise<void>;
```

#### Operazioni sui dati

```typescript
// Load
fetchData(): Promise<void>;

// Settings
updateSettings(updates: Partial<AppData['settings']>): Promise<void>;
```

---

## Adattatore di archiviazione

### setStorageAdapter

Configura il backend di archiviazione.

```typescript
import { setStorageAdapter } from '@mindwtr/core';

// Must be called before using the store
setStorageAdapter(myStorageAdapter);
```

### Interfaccia StorageAdapter

```typescript
interface StorageAdapter {
    getData: () => Promise<AppData>;
    saveData: (data: AppData) => Promise<void>;
    saveTask?: (task: Task, snapshot?: AppData) => Promise<void>;
    queryTasks?: (options: TaskQueryOptions) => Promise<Task[]>;
    searchAll?: (query: string) => Promise<SearchResults>;
}
```

---

## Interprete della cattura rapida

### parseQuickAdd

Interpreta il testo di un’attività scritto in linguaggio naturale.

```typescript
import { parseQuickAdd } from '@mindwtr/core';

const result: QuickAddResult = parseQuickAdd(input, projects, now, areas, options);
```

### Sintassi comune

| Token        | Esempio            | Risultato                   |
| ------------ | ------------------ | --------------------------- |
| `@context`   | `@home`            | `contexts: ['@home']`       |
| `#tag`       | `#focused`         | `tags: ['#focused']`        |
| `+Project`   | `+HomeReno`        | `projectId: 'matching-id'`  |
| `!Area`      | `!Work`            | `areaId: 'matching-id'`     |
| `/area:<name>` | `/area:Personal` | `areaId: 'matching-id'`     |
| `%Person`    | `%Jim` o `%"Jim Smith"` | `assignedTo: 'Jim'` (i nomi noti corrispondono anche senza virgolette su più parole, tramite `knownPeople`) |
| `/due:date`  | `/due:friday`      | `dueDate: 'ISO string'`     |
| `/energy:<level>` | `/energy:high` | `energyLevel: 'high'` (supporta `low`, `medium`, `high`) |
| `/priority:<level>` | `/priority:high` | `priority: 'high'` (supporta `low`, `medium`, `high`, `urgent`) |
| `/estimate:<duration>` | `/estimate:45m` | `timeEstimate: 'custom:45'` |
| `/note:text` | `/note:remember X` | `description: 'remember X'` |
| `/status`    | `/next`            | `status: 'next'` (supporta `/inbox`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`) |

---

## Sincronizzazione

### performSyncCycle

Esegue un ciclo completo di sincronizzazione (lettura locale -> lettura remota -> unione -> riscrittura).

```typescript
import { performSyncCycle } from '@mindwtr/core';

const result = await performSyncCycle({
    readLocal: () => Promise<AppData>,
    readRemote: () => Promise<AppData | null>,
    writeLocal: (data) => Promise<void>,
    writeRemote: (data) => Promise<void>
});
```

### mergeAppData

Unisce due oggetti AppData con la regola Last-Write-Wins (vince l’ultima scrittura).

```typescript
import { mergeAppData } from '@mindwtr/core';

const merged = mergeAppData(localData: AppData, remoteData: AppData);
```

---

## Internazionalizzazione

### loadTranslations

Carica le stringhe tradotte di una lingua. I dizionari si caricano quando servono, quindi `getTranslationsSync` restituisce le stringhe inglesi finché quella lingua non è stata caricata almeno una volta.

```typescript
import { loadTranslations, getTranslationsSync } from '@mindwtr/core';

const zh = await loadTranslations('zh');
zh['nav.inbox'];                         // '收集箱'
getTranslationsSync('zh')['nav.inbox'];  // '收集箱' once loaded
```

---

## Vedi anche

- [Architettura](/it/developers/architecture)
- [Guida per sviluppatori](/it/developers/developer-guide)
- [Contribuire (guida del repository)](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
