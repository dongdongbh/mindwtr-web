# 加入测试版渠道

Mindwtr 会在最终稳定版之前发布测试版和候选发布版。测试版能更早获得新功能与错误修复，也有助于在同一构建推送给所有稳定版用户前发现平台特有问题。

你可以长期留在测试版渠道。稳定版也会发布到这些渠道，因此测试者无需在每轮测试后切回稳定渠道才能保持最新。

如果需要风险最低的构建，请改用稳定版安装页面：

- [桌面端安装](/zh-Hans/start/desktop-installation)
- [移动端安装](/zh-Hans/start/mobile-installation)

## Android - Google Play 公开测试

加入 Google Play 公开测试渠道，之后像平常一样通过 Play Store 更新：

- [在 Android 上加入](https://play.google.com/store/apps/details?id=tech.dongdongbh.mindwtr)
- [在网页上加入](https://play.google.com/apps/testing/tech.dongdongbh.mindwtr)

之后如需退出测试版，请返回同一个测试链接并选择**退出测试**。如果在 1.4.0 测试期间退出，候选版本会保留在手机上，直到 1.4.0 稳定版发布。

## iOS、iPadOS 与 macOS - TestFlight

安装 TestFlight，然后加入 Mindwtr 测试版：

- [Mindwtr TestFlight 测试版](https://testflight.apple.com/join/7SMJCTSR)

要在 Mac 上退出 TestFlight，请从 TestFlight 中移除 Mindwtr，再从 Mac App Store 重新安装稳定版。

在 iPhone 和 iPad 上，1.4.0 测试版是全新的原生应用，迁移无法回退。请继续使用 TestFlight，直到 1.4.0 在 App Store 上架。不要在 TestFlight 版本上安装 App Store 版本。

## Windows - Microsoft Store 测试版

要加入 Mindwtr Beta，请将你在 Microsoft Store 使用的 Microsoft 账号邮箱发送至 [support@mindwtr.app](mailto:support@mindwtr.app)。如果你愿意公开邮箱，也可以在[测试版讨论](https://github.com/dongdongbh/Mindwtr/discussions/769)中留言。我会将该账号加入测试组。

我添加你的账号且 Microsoft 发布测试包后，请打开 Microsoft Store，在**库**中检查更新，通过[原有商店页面](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare)更新 Mindwtr。测试组成员变更可能需要最多 30 分钟生效。Microsoft 将此功能称为 *package flight*（软件包外部测试版）；你使用普通商店应用，无需单独安装 TestFlight。

更新现有商店安装即可保留任务和附件，无需卸载 Mindwtr，也无需将数据迁移到 GitHub 构建。稳定版也会发布到这个测试组。

如需退出，请向同一支持邮箱申请移出测试组。商店不会将已安装的测试版降级；有更高版本的适用稳定包后，你才会收到稳定版更新。


## Linux - AUR Beta

Arch Linux 及其衍生发行版用户可安装专用测试版软件包：

```bash
yay -S mindwtr-beta-bin
```

软件包页面：

- [AUR 上的 mindwtr-beta-bin](https://aur.archlinux.org/packages/mindwtr-beta-bin)

如果你在改名之前安装过测试版，那么现在用的是旧包 `mindwtr-bin-beta`。它在过渡期间仍会收到相同的更新，但你随时可以换成当前的名称：

```bash
sudo pacman -R mindwtr-bin-beta
paru -S mindwtr-beta-bin
```

卸载软件包不会删除你的 Mindwtr 数据。

要返回稳定版，请改为安装 `mindwtr-bin`。

## Linux - Flathub Beta

添加一次 Flathub beta remote，然后安装 beta 分支：

```bash
flatpak remote-add --if-not-exists flathub-beta https://flathub.org/beta-repo/flathub-beta.flatpakrepo
flatpak install flathub-beta tech.dongdongbh.mindwtr//beta
```

明确运行测试版构建：

```bash
flatpak run --branch=beta tech.dongdongbh.mindwtr
```

稳定版和测试版可以同时安装。要让桌面启动器打开 beta 分支：

```bash
flatpak make-current tech.dongdongbh.mindwtr beta
```

之后将启动器切回稳定版：

```bash
flatpak make-current tech.dongdongbh.mindwtr stable
```

## Linux - APT 与 RPM Beta 仓库

Debian 和 Ubuntu 用户可以添加 beta APT 仓库（签名密钥与稳定仓库共用）：

```bash
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | sudo gpg --dearmor -o /usr/share/keyrings/mindwtr-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/mindwtr-archive-keyring.gpg] https://dongdongbh.github.io/Mindwtr/deb-beta ./" | sudo tee /etc/apt/sources.list.d/mindwtr-beta.list
sudo apt update
sudo apt install mindwtr
```

Fedora、RHEL 和 openSUSE 用户可以添加 beta DNF/YUM 仓库：

```bash
cat <<'EOF' | sudo tee /etc/yum.repos.d/mindwtr-beta.repo
[mindwtr-beta]
name=Mindwtr Beta Repository
baseurl=https://dongdongbh.github.io/Mindwtr/rpm-beta
enabled=1
gpgcheck=0
repo_gpgcheck=1
gpgkey=https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key
EOF

sudo dnf install mindwtr
```

稳定版也会发布到 beta 仓库。候选发布版在软件包元数据中采用 `1.2.0~rc.3` 这样的版本号，APT 和 DNF 都会将其排在最终 `1.2.0` 之前，因此常规升级会自动从候选发布版更新到对应稳定版。

要退出 beta 仓库，请删除 `/etc/apt/sources.list.d/mindwtr-beta.list`（或 `/etc/yum.repos.d/mindwtr-beta.repo`），再从稳定仓库重新安装。

## Docker - Beta 标签

每个发布都会以版本标签推送到 GHCR；浮动的 `beta` 标签始终指向最新发布（候选发布版或稳定版），因此 `beta` 用户无需切换标签。`latest` 始终指向最新稳定版：

```bash
docker pull ghcr.io/dongdongbh/mindwtr-app:beta
docker pull ghcr.io/dongdongbh/mindwtr-cloud:beta
```

也可按版本固定某个预发布版本，例如 `ghcr.io/dongdongbh/mindwtr-app:1.2.0-rc.1`。Compose 设置请参阅 [Docker 部署](/zh-Hans/power-users/docker-deployment)。

## Windows、AppImage、FOSS APK 与其他直接下载

预发布构建会在 GitHub Releases 上发布，并标记为 pre-release：

- [Mindwtr 发布页](https://github.com/dongdongbh/Mindwtr/releases)

请查找带 `-rc` 或 `-beta` 等预发布后缀的版本。稳定版仍可从同一页面下载。

## 报告测试版问题

如果遇到错误，请[提交 issue](https://github.com/dongdongbh/Mindwtr/issues/new/choose)并附上：

- 你的平台
- **设置 -> 关于**中的版本
- 你预期发生的结果
- 实际发生的结果

如果反馈包含平台和准确版本，会最有帮助，因为候选发布版修复往往因渠道而异。
