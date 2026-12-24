# MCP Server

Mindwtr provides an optional **MCP (Model Context Protocol)** server. This allows you to connect AI agents (like **Claude Desktop**, **Claude Code**, **OpenAI Codex**, or **Gemini CLI**) to your local Mindwtr database, the desktop Local API, or a self-hosted Mindwtr Cloud endpoint.

The standalone helper uses **stdio** by default.

> Implementation reference: [apps/mcp-server/README.md](https://github.com/dongdongbh/Mindwtr/blob/main/apps/mcp-server/README.md). If that README differs from the current server code or generated MCP tool schemas, the code and schemas are authoritative.

---

## App Binaries vs. MCP Helper

The standalone MCP helper remains available as [`mindwtr-mcp`](https://www.npmjs.com/package/mindwtr-mcp) and is listed in the public [MCP Registry](https://registry.modelcontextprotocol.io/).

[![npm](https://img.shields.io/npm/v/mindwtr-mcp?logo=npm&color=cb3837)](https://www.npmjs.com/package/mindwtr-mcp)

You do **not** need to run the whole app from source to use MCP. Use the normal desktop app binary for your tasks, then let your MCP client launch `mindwtr-mcp` with `npx`, or install it globally with npm. Point the helper at the desktop app's local `mindwtr.db`, or use the Local API backend below.

On desktop, the default database paths are listed under [Default Database Locations](#default-database-locations) below. Mobile binaries do not expose a local MCP server surface.

## Built-in desktop MCP

The desktop app includes an MCP server under **Settings → Integrations → Local MCP server (advanced)**. It runs inside the app and shares internal operations with the Local API. No Node, npm, Bun, or separate helper is needed, and the Local API switch can stay off. MCP is disabled and read-only by default.

Enable the server and keep Mindwtr running. Closing to the tray keeps it available; disabling MCP or quitting stops it. Clients must support authenticated Streamable HTTP. The default endpoint is:

```text
http://127.0.0.1:8722/mcp
```

The controls below add Codex configuration copying, a configurable port, and separate write permissions. Earlier releases use a fixed port and a single **Allow changes** switch.

### Connect Codex

Choose **Copy for Codex** and add the copied TOML to `~/.codex/config.toml`. If that file already contains `mcp_servers.mindwtr`, replace that entry rather than adding a duplicate. Preserve your other configuration. Mindwtr copies the text; it does not edit Codex's files.

The copied configuration has this shape, with your current endpoint and token:

```toml
[mcp_servers.mindwtr]
url = "http://127.0.0.1:8722/mcp"

[mcp_servers.mindwtr.http_headers]
Authorization = "Bearer <token from Mindwtr>"
```

Restart or reconnect your Codex client after changing its configuration. **Copy connection details** provides JSON for clients that use `mcpServers`; stdio-only clients still need the standalone helper.

### Permissions and port

**Allow task and project edits** enables creating, editing, completing, and restoring tasks, and creating or editing projects. Under **Advanced**, enable **Allow archiving** and **Allow deletion** separately if needed. Each permission is independent, and all start off on a new installation. Existing installations that enabled **Allow changes** retain their previous deletion permission; you can turn it off without disabling edits. Archiving requires an explicit new grant.

The built-in `mindwtr_archive_task` tool archives through the app's existing operation. It does not complete a task or generate its next recurrence. An update combining ordinary edits with archive/cancellation changes requires both permissions. Deletion is soft deletion. These settings apply to the built-in server, not the standalone helper or separate Local API.

**Advanced** also lets you choose a port from 1024 to 65535. Save it and copy updated connection details for your client. If another process occupies the port, choose a free port or resolve the conflict and use **Try again**. The server always binds to `127.0.0.1`.

Connected AI clients can read the data exposed by these tools and may send it to their provider. Keep the copied token private. Regenerating it disconnects existing clients, which need the new token.

This endpoint is for clients on the same computer. It does not provide remote ChatGPT access, a tunnel, or a hosted service. Mobile apps do not host it.

---

## Requirements

These requirements apply to the standalone helper.

- **Node.js 22+** for compiler-free installs: the SQLite dependency ships prebuilt binaries for Node 22 and newer. Node 20 still runs the server but installs need C++ build tools
- API-only installations can omit the optional SQLite addon with `--omit=optional`.
- **npm** or another Node package runner for the published `mindwtr-mcp` package
- A local Mindwtr database (`mindwtr.db`) for SQLite mode, a running desktop Local API and its bearer token for API mode, or a self-hosted Mindwtr Cloud URL and bearer token for Cloud mode
- **Bun** only if you are running the helper from the source tree

For **SQLite mode with npm 12**, approve the SQLite dependency's install script; otherwise a successful install can still fail at startup with a missing native binding. For `npx` or global installs, allow only `better-sqlite3`:

```bash
npx --allow-scripts=better-sqlite3 -y mindwtr-mcp --db "/path/to/mindwtr.db"
npm install -g --allow-scripts=better-sqlite3 mindwtr-mcp
```

In MCP client configurations using `npx`, add `"--allow-scripts=better-sqlite3"` before `"mindwtr-mcp"` in `args`. For an existing project-local install, run `npm install-scripts approve better-sqlite3`, then `npm rebuild better-sqlite3` from that project. Review the dependency before approving; do not enable all dependency scripts.

### Default Database Locations

- **Linux:** `~/.local/share/mindwtr/mindwtr.db`
- **Linux (Snap):** `~/snap/mindwtr/current/.local/share/mindwtr/mindwtr.db`
- **macOS:** `~/Library/Application Support/mindwtr/data/mindwtr.db`
- **Windows:** `%APPDATA%\mindwtr\data\mindwtr.db`

Additional macOS path for sandboxed builds:

- `~/Library/Containers/tech.dongdongbh.mindwtr/Data/Library/Application Support/mindwtr/data/mindwtr.db`

The macOS and Windows paths above are for v1.3.2 and later. Before v1.3.2 the database sat directly in the `mindwtr` folder, for example `%APPDATA%\mindwtr\mindwtr.db`. Linux did not change.

Desktop workspaces: when the desktop app has another workspace open, the server opens that workspace's database (`workspaces/<id>/mindwtr.db` inside the data folder) and reports its path on stderr. The server reads the open workspace when it starts, so restart it after you switch workspaces in the app.

You can override the local database location with:

- `--db /path/to/mindwtr.db`
- Environment variable: `MINDWTR_DB_PATH` or `MINDWTR_DB`

For self-hosted Cloud mode, use:

- `--cloud-url https://mindwtr.example.com` or `MINDWTR_MCP_CLOUD_URL`
- `--cloud-token <token>` or `MINDWTR_MCP_CLOUD_TOKEN`
- optional `--cloud-allow-insecure-http=true` for trusted private HTTP deployments

---

## Setup & Configuration

For the standalone helper, MCP clients run the server as a subprocess. You point them to **the command** and pass arguments.

Recommended install-free command for MCP clients:

```json
{
  "command": "npx",
  "args": [
    "-y",
    "mindwtr-mcp",
    "--db",
    "/path/to/mindwtr.db"
  ]
}
```

The package is read-only by default. Add `--write` only when you explicitly want an AI client to add, update, complete, or delete Mindwtr data. From MCP 1.1.17, `MINDWTR_MCP_WRITE=true` also enables writes. When both are set, the `--write` flag wins, so `--write=false` keeps the server read-only.

### Safe task writes (v1.3.8)

The built-in desktop MCP server and the standalone helper's **Local API mode** support:

- `mindwtr_get_task` returns a sibling `version` alongside `task`. Task creation and update responses also include it.
- `mindwtr_update_task` accepts optional `expectedVersion`. Pass the version from the read you used to prepare the edit. A mismatch returns `task_version_conflict`; read again and reconcile rather than retrying with a freshly fetched version automatically.
- `mindwtr_list_tasks` returns sibling `versions` keyed by task ID, with unchanged task objects. `mindwtr_complete_task` accepts optional `expectedVersion` in both desktop MCP and standalone Local API mode; the built-in desktop `mindwtr_archive_task` also accepts it. A mismatch leaves the task and recurring successors unchanged. Protected standalone completion uses a new `/v2` route and never falls back on older desktops.
- `mindwtr_add_task` accepts optional `idempotencyKey`. Reuse the same key and arguments after a lost response to obtain the original creation result without duplicating the task. Different input with that key returns `idempotency_conflict`.
- A genuinely unchanged task update leaves its revision and modification time unchanged.

Creation receipts last seven days, are scoped to the workspace and credential, and survive restarts. There is a limit of 10,000 unexpired receipts per workspace. A replay does not undo later edits or restore a deleted task. See [safe task writes](/power-users/local-api#safe-writes) for retention, capacity, and HTTP details.

These arguments are not supported by the helper's direct SQLite or Cloud modes. The helper uses versioned routes for protected Local API writes, so an older desktop version fails without silently performing an unprotected write. Without these optional arguments, writes retain their existing behavior; the helper never automatically retries a write.

### Desktop Local API mode

In Local API mode, the updated Bun API helper also supplies protected task writes and list versions. Keep tokens with their originating server and workspace; receipts are separate local records with the same seven-day retention and 10,000-live limit. Check the connected server’s capabilities.

> Requires mindwtr-mcp 1.1.11 or later.

Enable the desktop app's **Local API** in Settings and copy its bearer token. Keep the app and API running. This backend uses the app's REST endpoints and never opens a database or falls back to SQLite.

For an API-only installation, omit the optional native SQLite addon:

```bash
npm install -g --omit=optional mindwtr-mcp
```

Configure your MCP client to pass the token through its environment, rather than putting it in command-line arguments:

```json
{
  "command": "mindwtr-mcp",
  "args": ["--api-url", "http://127.0.0.1:3456"],
  "env": {
    "MINDWTR_MCP_API_TOKEN": "<token from desktop settings>"
  }
}
```

Use the port shown in Settings. `MINDWTR_MCP_API_URL` can replace `--api-url`. URLs must use literal `127.0.0.1` (the desktop Local API listens only there), with no credentials, path, query or fragment; redirects are refused. Do not combine API and Cloud/`--db` options. Existing database-path environment variables are ignored in API mode.

Writes remain disabled unless explicitly enabled with `--write` (or, from MCP 1.1.17, `MINDWTR_MCP_WRITE=true`). If the app is closed or the token is invalid, the helper returns an error. A timed-out write may have reached the app: inspect the task before retrying, as the helper does not retry writes automatically.

| MCP capability | Desktop Local API support |
| --- | --- |
| List/get tasks | Supported, including rich search operators, date filters, sorting and pagination |
| Create tasks | Explicit title and fields; `quickAdd` is unavailable |
| Update/complete/delete/restore tasks | Supported through the API's corresponding endpoints; terminal status changes cannot be submitted as ordinary edits |
| Reopen ordinary finished tasks | `mindwtr_reopen_task`; recurring terminal tasks require the app |
| List/get/create/update/delete projects | Supported for the API's basic project fields: title, color, status, Area and sequential behavior |
| List/create areas | Supported; `mindwtr_add_area` takes `name`, optional `color` and `icon` |
| List project sections and managed people | Supported: `mindwtr_list_sections` accepts `projectId` and `includeDeleted`; `mindwtr_list_people` accepts `includeDeleted` |
| Section/person single reads and writes, Area update/delete | Unavailable; these tools remain hidden in API mode |
| GTD availability `view` | Unavailable in this backend |
| Replacing attachment links | Unavailable because the API does not provide conditional attachment updates |

Other unsupported fields are rejected before a write. Desktop Local API mode uses the [recurring-completion limits](/power-users/local-api#endpoints): relative start offsets, weekday/month-day schedules, and stored RRULE strings require the app. This backend does not promise full SQLite/Cloud tool parity.

`--api-url` selects the helper's **data source**. `--http` instead selects how an MCP client connects **to the helper**; it can be used with any backend and has a separate authentication token.

### Self-hosted Cloud Mode

Use Cloud mode when you run your own Mindwtr Cloud server and want MCP tools without exposing a local SQLite file:

```bash
export MINDWTR_MCP_CLOUD_URL="https://mindwtr.example.com"
export MINDWTR_MCP_CLOUD_TOKEN="$MINDWTR_TOKEN"
npx -y mindwtr-mcp
```

Or use environment variables in an MCP client configuration:

```json
{
  "command": "npx",
  "args": ["-y", "mindwtr-mcp"],
  "env": {
    "MINDWTR_MCP_CLOUD_URL": "https://mindwtr.example.com",
    "MINDWTR_MCP_CLOUD_TOKEN": "your-token"
  }
}
```

Cloud mode reads the current `/v1/data` snapshot from your self-hosted Cloud server and exposes read tools for tasks, projects, sections, areas, and people. With `--write`, task, project, section, and area writes go through the Cloud server's per-resource [REST endpoints](../developers/cloud-api.md) (`POST /v1/tasks`, `PATCH /v1/tasks/:id`, and so on), so every edit gets the same validation and revision tracking as edits from your apps. Without `--write`, write tools return `read_only`. Person edits and restoring deleted tasks are not available in Cloud mode yet. Use the local database backend for those. From MCP 1.1.17, Cloud mode does not list these tools.

Updating link attachments through Cloud-backed MCP requires Mindwtr Cloud 1.2.8 or later. The helper uses conditional writes to preserve file attachments changed by another client and retries concurrent changes up to three attempts. If your server does not provide an entity `ETag`, upgrade it before updating links; the helper refuses the update without writing. Scalar-only edits and creating tasks or projects retain their existing behavior.

This is not the blocked hosted multi-tenant connector. You still run the Cloud server and the MCP helper yourself; Mindwtr is not operating a service that stores everyone's task data.

For a global install instead:

```bash
npm install -g mindwtr-mcp
mindwtr-mcp --db "/path/to/mindwtr.db"
```

### Key Arguments

- `--db "/path/to/mindwtr.db"`: Path to your SQLite database for local mode.
- `--write`: Enable write operations (add, update, complete, delete) in local or Cloud mode. **Without this flag, the server is read-only.** You can also set the environment variable `MINDWTR_MCP_WRITE=true`. When both are set, the flag wins.
- `--write=inbox`: From MCP 1.1.17, let the AI client add Inbox tasks and nothing else. `MINDWTR_MCP_WRITE=inbox` does the same. See [Inbox-only writes](#inbox-only-writes).
- `--cloud-url "https://mindwtr.example.com"`: Use a self-hosted Mindwtr Cloud endpoint instead of a local database.
- `--cloud-token "<token>"`: Bearer token for the self-hosted Cloud endpoint.
- `--cloud-allow-insecure-http=true`: Allow trusted private HTTP Cloud URLs when you intentionally run without HTTPS.
- `--debug`: From MCP 1.1.17, log each Cloud or Local API request and each tool call to stderr. `MINDWTR_MCP_DEBUG=1` does the same; the flag wins when both are set. These lines never contain tokens, task text, or tool arguments.

### 1. Claude Desktop

Add a server entry to your Claude Desktop configuration file.

- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "~/.local/share/mindwtr/mindwtr.db",
        "--write"
      ]
    }
  }
}
```

_Note: Replace the DB path with your actual local Mindwtr database path._

### 2. Claude Code (CLI)

You can add the server via the CLI:

```bash
claude mcp add mindwtr -- \
  npx -y mindwtr-mcp --db "/path/to/mindwtr.db" --write
```

### 3. OpenAI Codex (CLI / IDE Extension)

Codex reads MCP server configuration from `~/.codex/config.toml`. You can also use a project-scoped `.codex/config.toml` in a trusted project. The Codex CLI and IDE extension share this configuration.

**Command Line:**

```bash
codex mcp add mindwtr -- \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db"
```

Add `--write` only if you want Codex to mutate local Mindwtr data:

```bash
codex mcp add mindwtr -- \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db" --write
```

In the Codex TUI, run `/mcp` to confirm the server is active.

**Manual Config:**

```toml
[mcp_servers.mindwtr]
command = "npx"
args = [
  "-y",
  "mindwtr-mcp",
  "--db",
  "/path/to/mindwtr.db"
]
```

With write access:

```toml
[mcp_servers.mindwtr]
command = "npx"
args = [
  "-y",
  "mindwtr-mcp",
  "--db",
  "/path/to/mindwtr.db",
  "--write"
]
```

### 4. Gemini CLI

Gemini CLI uses `settings.json` (User: `~/.gemini/settings.json` or Project: `.gemini/settings.json`).

**Command Line:**

```bash
gemini mcp add mindwtr \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db" --write
```

**Manual Config:**

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "/path/to/mindwtr.db",
        "--write"
      ]
    }
  }
}
```

### 5. Gemini app (custom apps)

The Gemini web and mobile apps can connect to a remote MCP server by URL ("custom apps" at gemini.google.com). This works with `mindwtr-mcp` running in [HTTP mode](#remote-access-http): host it somewhere Google's servers can reach (a public HTTPS URL behind a reverse proxy; Gemini connects from Google's side, so `localhost` won't work), then add that URL as a custom app together with your bearer token. Google currently offers Gemini custom apps only to users in the United States (age 18+, English); see [Google's help page](https://support.google.com/gemini/answer/17209137).

### 6. Google Antigravity

Antigravity (Google's agentic IDE) reads local MCP servers from a JSON config file; there is no CLI command for adding one. Open the file from the agent side panel via **MCP Servers** -> **Manage MCP Servers** -> **View raw config**, or edit it directly:

- **Current releases:** `~/.gemini/config/mcp_config.json` (per-workspace: `.agents/mcp_config.json`)
- **Older releases:** `~/.gemini/antigravity/mcp_config.json` (Windows: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`)

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "C:\\Users\\YOUR_USERNAME\\AppData\\Roaming\\mindwtr\\data\\mindwtr.db",
        "--write"
      ]
    }
  }
}
```

Replace the path with your platform's local database path (Windows paths need doubled backslashes in JSON). Omit `--write` for read-only access. Restart Antigravity and check that `mindwtr` appears in its MCP server settings. Antigravity's local MCP config is separate from Gemini CLI's `settings.json` and from the Gemini app's custom apps.

---

## Remote access (HTTP)

> Requires a `mindwtr-mcp` release newer than 1.1.1 (or running from source).

By default the server speaks stdio. Pass `--http` to instead serve a streamable-HTTP MCP endpoint, so remote MCP clients can connect by URL. HTTP mode works with all three backends (local SQLite, desktop Local API, or self-hosted Cloud).

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"
mindwtr-mcp --http --db "/path/to/mindwtr.db"
```

Use the environment variables for secrets so they do not appear in process arguments. Generate a random token rather than choosing a memorable value. Authentication-failure responses can become `429`, but valid tokens still work and every request is checked; this is not a token-guessing lockout.

Flags (all have `MINDWTR_MCP_HTTP*` environment variable equivalents):

| Flag | Env var | Meaning |
| --- | --- | --- |
| `--http` | `MINDWTR_MCP_HTTP` | Enable HTTP mode. Also implied by any of the flags below. |
| `--http-token <token>` | `MINDWTR_MCP_HTTP_TOKEN` | **Required** whenever HTTP mode is on, at least 16 characters. Generate one with `openssl rand -hex 32`. The server refuses to start without it. |
| `--http-host <host>` | `MINDWTR_MCP_HTTP_HOST` | Bind address, default `127.0.0.1`. |
| `--http-port <port>` | `MINDWTR_MCP_HTTP_PORT` | Bind port, default `8722`. |

The desktop app's built-in MCP server also uses port `8722`. If it is on, pass another port with `--http-port`, for example `--http-port 8723`.

The MCP endpoint is `POST /mcp` and requires `Authorization: Bearer <token>` on every request. `GET /healthz` returns `200 ok` without auth for reverse-proxy health checks. Requests without a valid token get `401`; repeated authentication failures get `429` with a `Retry-After` header. Bodies over 1 MiB get `413`. In HTTP mode the server stays alive as long as it is listening (stdio is not connected), and `--write`/read-only behavior is unchanged.

There is no built-in TLS or rate limiting for authenticated requests. To expose the server beyond localhost, put a reverse proxy (Caddy, nginx) in front for HTTPS and give the resulting `https://` URL plus your token to the remote MCP client.

### Add a task by voice on your phone {#mobile-voice-capture}

Your computer can be off if both the standalone MCP helper and Mindwtr Cloud run on an always-on server. First sync Mindwtr on your phone with that same self-hosted Cloud account. A phone using only local storage, Dropbox, or WebDAV will not receive tasks from this setup.

On the server, set the Cloud URL and token as shown above. Generate a separate HTTP token once, keep it in the service environment, and start the helper with writes enabled.

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"
npx -y mindwtr-mcp --http --write
```

Point an HTTPS reverse proxy on port 443 at the helper on `127.0.0.1:8722`. In Claude’s connector settings, add your public URL (for example, `https://mcp.example.com/mcp`). Under **Request headers**, set `Authorization` to `Bearer <your MCP HTTP token>`. Keep the Cloud token on your server. [Claude MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

Enable the connector in Claude. Try asking by text first, then by voice: “Add ‘Buy coffee’ to my Mindwtr Inbox.” Approve the action if prompted, sync Mindwtr on your phone, and check Inbox. Anthropic documents connected tools in mobile voice mode. This specific Mindwtr voice workflow has not been tested end to end. [Claude Voice](https://support.claude.com/en/articles/11101966-use-voice-mode)

ChatGPT custom MCP setup is on the web and depends on your plan and workspace permissions. [ChatGPT MCP](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

---

## Containers (Docker / Podman)

The image `ghcr.io/dongdongbh/mindwtr-mcp:1.1.17` uses the MCP package version, independently of the app version. It supports API/Cloud backends only and contains no native SQLite addon. No data volume is needed; do not mount the desktop database. For the container network, use a reachable self-hosted Cloud endpoint.

The `latest` tag points to the newest stable image. Pin the version tag, as in the examples here, when you need a fixed version.

Set `MINDWTR_MCP_CLOUD_TOKEN` in the environment that launches your MCP client, then configure the client to launch this command. Replace `docker` with `podman` if preferred:

```bash
export MINDWTR_MCP_CLOUD_URL="https://mindwtr.example.com"

docker run --rm -i --read-only --cap-drop=ALL \
  --security-opt=no-new-privileges \
  -e MINDWTR_MCP_CLOUD_URL -e MINDWTR_MCP_CLOUD_TOKEN \
  ghcr.io/dongdongbh/mindwtr-mcp:1.1.17
```

Stdio is the default: keep `-i`, omit `-t`, and publish no port. Reads are enabled by default; append `--write` after the image only to enable changes. Use HTTPS for the Cloud URL. For a trusted internal HTTP endpoint, append `--cloud-allow-insecure-http=true`.

### Optional HTTP transport

For clients that connect by URL, use the existing HTTP mode with a separate incoming token:

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"

docker run --rm --read-only --cap-drop=ALL \
  --security-opt=no-new-privileges \
  -p 127.0.0.1:8722:8722 \
  -e MINDWTR_MCP_CLOUD_URL -e MINDWTR_MCP_CLOUD_TOKEN \
  -e MINDWTR_MCP_HTTP_TOKEN \
  ghcr.io/dongdongbh/mindwtr-mcp:1.1.17 \
  --http --http-host 0.0.0.0 --http-port 8722
```

Connect to `http://127.0.0.1:8722/mcp` with `Authorization: Bearer <MINDWTR_MCP_HTTP_TOKEN>`. The Cloud token authenticates outbound requests to your data backend; the HTTP token authenticates incoming MCP clients. The process binds all container interfaces, while the published host port stays on loopback. Use an HTTPS reverse proxy for remote access.

### ToolHive on Kubernetes

With an existing [ToolHive operator](https://github.com/stacklok/toolhive/blob/main/cmd/thv-operator/README.md), adapt the [Mindwtr MCPServer example](https://github.com/dongdongbh/Mindwtr/blob/main/docker/mcp/toolhive.yaml). It uses `transport: stdio`, `env` entries with `name`/`value`, and `secrets` entries with `name`/`key`/`targetEnvName`. Supply your Cloud token through a Kubernetes Secret. Mindwtr needs no separate operator or Helm chart.

### Logs and troubleshooting

These logs need MCP 1.1.17 or later. The server writes its logs to stderr, never to stdout, because stdout carries the MCP protocol. In a container, read them with `docker logs <container>` or `kubectl logs <pod>`. At startup the server writes one line with its version, backend, transport and whether writes are on. For Cloud and the Local API it shows only the URL origin (scheme, host and port), never the token.

Add `--debug` after the image name, or set `MINDWTR_MCP_DEBUG=1`, to also log each Cloud or Local API request (method, path, HTTP status or error type, duration) and each tool call (tool name, `ok` or the error code, duration). The logs never contain tokens, task text or tool arguments.

If the tools return no tasks but your apps show data, look for the warning `The Cloud server returned no data for this token`. Each token opens one account, and the server keeps each account's data apart. Use a token for the same account your apps sync with.

---

## Running Manually

You usually don't need to run this manually (the MCP client does it), but it's useful for testing.

### From npm

```bash
# Read-only
npx -y mindwtr-mcp --db "/path/to/mindwtr.db"

# With write access
npx -y mindwtr-mcp --db "/path/to/mindwtr.db" --write
```

### From Source (Bun)

```bash
# Read-only
bun run mindwtr:mcp -- --db "/path/to/mindwtr.db"

# With write access
bun run mindwtr:mcp -- --db "/path/to/mindwtr.db" --write
```

### Build & Run (Node)

```bash
# Build
bun run --filter mindwtr-mcp build

# Run
node apps/mcp-server/dist/cli.js --db "/path/to/mindwtr.db"
```

---

## Migration: tool rename (`mindwtr.*` → `mindwtr_*`)

Tool names now use underscore notation, such as `mindwtr_list_tasks`; older dot-notation names are no longer documented.

---

## Available Tools

When connected, the AI agent has access to these tools. By default the server is **read-only**; pass `--write` to enable any write tool.
Write access needs `--write` or, from MCP 1.1.17, `MINDWTR_MCP_WRITE=true`. There are no other aliases. From MCP 1.1.17, `--readonly=false` does not enable writes.

| Tool                    | Operation            | Requires `--write` |
| ----------------------- | -------------------- | ------------------ |
| `mindwtr_list_tasks`    | List tasks           | No                 |
| `mindwtr_list_projects` | List projects        | No                 |
| `mindwtr_get_project`   | Fetch one project    | No                 |
| `mindwtr_list_view_sections` | List view sections | No |
| `mindwtr_list_sections` | List sections        | No                 |
| `mindwtr_get_section`   | Fetch one section    | No                 |
| `mindwtr_list_areas`    | List areas           | No                 |
| `mindwtr_list_people`   | List people          | No                 |
| `mindwtr_get_person`    | Fetch one person     | No                 |
| `mindwtr_get_task`      | Fetch one task by ID | No                 |
| `mindwtr_get_review_summary` | Weekly review digest | No |
| `mindwtr_add_task`      | Create task          | Yes, or `--write=inbox` |
| `mindwtr_update_task`   | Update task          | Yes                |
| `mindwtr_complete_task` | Mark done            | Yes                |
| `mindwtr_reopen_task` | Reopen ordinary task (Local API mode) | Yes |
| `mindwtr_delete_task`   | Soft-delete task     | Yes                |
| `mindwtr_restore_task`  | Restore task         | Yes                |
| `mindwtr_add_project`   | Create project       | Yes                |
| `mindwtr_update_project`| Update project       | Yes                |
| `mindwtr_delete_project`| Soft-delete project  | Yes                |
| `mindwtr_add_section`   | Create section       | Yes                |
| `mindwtr_update_section`| Update section       | Yes                |
| `mindwtr_delete_section`| Soft-delete section  | Yes                |
| `mindwtr_add_area`      | Create area          | Yes                |
| `mindwtr_update_area`   | Update area          | Yes                |
| `mindwtr_delete_area`   | Soft-delete area     | Yes                |
| `mindwtr_add_person`    | Create person        | Yes                |
| `mindwtr_update_person` | Update person        | Yes                |
| `mindwtr_rename_person` | Rename person        | Yes                |
| `mindwtr_delete_person` | Soft-delete person   | Yes                |

### Inbox-only writes {#inbox-only-writes}

From MCP 1.1.17, start the server with `--write=inbox` or `MINDWTR_MCP_WRITE=inbox` when an AI client should only capture tasks for you to process later.

- The server lists the read tools and `mindwtr_add_task` only. It refuses every other write tool.
- `mindwtr_add_task` accepts `title`, `dueDate`, `startTime`, `reviewAt`, `recurrence`, `contexts`, `tags`, `description`, `priority`, `energyLevel`, `assignedTo`, `timeEstimate`, `attachments`, `taskMode`, `relativeStartOffset`, `checklist`, `textDirection`, `location`, and the reminder fields. Local API mode also accepts `idempotencyKey`.
- The server refuses a call with `status`, `projectId`, `sectionId`, `areaId`, `viewSectionIds`, `cancelledAt`, `isFocusedToday`, or `quickAdd` and writes nothing.
- The task always gets the status `inbox`.

This works the same with the local database, the Local API, and Cloud. The backend token still has full write access, so keep it private. `--readonly` turns the option off.

### Read Tools

- **`mindwtr_list_tasks`**: List tasks with filters (status, project, date range, search, `isFocusedToday` for today's focus, `view` for GTD availability).
- **`mindwtr_list_projects`**: List all projects.
- **`mindwtr_get_project`**: Get details of a specific project by ID.
- **`mindwtr_list_sections`**: List project sections, optionally filtered by project.
- **`mindwtr_get_section`**: Get details of a specific section by ID.
- **`mindwtr_list_areas`**: List all areas.
- **`mindwtr_list_people`**: List managed people records.
- **`mindwtr_get_person`**: Get details of a specific person by ID.
- **`mindwtr_get_task`**: Get details of a specific task by ID.
- **`mindwtr_get_review_summary`**: From MCP 1.1.17, get a weekly review digest: tasks completed this week, overdue tasks, Waiting For tasks unchanged for more than 14 days, active projects with no next action or waiting task, and start and due dates from today through the next 6 days. `limit` caps the items per list (1 to 1000, default 200).

### Write Tools (Requires `--write`)

Write tools work against both the local database and a self-hosted Cloud backend, with two Cloud-mode exceptions: person write tools and `mindwtr_restore_task` return a clear error in Cloud mode because the Cloud API has no endpoints for them yet. From MCP 1.1.17, Cloud mode does not list these tools.

mindwtr-mcp allows an existing network-share link to be kept or renamed when updating a task or project. Keep its URI exactly unchanged and reuse its attachment ID, or omit the ID to match by URI. The link must still be live on that same item. MCP continues to reject new network-share links, changed network-share URIs, and restoration of deleted network-share links.

- **`mindwtr_add_task`**: Create a new task. Supports natural language `quickAdd` (e.g., "Buy milk @errands /due:tomorrow"). Link attachments can be attached with `attachments`.
- **`mindwtr_update_task`**: Update an existing task, including scheduling fields like `dueDate`, `startTime`, `reviewAt`, and `isFocusedToday` (supports clearing fields with `null`). `attachments` sets the link attachments: the list you pass is the complete set of links, links you leave out are removed, file attachments are never touched, and `null` clears every link.
- **`mindwtr_complete_task`**: Mark a task as done.
- **`mindwtr_reopen_task`**: Reopen an ordinary done or archived task (Local API and built-in desktop MCP; recurring terminal tasks require the app).
- **`mindwtr_delete_task`**: Soft-delete a task.
- **`mindwtr_restore_task`**: Restore a soft-deleted task.
- **`mindwtr_add_project`**: Create a new project, including optional `startDate`, `dueDate`, and `reviewAt`. It also accepts link attachments through `attachments`.
- **`mindwtr_update_project`**: Update a project, including optional `startDate`, `dueDate`, and `reviewAt`. Link attachments in `attachments` follow the same complete-list rule as when updating a task.
- **`mindwtr_delete_project`**: Soft-delete a project.
- **`mindwtr_add_section`**: Create a section inside a project.
- **`mindwtr_update_section`**: Update a project section.
- **`mindwtr_delete_section`**: Soft-delete a project section. Tasks in that section are kept and moved to no section by core.
- **`mindwtr_add_area`**: Create a new area.
- **`mindwtr_update_area`**: Update an area.
- **`mindwtr_delete_area`**: Soft-delete an area.
- **`mindwtr_add_person`**: Create a managed person for assignees and waiting-for tasks.
- **`mindwtr_update_person`**: Update managed person metadata.
- **`mindwtr_rename_person`**: Rename a managed person and optionally update exact task assignments.
- **`mindwtr_delete_person`**: Soft-delete a managed person without clearing task assignments.

Schema note:
- Task write tools cover `dueDate`, `startTime`, and `reviewAt` (on update).
- Project write tools cover both `dueDate` and `reviewAt`.
- Person write tools cover `name`, `note`, `referenceLink`, and optional assignment updates on rename.
- For the exact canonical inputs, use [apps/mcp-server/README.md](https://github.com/dongdongbh/Mindwtr/blob/main/apps/mcp-server/README.md).

## Permission Matrix

Use this matrix when deciding whether to run the server in read-only mode or with `--write`.

| Tool                    | Data Access          | Mutation Type       | Read-only Mode | `--write` Mode |
| ----------------------- | -------------------- | ------------------- | -------------- | -------------- |
| `mindwtr_list_tasks`    | Task rows (filtered) | None                | Allowed        | Allowed        |
| `mindwtr_list_projects` | Project rows         | None                | Allowed        | Allowed        |
| `mindwtr_get_project`   | Single project by ID | None                | Allowed        | Allowed        |
| `mindwtr_list_view_sections` | View-section definitions | None | Allowed | Allowed |
| `mindwtr_list_sections` | Section rows         | None                | Allowed        | Allowed        |
| `mindwtr_get_section`   | Single section by ID | None                | Allowed        | Allowed        |
| `mindwtr_list_areas`    | Area rows            | None                | Allowed        | Allowed        |
| `mindwtr_list_people`   | Person rows          | None                | Allowed        | Allowed        |
| `mindwtr_get_person`    | Single person by ID  | None                | Allowed        | Allowed        |
| `mindwtr_get_task`      | Single task by ID    | None                | Allowed        | Allowed        |
| `mindwtr_get_review_summary` | Tasks and projects | None | Allowed | Allowed |
| `mindwtr_add_task`      | Task table           | Insert              | Denied         | Allowed        |
| `mindwtr_update_task`   | Task table           | Update              | Denied         | Allowed        |
| `mindwtr_complete_task` | Task table           | Update status       | Denied         | Allowed        |
| `mindwtr_reopen_task`   | Task table (Local API / desktop MCP) | Reopen status | Denied | Allowed |
| `mindwtr_delete_task`   | Task table           | Soft-delete         | Denied         | Allowed        |
| `mindwtr_restore_task`  | Task table           | Restore soft-delete | Denied         | Allowed        |
| `mindwtr_add_project`   | Project table        | Insert              | Denied         | Allowed        |
| `mindwtr_update_project`| Project table        | Update              | Denied         | Allowed        |
| `mindwtr_delete_project`| Project table        | Soft-delete         | Denied         | Allowed        |
| `mindwtr_add_section`   | Section table        | Insert              | Denied         | Allowed        |
| `mindwtr_update_section`| Section table        | Update              | Denied         | Allowed        |
| `mindwtr_delete_section`| Section table        | Soft-delete         | Denied         | Allowed        |
| `mindwtr_add_area`      | Area table           | Insert              | Denied         | Allowed        |
| `mindwtr_update_area`   | Area table           | Update              | Denied         | Allowed        |
| `mindwtr_delete_area`   | Area table           | Soft-delete         | Denied         | Allowed        |
| `mindwtr_add_person`    | People table         | Insert              | Denied         | Allowed        |
| `mindwtr_update_person` | People table         | Update              | Denied         | Allowed        |
| `mindwtr_rename_person` | People table/tasks   | Rename/update refs  | Denied         | Allowed        |
| `mindwtr_delete_person` | People table         | Soft-delete         | Denied         | Allowed        |

Practical guidance:

- Default to read-only for exploration and reporting.
- Enable `--write` only for backends you trust the AI client to edit: a local database or your own Cloud server.
- For agent workflows, prefer explicit confirmation before delete/complete operations.

## Advanced Usage Examples

### 1) Guided Weekly Review

1. `mindwtr_get_review_summary` for the weekly digest (MCP 1.1.17 and later).
2. `mindwtr_list_tasks` with `status: "waiting"` and `status: "someday"`.
3. Summarize stalled items by project.
4. For selected items, call `mindwtr_update_task` to set `reviewAt`.

### 2) Inbox Triage Session

1. `mindwtr_list_tasks` with `status: "inbox"` and `sortBy: "createdAt"`.
2. For each task, classify with `mindwtr_update_task` (`next`, `waiting`, `reference`, etc.).
3. Add missing metadata (project, contexts, tags) in a second pass.

### 3) Safe Bulk Close Pattern

For potentially destructive automation:

1. Run read phase: list candidate IDs only.
2. Present confirmation summary (count + titles).
3. Execute writes (`complete_task` / `delete_task`) only after explicit user approval.
4. Keep IDs for rollback via `restore_task`.

### 4) Quick Capture with Natural Language

Use `mindwtr_add_task` + `quickAdd`:

```json
{
  "quickAdd": "Follow up with Alex +Hiring @work #ops /due:tomorrow 10am"
}
```

Use this for rapid capture flows where parsing commands is more efficient than setting each field manually.

A task added with a start date and no `status` goes to `next`, as in the app. An explicit status, in `status` or as a token such as `/inbox`, is kept. A due date or review date alone keeps the task in `inbox`.

---

## Tool Reference

All tools return JSON in the `content.text` field. Parse the JSON to get the actual payload.

## Operational Limits

These limits are useful when wiring Mindwtr into agent workflows:

- `mindwtr_list_tasks` defaults to `limit: 200` and caps `limit` at `500`.
- Task titles are capped at `500` characters for MCP task creation/update validation.
- Quick-add inputs are capped at `2000` characters for MCP task creation, matching the cloud task API quick-add limit.
- The SQLite layer uses a `busy_timeout` of 5 seconds, so a locked database should fail instead of hanging indefinitely.

If you need more than 500 tasks, page with `limit` + `offset` instead of expecting one unbounded response.

### `mindwtr_list_tasks`

**Input fields**

- `status`: `inbox | next | waiting | someday | reference | done | archived | all`
- `projectId`: string
- `includeDeleted`: boolean
- `limit`: number
- `offset`: number
- `search`: string
- `dueDateFrom`: ISO date or datetime string (compared by calendar date)
- `dueDateTo`: ISO date or datetime string (compared by calendar date)
- `isFocusedToday`: boolean
- `view`: `available | deferred | blocked` — GTD availability. `available` = actionable right now (a next action, or a task whose review date has come due, in an active project, past any start date, and not waiting behind an earlier step of a sequential project). `deferred` = the start date is still in the future. `blocked` = an earlier step in a sequential project holds the slot.
- `sortBy`: `updatedAt | createdAt | dueDate | title | priority`
- `sortOrder`: `asc | desc`

**Example**

```json
{
  "status": "next",
  "limit": 20,
  "offset": 0,
  "sortBy": "updatedAt",
  "sortOrder": "desc"
}
```

**Response**

```json
{
  "tasks": [
    {
      "id": "task-uuid",
      "title": "Follow up with design",
      "status": "next",
      "updatedAt": "2026-01-25T03:45:57.246Z"
    }
  ]
}
```

### `mindwtr_list_projects`

**Input fields**

- none

**Response**

```json
{
  "projects": [
    {
      "id": "project-uuid",
      "title": "Mindwtr",
      "status": "active"
    }
  ]
}
```

### `mindwtr_get_project`

**Input fields**

- `id`: string (project UUID)
- `includeDeleted`: boolean (optional)

**Example**

```json
{ "id": "project-uuid" }
```

### `mindwtr_list_view_sections`

MCP 1.1.13 does not include this support; use a build containing [the #1439 fix](https://github.com/dongdongbh/Mindwtr/issues/1439).

Read the section IDs and names used by Someday, Waiting and Focus. Available in local database and Cloud modes, including read-only mode; hidden in Local API mode. This returns only section definitions, not all settings. `mindwtr_list_sections` continues to list project sections.

Optional input: `view` (`someday`, `waiting` or `focus`); omit it to list all three views. Rows are ordered using the app’s section order.

Task and project create/update tools accept `viewSectionIds`, for example `{"someday":"section-uuid"}`. This assigns a section without changing status. Updates replace the whole map: include other assignments you want to keep. Omitting the field preserves it; `{}` or `null` clears it on update. Local API mode supports task assignments, but rejects project assignments and cannot list view-section definitions.

```json
{ "view": "someday" }
```

```json
{
  "viewSections": [
    { "view": "someday", "id": "section-uuid", "title": "Ideas", "order": 0 }
  ]
}
```

### `mindwtr_list_sections`

**Input fields**

- `projectId`: string (optional)
- `includeDeleted`: boolean (optional)

**Response**

```json
{
  "sections": [
    {
      "id": "section-uuid",
      "projectId": "project-uuid",
      "title": "Planning"
    }
  ]
}
```

### `mindwtr_get_section`

**Input fields**

- `id`: string (section UUID)
- `includeDeleted`: boolean (optional)

**Example**

```json
{ "id": "section-uuid" }
```

### `mindwtr_list_areas`

**Input fields**

- none

**Response**

```json
{
  "areas": [
    {
      "id": "area-uuid",
      "name": "Work"
    }
  ]
}
```

### `mindwtr_list_people`

**Input fields**

- `includeDeleted`: boolean (optional)

**Response**

```json
{
  "people": [
    {
      "id": "person-uuid",
      "name": "Alex"
    }
  ]
}
```

### `mindwtr_get_person`

**Input fields**

- `id`: string (person UUID)
- `includeDeleted`: boolean (optional)

**Example**

```json
{ "id": "person-uuid" }
```

### `mindwtr_get_task`

**Input fields**

- `id`: string (task UUID)
- `includeDeleted`: boolean (optional)

**Example**

```json
{ "id": "task-uuid" }
```

### `mindwtr_add_task` (write)

**Input fields**

- `title`: string (required if `quickAdd` omitted)
- `quickAdd`: string (required if `title` omitted)
- `status`: `inbox | next | waiting | someday | reference | done | archived`
- `projectId`: string
- `sectionId`: string
- `dueDate`: ISO string
- `startTime`: ISO string
- `recurrence`: recurrence object or RFC 5545 RRULE string
- `contexts`: string[]
- `tags`: string[]
- `description`: string
- `priority`: `low | medium | high | urgent`
- `energyLevel`: `low | medium | high`
- `assignedTo`: string
- `timeEstimate`: `5min | 10min | 15min | 30min | 1hr | 2hr | 3hr | 4hr | 4hr+`
- Additional writable fields: `areaId`, `reviewAt`, `cancelledAt`, `taskMode`, `relativeStartOffset`, `showFutureRecurrence`, `pushCount`, `checklist`, `textDirection`, `location`, `isFocusedToday`, `timeSpentMinutes`, `suppressMindwtrReminders`, `reminderPolicy` (`inherit | send | skip | start | due`), `repeatReminderMinutes`, `dueReminderLeadMinutes`, `startReminderLeadMinutes`, `viewSectionIds`, `attachments`

**Example**

```json
{
  "quickAdd": "Send invoice +Acme /due:tomorrow 9am #finance"
}
```

### `mindwtr_update_task` (write)

**Input fields**

- `id`: string (task UUID)
- `title`, `status`, `projectId`, `sectionId`, `areaId`, `dueDate`, `startTime`, `cancelledAt`, `contexts`, `tags`, `description`, `priority`, `energyLevel`, `assignedTo`, `timeEstimate`, `reviewAt`, `taskMode`, `relativeStartOffset`, `showFutureRecurrence`, `pushCount`, `checklist`, `textDirection`, `location`, `isFocusedToday`, `timeSpentMinutes`, `suppressMindwtrReminders`, `reminderPolicy` (`inherit | send | skip | start | due`), `repeatReminderMinutes`, `dueReminderLeadMinutes`, `startReminderLeadMinutes`, `order`, `boardOrder`, `focusOrder`, `viewSectionIds`, `attachments`
- `recurrence`: recurrence object, RFC 5545 RRULE string, or `null` to clear it

**Notes**

- Use `null` to clear nullable fields. This applies to task fields such as `projectId`, `dueDate`, `startTime`, `contexts`, and `tags`; project fields such as `areaId`, `startDate`, `dueDate`, `reviewAt`, and `supportNotes`; section `description`; area `color` and `icon`; and person `note` and `referenceLink`.

**Example**

```json
{
  "id": "task-uuid",
  "status": "waiting",
  "reviewAt": "2026-01-27T09:00:00.000Z"
}
```

### `mindwtr_complete_task` (write)

**Input fields**

- `id`: string (task UUID)

### `mindwtr_reopen_task` (write)

Available in built-in desktop MCP and standalone Local API mode. Input: `id` (required), `status` (optional: `inbox`, `next`, `waiting`, `someday`; default `next`), and `expectedVersion` (optional). Reopens ordinary done/archived tasks; it refuses terminal recurrence metadata. An archived parent and eligible archive-owned sections reactivate atomically, while other finished tasks stay finished. It does not restore Trash. Old servers fail without a PATCH fallback. See [Local API lifecycle rules](/power-users/local-api#safe-writes).

### `mindwtr_delete_task` (write)

**Input fields**

- `id`: string (task UUID)

### `mindwtr_restore_task` (write)

**Input fields**

- `id`: string (task UUID)

### `mindwtr_add_project` (write)

**Input fields**

- `title`: string
- `color`: string (optional)
- `colorOverride`: `#RRGGBB` hex string or `null` to follow the Area color (optional; SQLite and Cloud modes)
- `status`: `active | someday | waiting | archived` (optional)
- `areaId`: string or `null`
- `isSequential`: boolean (optional)
- `isFocused`: boolean (optional)
- `startDate`: ISO string or `null`
- `dueDate`: ISO string or `null`
- `reviewAt`: ISO string or `null`
- `supportNotes`: string or `null`
- `viewSectionIds`: `{ "someday": "section-uuid" }`

### `mindwtr_update_project` (write)

**Input fields**

- `id`: string (project UUID)
- `title`, `color`, `colorOverride`, `status`, `areaId`, `isSequential`, `isFocused`, `startDate`, `dueDate`, `reviewAt`, `supportNotes`, `viewSectionIds`, `attachments`

### `mindwtr_delete_project` (write)

**Input fields**

- `id`: string (project UUID)

### `mindwtr_add_section` (write)

**Input fields**

- `projectId`: string
- `title`: string
- `description`: string or `null` (optional)
- `order`: number (optional)
- `isCollapsed`: boolean (optional)

### `mindwtr_update_section` (write)

**Input fields**

- `id`: string (section UUID)
- `title`, `description`, `order`, `isCollapsed`

### `mindwtr_delete_section` (write)

**Input fields**

- `id`: string (section UUID)

### `mindwtr_add_area` (write)

**Input fields**

- `name`: string
- `color`: string (optional)
- `icon`: string (optional)

### `mindwtr_update_area` (write)

**Input fields**

- `id`: string (area UUID)
- `name`, `color`, `icon`

### `mindwtr_delete_area` (write)

**Input fields**

- `id`: string (area UUID)

### `mindwtr_add_person` (write)

**Input fields**

- `name`: string
- `note`: string or `null` (optional)
- `referenceLink`: string or `null` (optional)

### `mindwtr_update_person` (write)

**Input fields**

- `id`: string (person UUID)
- `name`, `note`, `referenceLink`

### `mindwtr_rename_person` (write)

**Input fields**

- `id`: string (person UUID)
- `name`: string
- `updateTasks`: boolean (optional)

### `mindwtr_delete_person` (write)

**Input fields**

- `id`: string (person UUID)

---

## Output Format Notes

- Tool outputs are JSON strings, not structured MCP values. Your client should parse `content[0].text`.
- Task/project IDs are UUIDs from the local SQLite database.
- Dates are ISO 8601 strings (UTC).

---

## Safety & Notes

- **Concurrency (local SQLite mode):** The server uses SQLite WAL mode and retries transient lock conflicts by rerunning the write against current data. Retry from the client only if those attempts are exhausted.
- **Shared Logic:** Write operations use the shared `@mindwtr/core` library to ensure business rules are enforced.
- **Keep-Alive:** In stdio mode, the server stays alive while stdin is open. In HTTP mode, it stays alive while the listener is running.

## `cancelledAt`

`cancelledAt` is an optional ISO timestamp with a timezone on Task and Project. Setting it archives the commitment without marking it completed. A cancelled task has no `completedAt` and generates no next recurring occurrence. A project cancellation preserves completed steps and cancels its remaining actions. Upgrade every writer before using this field with sync. See [Cancelling a commitment](/use/gtd-workflow#cancelling-a-commitment).

The add/update task and project tools accept this field. For example, call `mindwtr_update_task` with the task `id` and `cancelledAt`. Reactivate with an explicit active status. `cancelledAt: null` alone clears the outcome marker without reactivating the item.

## Troubleshooting

- **"Command not found"**: Use `npx -y mindwtr-mcp` in MCP client configs, or install the package globally with `npm install -g mindwtr-mcp`.
- **Client Connection Issues**: Ensure you are NOT using `bun run` as the command in your MCP client config, as it may output extra text. Prefer `npx -y mindwtr-mcp`; for source checkouts, run `bun` directly on the source file or `node` on the built file.
