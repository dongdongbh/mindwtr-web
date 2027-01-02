# Docker Deployment

Mindwtr provides official Docker support for running:
- **mindwtr-app**: The desktop web/PWA build, served by Nginx.
- **mindwtr-cloud**: The lightweight sync server and task automation REST API.

These are available as Docker images and can be easily orchestrated using Docker Compose.

---

## Quick Start (Docker Compose)

You do not need to clone the repository. The official images are published on GHCR, and the `compose.yaml` file pulls them for you.

1. **Download the compose file**:
   ```bash
   curl -LO https://raw.githubusercontent.com/dongdongbh/Mindwtr/main/docker/compose.yaml
   ```

2. **Create a `.env` file next to it** (Docker Compose reads it automatically):
   ```dotenv
   MINDWTR_CLOUD_AUTH_TOKENS=your_token_here
   MINDWTR_CLOUD_CORS_ORIGIN=http://localhost:5173
   ```

   `MINDWTR_CLOUD_CORS_ORIGIN` must be the exact address you open the PWA at in your browser, including scheme and port. `http://localhost:5173` only works when the browser runs on the Docker host itself. From any other machine, use the host's address, for example `http://192.168.1.20:5173`. Only one origin can be set.

3. **Pull and start the services**:
   ```bash
   docker compose pull
   docker compose up -d
   ```

4. **Access the services**:
   - **PWA (Web App):** Open `http://localhost:5173` in your browser.
   - **Cloud liveness check:** Open `http://localhost:8787/health`.
   - **Cloud storage readiness:** Open `http://localhost:8787/ready`.
   - **Self-Hosted URL for local testing:** `http://localhost:8787`
   - **REST API Base URL:** `http://localhost:8787/v1`

`/health` only reports that the cloud server is answering HTTP requests. `/ready` also verifies that the configured data directory is writable, so it is the one to check when you want to know the server can store your data. Compose uses the image's built-in health check: current images check `/ready`, while older images check `/health`.

To build the images from source instead, clone the repository and run `docker compose -f docker/compose.yaml up --build -d` from its root. See [Building Manually](#building-manually) below.

This default compose file is HTTP-only and intended for local/private testing. Mindwtr desktop and mobile clients accept HTTP only for recognized local/private targets such as `localhost`, `127.0.0.1`, `10.x.x.x`, `172.16.x.x` through `172.31.x.x`, `192.168.x.x`, loopback/private IPv6 addresses, `*.local`, and `*.home.arpa`.

From v1.3.8, the Docker web app’s browser policy allows HTTP connections to the same hostname or IPv4 address on another port. For example, open `http://192.168.1.20:5173` and use `http://192.168.1.20:8787` as the Self-Hosted URL, with `MINDWTR_CLOUD_CORS_ORIGIN=http://192.168.1.20:5173`. Use the same address in both URLs: another LAN HTTP host is still blocked by the browser policy, even with **Allow insecure connections (HTTP)** enabled. For a separate cloud host, use HTTPS.

For public URLs, custom DNS names, VPN hostnames, Tailscale, ZeroTier, or any name that is not recognized as local/private, use HTTPS, or enable **Allow insecure connections (HTTP)** in the app's sync settings to accept that hostname over plain HTTP. Data then travels unencrypted, so only use it on a network you trust. On iOS the switch cannot lift Apple's own rule: iOS blocks plain HTTP to a full domain name, such as a Tailscale `*.ts.net` name, even with the switch on. Use HTTPS for those names on iPhone and iPad; with Tailscale, `tailscale serve` gives the server an HTTPS address.

---

## HTTPS Setup with Caddy

For public desktop or mobile sync, use the Caddy-backed compose file:

```bash
cp docker/.env.https.example docker/.env.https.local
```

Edit `docker/.env.https.local`:

```dotenv
MINDWTR_CLOUD_DOMAIN=mindwtr.example.com
MINDWTR_CLOUD_AUTH_TOKENS=your_long_random_token
MINDWTR_CLOUD_CORS_ORIGIN=https://mindwtr.example.com
MINDWTR_CADDYFILE=Caddyfile.https
```

Start the stack:

```bash
docker compose --env-file docker/.env.https.local -f docker/compose.https.yaml up -d
```

Check the server:

```bash
curl https://mindwtr.example.com/health
curl https://mindwtr.example.com/ready
```

In Mindwtr Settings -> Sync -> Self-Hosted, set the Self-Hosted URL to:

```text
https://mindwtr.example.com
```

Mindwtr will automatically append `/v1/data`.

### Public HTTPS

Use `Caddyfile.https` when `MINDWTR_CLOUD_DOMAIN` is a public DNS name that points to this Docker host. Ports 80 and 443 must be reachable for automatic certificate issuance. Caddy obtains the certificate, renews it, and reverse-proxies requests to `mindwtr-cloud`.

### LAN-only HTTPS

Use `Caddyfile.local-https` when the hostname only resolves on your home network:

```dotenv
MINDWTR_CLOUD_DOMAIN=mindwtr.home.arpa
MINDWTR_CLOUD_CORS_ORIGIN=https://mindwtr.home.arpa
MINDWTR_CADDYFILE=Caddyfile.local-https
```

This uses Caddy's internal certificate authority. Each client device must trust Caddy's local root certificate before Mindwtr will accept the HTTPS connection. Mindwtr 1.2.0 and later trusts user-installed certificate authorities on Android; iPhone and iPad users must also install and explicitly enable full trust for the root certificate. Public Let's Encrypt certificates remain the simplest option when the hostname can be reached publicly.

After the LAN-only stack starts, export Caddy's local root certificate:

```bash
docker compose --env-file docker/.env.https.local -f docker/compose.https.yaml cp caddy:/data/caddy/pki/authorities/local/root.crt ./mindwtr-caddy-root.crt
```

Install that certificate as a trusted root on each device that will sync to this hostname.

---

## Configuration

### Sync Token
The cloud server requires a token for authentication. You need to set this in the environment variables.

In `docker/compose.yaml` (or via environment variable), set:

```yaml
MINDWTR_CLOUD_AUTH_TOKENS=your_token_here
```

Use 20-512 characters: letters, numbers, or `. _ ~ + / = -`. A plain token cannot contain `@`, because the server reads the text after `@` as the key of an existing account. `openssl rand -hex 32` prints a token that always works. After you change the token, run `docker compose up -d`. A restart alone keeps the old value.

`MINDWTR_CLOUD_TOKEN` is still accepted for backward compatibility, but deprecated.

For a file-backed Docker secret, remove `MINDWTR_CLOUD_AUTH_TOKENS` from your `.env` file, put the token in a host file only its owner can read, and start Compose with the `docker/compose.secrets.yaml` overlay. `MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST` must be an absolute host path:

```bash
printf '%s\n' 'replace_with_a_token_at_least_20_characters_long' > /absolute/path/mindwtr-cloud-tokens
chmod 600 /absolute/path/mindwtr-cloud-tokens
MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST=/absolute/path/mindwtr-cloud-tokens \
  docker compose -f docker/compose.yaml -f docker/compose.secrets.yaml up -d
```

The overlay mounts that file read-only at `/run/secrets/mindwtr_cloud_tokens` and sets `MINDWTR_CLOUD_AUTH_TOKENS_FILE` for you, so the token bytes never reach the rendered Compose environment. Keep the host file at mode `0600`. The server still refuses to start when neither the inline setting nor a readable token file provides a valid token.

The same overlay works with the Caddy HTTPS stack. Remove the inline token from `docker/.env.https.local`, then run:

```bash
MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST=/absolute/path/mindwtr-cloud-tokens \
  docker compose --env-file docker/.env.https.local \
    -f docker/compose.https.yaml -f docker/compose.secrets.yaml up -d
```

**Generating a Token:**
You can generate a strong random token using:
```bash
cat /dev/urandom | LC_ALL=C tr -dc 'a-zA-Z0-9' | fold -w 50 | head -n 1
```

### Client Configuration
To connect your Mindwtr clients (Desktop or Mobile) to this self-hosted cloud:

1. Go to **Settings → Sync**.
2. Select **Self-Hosted** (or Cloud).
3. Set the **Self-Hosted URL** to your server's base endpoint:
   ```
   http://localhost:8787
   ```
   *Mindwtr will automatically append `/v1/data` to this URL.*
4. Enter the **same token** you configured in `MINDWTR_CLOUD_AUTH_TOKENS`.

For private LAN HTTP, use a local/private address such as `http://192.168.1.20:8787`. For public URLs, use the Caddy HTTPS setup above.

### Preseed the Web App's Sync Settings

A fresh browser opening the PWA can arrive with the Cloud URL already filled in, so people only enter their token:

- **Same domain (recommended):** when the app and the cloud API share one domain (the Caddy HTTPS setup does this), the web app detects the cloud on its own origin automatically. Nothing to configure.
- **Split domains:** set `MINDWTR_DEFAULT_CLOUD_URL` on the `mindwtr-app` container to the public cloud URL, for example in Kubernetes or any deployment where the app and API live on different hosts.

The value only prefills the setup form. It never overwrites a URL a browser already configured, and sync stays off until the person saves with their token.

### Restrict Who Can Open the Hosted Web App

The browser build stores task data locally in each browser. Mindwtr has no login screen of its own; the cloud API uses a bearer token on `/v1/*`. To restrict access to the hosted page, put HTTP Basic Auth on the proxy. Exclude `/v1/*`, `/health`, `/ready`, and `/sw.js` from Basic Auth so native clients, health checks, and service-worker updates keep working. With Caddy, generate a hash with `caddy hash-password` and use:

```
example.com {
	@ui not path /v1/* /health /ready /sw.js
	basic_auth @ui {
		alice <bcrypt hash>
	}
	@cloud path /v1/* /health /ready
	handle @cloud {
		reverse_proxy mindwtr-cloud:8787
	}
	handle {
		reverse_proxy mindwtr-app:5173
	}
}
```

Keep `/sw.js` publicly accessible and proxy it to `mindwtr-app`; the supported online-only option below needs this URL to return the worker script, not a 404. With nginx, enable `auth_basic` in `location /`, disable it for `location = /sw.js` and proxy that path to the app; keep `/v1/`, `/health`, and `/ready` free of proxy authentication and route them to the cloud server.

Keep `MINDWTR_CLOUD_AUTH_TOKENS` and `MINDWTR_CLOUD_CORS_ORIGIN` configured as above. Proxy authentication controls page downloads; it is not an app lock for task data already downloaded into a browser, including an installed PWA.

### Online-Only Mode Behind Basic Auth

In Firefox, an existing service worker can cause a `401` after a browser restart without showing a Basic Auth prompt. On Docker images that support this option, set the following in the `.env` beside the bundled `compose.yaml`, then recreate `mindwtr-app` with `docker compose up -d`:

```dotenv
MINDWTR_PWA_ENABLED=false
```

The default is `true`, which keeps normal PWA behavior. With `false`, the app serves an inert worker at the same `/sw.js` URL. It activates without intercepting requests, forcing a reload, or deleting storage. The browser's task database is retained, but the app shell can no longer load offline; a network connection is required to open the app.

An existing worker should update automatically, but this can take time. To recover immediately, use the browser's developer tools to unregister **only Mindwtr's service worker for this site**, close every Mindwtr tab and installed-PWA window for that site, then reopen it. **Do not clear site data**: that can delete locally stored tasks.

For older images without this option, one reporter tested a Caddy workaround that makes `/sw.js` publicly accessible but returns `404` for it, followed by the same manual unregister/close/reopen steps. This is a reported workaround for those images; with the supported option, serve `/sw.js` from the app instead.

### Dropbox Sync and the Docker PWA

The Docker `mindwtr-app` image serves the browser/PWA build. Native Dropbox OAuth sync is not available in this runtime because Dropbox connection is implemented by the native desktop and mobile apps. Adding `VITE_DROPBOX_APP_KEY` or `DROPBOX_APP_KEY` through `.env`, `env_file`, compose runtime environment, or a Docker build argument will not enable Dropbox in Docker.

For Docker-hosted sync, use the bundled self-hosted cloud server or WebDAV. If the self-hosted endpoint is behind Authelia or another interactive SSO proxy, configure the proxy to let the Mindwtr sync/API path use Mindwtr's bearer token directly; the mobile app cannot complete an Authelia browser login in front of `/v1/data`.

### Reminders in the Docker PWA

Task, start, due, and review reminders fire in the browser build too, as Web Notifications. Grant the site notification permission (Settings → Notifications) and keep a Mindwtr tab open: the browser build has no background service, so reminders are only delivered while a tab is running. A tab in the background has its timers throttled, so a reminder can arrive up to a minute late, and one reached while every tab was closed is skipped rather than delivered later. For reminders that survive a closed browser, use the desktop or mobile app.

### Task Automation API

The same `mindwtr-cloud` container also exposes the REST API for task automation. It uses the same base URL and the same bearer token as sync.

Common endpoints:

- `GET /v1/data` and `PUT /v1/data` for sync
- `GET /v1/tasks` and `POST /v1/tasks` for task listing and creation
- `GET /v1/projects` for projects
- `GET /v1/search?query=...` for task and project search

Example:

```bash
curl -X POST http://localhost:8787/v1/tasks \
  -H "Authorization: Bearer your_token_here" \
  -H "Content-Type: application/json" \
  -d '{"input":"Review PR @work /due:tomorrow"}'
```

### CORS Origin (Production)

The cloud server defaults to `http://localhost:5173` for CORS. For production, set:

```yaml
MINDWTR_CLOUD_CORS_ORIGIN=https://your-app-domain.example
```

---

## Data Persistence

To keep your cloud data safe across container restarts, you should mount a volume for the data directory.

In your `compose.yaml`:

```yaml
volumes:
  - ./data:/app/cloud_data
```

---

## Building Manually

If you prefer to build the images yourself without Compose:

**Build PWA:**
```bash
docker build -f docker/app/Dockerfile -t mindwtr-app .
```

**Build Cloud Server:**
```bash
docker build -f docker/cloud/Dockerfile -t mindwtr-cloud .
```

---

## GitHub Actions & GHCR

The project includes a GitHub Actions workflow that automatically builds and pushes images to the GitHub Container Registry (GHCR).

**Official Images:**
- `ghcr.io/dongdongbh/mindwtr-app:latest`
- `ghcr.io/dongdongbh/mindwtr-cloud:latest`

Both images are built for `linux/amd64` and `linux/arm64`. Each release also gets a tag with its version number. From version 1.4.1, the Cloud image `ghcr.io/dongdongbh/mindwtr-cloud:1.4.1` holds only the server. It takes about 190 MB on disk instead of 1.8 GB, and the download is about 61 MB instead of 386 MB. It also stops cleanly in less than a second when Docker stops it. Your Compose file, the port and the data folder stay the same.

Pre-release builds are available under the floating `beta` tag, which always points at the newest release (release candidate or stable), or pinned by version, e.g. `ghcr.io/dongdongbh/mindwtr-app:1.2.0-rc.1`. `latest` always stays on stable. See [Join the Beta Channels](/start/beta-channels) for the other platforms.

The `docker/compose.yaml` file is configured to use these images by default, making it easy to pull the latest version without building locally.

---

## Technical Notes

- **PWA Serving:** The web app uses client-side rendering. The Nginx container is configured with `try_files` to redirect all requests to `index.html`, preventing 404 errors on page refresh.
- **Base Image:** The build uses Bun at the version pinned in the Dockerfiles (`1.4.5` on `main`) and includes C++20 flags required for `better-sqlite3`.
