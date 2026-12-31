# Docker 部署

Mindwtr 为运行以下服务提供官方 Docker 支持：
- **mindwtr-app**：由 Nginx 提供服务的桌面 Web/PWA 构建。
- **mindwtr-cloud**：轻量级同步服务器和任务自动化 REST API。

它们均以 Docker 镜像形式提供，并可使用 Docker Compose 轻松编排。

---

## 快速开始（Docker Compose）

你不需要克隆仓库。官方镜像已发布到 GHCR，`compose.yaml` 会自动为你拉取。

1. **下载 compose 文件**：
   ```bash
   curl -LO https://raw.githubusercontent.com/dongdongbh/Mindwtr/main/docker/compose.yaml
   ```

2. **在旁边创建 `.env` 文件**（Docker Compose 会自动读取）：
   ```dotenv
   MINDWTR_CLOUD_AUTH_TOKENS=your_token_here
   MINDWTR_CLOUD_CORS_ORIGIN=http://localhost:5173
   ```

   `MINDWTR_CLOUD_CORS_ORIGIN` 必须与你在浏览器中打开 PWA 的地址完全一致，包括协议和端口。`http://localhost:5173` 仅在浏览器运行于 Docker 主机上时有效，从其他设备访问时请填写主机地址，例如 `http://192.168.1.20:5173`。只能设置一个来源。

3. **拉取并启动服务**：
   ```bash
   docker compose pull
   docker compose up -d
   ```

4. **访问服务**：
   - **PWA（Web 应用）**：在浏览器中打开 `http://localhost:5173`。
   - **云端存活检查**：打开 `http://localhost:8787/health`。
   - **云端存储就绪检查**：打开 `http://localhost:8787/ready`。
   - **用于本地测试的自托管 URL：**`http://localhost:8787`
   - **REST API 基础 URL：**`http://localhost:8787/v1`

`/health` 只说明云端服务器能够响应 HTTP 请求。`/ready` 还会检查配置的数据目录是否可写，因此想确认服务器能否真正保存数据时应查看它。Compose 使用镜像内置的健康检查：当前镜像检查 `/ready`，旧版镜像检查 `/health`。

如果你想从源码构建镜像，请克隆仓库并在其根目录运行 `docker compose -f docker/compose.yaml up --build -d`。参见下方的[手动构建](#手动构建)。

这个默认 compose 文件仅使用 HTTP，适用于本地/私有测试。Mindwtr 桌面端和移动端客户端仅会为已识别的本地/私有目标接受 HTTP，例如 `localhost`、`127.0.0.1`、`10.x.x.x`、`172.16.x.x` 至 `172.31.x.x`、`192.168.x.x`、环回/私有 IPv6 地址、`*.local` 和 `*.home.arpa`。

从 v1.3.8 起，Docker 网页应用的浏览器策略允许通过 HTTP 连接到同一主机名或 IPv4 地址上的其他端口。例如，打开 `http://192.168.1.20:5173`，将自托管 URL 设为 `http://192.168.1.20:8787`，并设置 `MINDWTR_CLOUD_CORS_ORIGIN=http://192.168.1.20:5173`。两个 URL 必须使用相同地址：即使开启**允许不安全连接（HTTP）**，浏览器策略仍会阻止其他局域网 HTTP 主机。云端位于其他主机时，请使用 HTTPS。

对于公共 URL、自定义 DNS 名称、VPN 主机名、Tailscale、ZeroTier，或任何未被识别为本地/私有的名称，请使用 HTTPS，或在应用的同步设置中开启**允许不安全连接（HTTP）**，以便通过明文 HTTP 接受该主机名。开启后数据将以未加密方式传输，请仅在可信网络中使用。在 iOS 上，此开关无法解除 Apple 自身的规则：即使开启开关，iOS 也会阻止以明文 HTTP 访问完整域名（例如 Tailscale 的 `*.ts.net` 名称）。在 iPhone 和 iPad 上请对这类名称使用 HTTPS；使用 Tailscale 时，`tailscale serve` 可为服务器提供 HTTPS 地址。

---

## 使用 Caddy 设置 HTTPS

对于公共桌面端或移动端同步，请使用由 Caddy 支持的 compose 文件：

```bash
cp docker/.env.https.example docker/.env.https.local
```

编辑 `docker/.env.https.local`：

```dotenv
MINDWTR_CLOUD_DOMAIN=mindwtr.example.com
MINDWTR_CLOUD_AUTH_TOKENS=your_long_random_token
MINDWTR_CLOUD_CORS_ORIGIN=https://mindwtr.example.com
MINDWTR_CADDYFILE=Caddyfile.https
```

启动服务栈：

```bash
docker compose --env-file docker/.env.https.local -f docker/compose.https.yaml up -d
```

检查服务器：

```bash
curl https://mindwtr.example.com/health
curl https://mindwtr.example.com/ready
```

在 Mindwtr 的“设置 -> 同步 -> 自托管”中，将自托管 URL 设为：

```text
https://mindwtr.example.com
```

Mindwtr 会自动附加 `/v1/data`。

### 公共 HTTPS

当 `MINDWTR_CLOUD_DOMAIN` 是指向这台 Docker 主机的公共 DNS 名称时，请使用 `Caddyfile.https`。端口 80 和 443 必须可访问，以便自动签发证书。Caddy 会获取并续订证书，并将请求反向代理至 `mindwtr-cloud`。

### 仅限局域网的 HTTPS

当主机名仅能在家庭网络中解析时，请使用 `Caddyfile.local-https`：

```dotenv
MINDWTR_CLOUD_DOMAIN=mindwtr.home.arpa
MINDWTR_CLOUD_CORS_ORIGIN=https://mindwtr.home.arpa
MINDWTR_CADDYFILE=Caddyfile.local-https
```

这会使用 Caddy 的内部证书颁发机构。每台客户端设备都必须信任 Caddy 的本地根证书，Mindwtr 才会接受 HTTPS 连接。Mindwtr 1.2.0 及更高版本在 Android 上信任用户安装的证书颁发机构；iPhone 和 iPad 还需要安装根证书并明确启用完全信任。若主机名可从公网访问，公共 Let's Encrypt 证书仍是最简单的选择。

仅限局域网的服务栈启动后，导出 Caddy 的本地根证书：

```bash
docker compose --env-file docker/.env.https.local -f docker/compose.https.yaml cp caddy:/data/caddy/pki/authorities/local/root.crt ./mindwtr-caddy-root.crt
```

在每台将通过此主机名进行同步的设备上，将该证书安装为受信任的根证书。

---

## 配置

### 同步令牌
云端服务器需要令牌进行认证。你需要在环境变量中设置它。

在 `docker/compose.yaml` 中（或通过环境变量）设置：

```yaml
MINDWTR_CLOUD_AUTH_TOKENS=your_token_here
```

使用 20-512 个字符：字母、数字或 `. _ ~ + / = -`。普通令牌不能包含 `@`，因为服务器会把 `@` 后面的文字当作现有账户的密钥。`openssl rand -hex 32` 输出的令牌始终可用。更改令牌后，请运行 `docker compose up -d`。仅重启容器会保留旧值。

为了向后兼容，仍接受 `MINDWTR_CLOUD_TOKEN`，但该变量已弃用。

如果要使用基于文件的 Docker secret，请从 `.env` 文件中删除 `MINDWTR_CLOUD_AUTH_TOKENS`，把令牌保存到只有所有者可读的主机文件中，并使用 `docker/compose.secrets.yaml` 叠加文件启动 Compose。`MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST` 必须是主机上的绝对路径：

```bash
printf '%s\n' 'replace_with_a_token_at_least_20_characters_long' > /absolute/path/mindwtr-cloud-tokens
chmod 600 /absolute/path/mindwtr-cloud-tokens
MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST=/absolute/path/mindwtr-cloud-tokens \
  docker compose -f docker/compose.yaml -f docker/compose.secrets.yaml up -d
```

该叠加文件会把这个文件以只读方式挂载到 `/run/secrets/mindwtr_cloud_tokens`，并自动设置 `MINDWTR_CLOUD_AUTH_TOKENS_FILE`，因此令牌内容不会进入生成的 Compose 环境。请让主机文件保持 `0600` 权限。如果直接写入的设置和可读的令牌文件都没有提供有效令牌，服务器仍会拒绝启动。

同一个叠加文件也适用于 Caddy HTTPS 组合。请从 `docker/.env.https.local` 中删除直接写入的令牌，然后运行：

```bash
MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST=/absolute/path/mindwtr-cloud-tokens \
  docker compose --env-file docker/.env.https.local \
    -f docker/compose.https.yaml -f docker/compose.secrets.yaml up -d
```

**生成令牌：**
你可以使用以下命令生成强随机令牌：
```bash
cat /dev/urandom | LC_ALL=C tr -dc 'a-zA-Z0-9' | fold -w 50 | head -n 1
```

### 客户端配置
要将 Mindwtr 客户端（桌面端或移动端）连接到这个自托管云端：

1. 前往**设置 → 同步**。
2. 选择**自托管**（或云端）。
3. 将**自托管 URL**设为服务器的基础端点：
   ```
   http://localhost:8787
   ```
   *Mindwtr 会自动在此 URL 后附加 `/v1/data`。*
4. 输入你在 `MINDWTR_CLOUD_AUTH_TOKENS` 中配置的**同一个令牌**。

对于私有局域网 HTTP，请使用本地/私有地址，例如 `http://192.168.1.20:8787`。对于公共 URL，请使用上面的 Caddy HTTPS 设置。

### 预置网页应用的同步设置

新浏览器打开 PWA 时，可以让云端 URL 已经填好，用户只需输入令牌：

- **同一域名（推荐）：** 当应用与云端 API 共用一个域名（Caddy HTTPS 方案即如此）时，网页应用会自动在自身源上检测云端，无需任何配置。
- **不同域名：** 在 `mindwtr-app` 容器上设置 `MINDWTR_DEFAULT_CLOUD_URL` 为云端的公开 URL，适用于 Kubernetes 等应用与 API 部署在不同主机的场景。

该值只用于预填设置表单。它绝不会覆盖浏览器中已配置的 URL，在用户使用令牌保存之前同步保持关闭。

### 限制谁可以打开托管的网页应用

浏览器版本将任务数据保存在每个浏览器的本地存储中。Mindwtr 没有自己的登录界面；云端 API 在 `/v1/*` 上使用 bearer 令牌。若要限制对托管页面的访问，请在代理上启用 HTTP Basic Auth。将 `/v1/*`、`/health`、`/ready` 和 `/sw.js` 排除在外，让原生客户端、健康检查和 Service Worker 更新正常运行。使用 Caddy 时，用 `caddy hash-password` 生成哈希，然后使用：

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

保持 `/sw.js` 可公开访问，并将其代理到 `mindwtr-app`；下文支持的仅在线模式需要这个 URL 返回 Worker 脚本，而不是 404。使用 nginx 时，在 `location /` 中启用 `auth_basic`，在 `location = /sw.js` 中禁用它并将该路径代理到应用；让 `/v1/`、`/health` 和 `/ready` 不经过代理认证，并将它们转发到云端服务器。

按上文所述保持 `MINDWTR_CLOUD_AUTH_TOKENS` 和 `MINDWTR_CLOUD_CORS_ORIGIN` 的设置。代理认证控制页面下载；它不会锁定已下载到浏览器中的任务数据，包括已安装的 PWA。

### Basic Auth 后的仅在线模式

在 Firefox 中，已有的 Service Worker 可能导致浏览器重启后返回 `401`，却不显示 Basic Auth 登录提示。对于支持此选项的 Docker 镜像，在随附的 `compose.yaml` 旁边的 `.env` 中加入以下设置，然后运行 `docker compose up -d` 重新创建 `mindwtr-app`：

```dotenv
MINDWTR_PWA_ENABLED=false
```

默认值是 `true`，保留正常的 PWA 行为。设为 `false` 后，应用会在同一个 `/sw.js` URL 提供一个不拦截请求的空 Worker。它会激活，但不会强制刷新页面或删除存储。浏览器中的任务数据库会保留，但应用界面将无法离线加载；打开应用需要网络连接。

已有的 Worker 应会自动更新，但可能需要一些时间。若要立即恢复，请在浏览器开发者工具中**仅注销此站点的 Mindwtr Service Worker**，关闭该站点的所有 Mindwtr 标签页和已安装 PWA 的窗口，然后重新打开。**不要清除站点数据**：这可能会删除本地保存的任务。

对于不支持此选项的旧镜像，一位报告者测试过一种 Caddy 临时方案：允许公开访问 `/sw.js`，但让它返回 `404`，然后执行相同的手动注销、关闭和重新打开步骤。这是针对这些镜像的已报告临时方案；使用受支持的选项时，应让应用正常提供 `/sw.js`。

### Dropbox 同步与 Docker PWA

Docker `mindwtr-app` 镜像提供浏览器/PWA 构建。此运行环境不支持原生 Dropbox OAuth 同步，因为 Dropbox 连接由原生桌面端和移动端应用实现。通过 `.env`、`env_file`、compose 运行时环境或 Docker 构建参数添加 `VITE_DROPBOX_APP_KEY` 或 `DROPBOX_APP_KEY`，都无法在 Docker 中启用 Dropbox。

对于 Docker 托管的同步，请使用随附的自托管云端服务器或 WebDAV。如果自托管端点位于 Authelia 或其他交互式 SSO 代理之后，请配置代理，让 Mindwtr 同步/API 路径直接使用 Mindwtr 的 bearer token；移动端应用无法在 `/v1/data` 前完成 Authelia 浏览器登录。

### Docker PWA 中的提醒

任务提醒以及开始、截止和复查日期提醒在浏览器版本中同样会触发，形式为网页通知。请为站点授予通知权限（设置 → 通知），并保持一个 Mindwtr 标签页处于打开状态：浏览器版本没有后台服务，因此只有在标签页运行时才会送达提醒。位于后台的标签页会被限制计时器，提醒可能迟到最多一分钟；在所有标签页都关闭时到点的提醒会被跳过，而不会稍后补发。若需要在浏览器关闭后仍然可靠的提醒，请使用桌面或移动应用。

### 任务自动化 API

同一个 `mindwtr-cloud` 容器还会公开用于任务自动化的 REST API。它使用与同步相同的基础 URL 和 bearer token。

常用端点：

- `GET /v1/data` 和 `PUT /v1/data`：用于同步
- `GET /v1/tasks` 和 `POST /v1/tasks`：用于列出和创建任务
- `GET /v1/projects`：用于项目
- `GET /v1/search?query=...`：用于搜索任务和项目

示例：

```bash
curl -X POST http://localhost:8787/v1/tasks \
  -H "Authorization: Bearer your_token_here" \
  -H "Content-Type: application/json" \
  -d '{"input":"Review PR @work /due:tomorrow"}'
```

### CORS 来源（生产环境）

云端服务器的 CORS 默认为 `http://localhost:5173`。对于生产环境，请设置：

```yaml
MINDWTR_CLOUD_CORS_ORIGIN=https://your-app-domain.example
```

---

## 数据持久化

为了在容器重启后确保云端数据安全，你应为数据目录挂载一个卷。

在你的 `compose.yaml` 中：

```yaml
volumes:
  - ./data:/app/cloud_data
```

---

## 手动构建

如果你希望不使用 Compose，自行构建镜像：

**构建 PWA：**
```bash
docker build -f docker/app/Dockerfile -t mindwtr-app .
```

**构建云端服务器：**
```bash
docker build -f docker/cloud/Dockerfile -t mindwtr-cloud .
```

---

## GitHub Actions 与 GHCR

该项目包含一个 GitHub Actions 工作流，会自动构建镜像并推送至 GitHub Container Registry（GHCR）。

**官方镜像：**
- `ghcr.io/dongdongbh/mindwtr-app:latest`
- `ghcr.io/dongdongbh/mindwtr-cloud:latest`

这两个镜像均面向 `linux/amd64` 和 `linux/arm64` 构建。每个发布版本还会获得一个带版本号的标签。从 1.4.1 版本起，Cloud 镜像 `ghcr.io/dongdongbh/mindwtr-cloud:1.4.1` 仅包含服务器本身。它在磁盘上约占 190 MB，而不是 1.8 GB；下载大小约为 61 MB，而不是 386 MB。Docker 停止它时，它还能在不到一秒内干净地停止。你的 Compose 文件、端口和数据文件夹均保持不变。

预发布构建可通过浮动的 `beta` 标签获取；该标签始终指向最新版本（候选发布版或稳定版）。也可以按版本固定，例如 `ghcr.io/dongdongbh/mindwtr-app:1.2.0-rc.1`。`latest` 始终保持在稳定版。其他平台请参阅[加入 Beta 渠道](/zh-Hans/start/beta-channels)。

`docker/compose.yaml` 文件默认配置为使用这些镜像，方便你拉取最新版本而无需在本地构建。

---

## 技术说明

- **PWA 服务**：Web 应用使用客户端渲染。Nginx 容器配置了 `try_files`，将所有请求重定向至 `index.html`，避免刷新页面时出现 404 错误。
- **基础镜像**：构建使用各 Dockerfile 中固定版本的 Bun（`main` 上为 `1.4.5`），并包含 `better-sqlite3` 所需的 C++20 标志。
