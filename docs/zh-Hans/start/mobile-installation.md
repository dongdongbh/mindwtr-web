# 移动端安装

Android 与 iOS 的详细安装说明。

候选发布版和测试版构建请参阅[加入测试版渠道](/zh-Hans/start/beta-channels)。

---

## Android

### Google Play（推荐）

[![Google Play](https://img.shields.io/badge/Google_Play-Install-414141?logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=tech.dongdongbh.mindwtr)

Mindwtr 已在 [Google Play](https://play.google.com/store/apps/details?id=tech.dongdongbh.mindwtr) 上架。

### F-Droid

[![F-Droid Version](https://img.shields.io/f-droid/v/tech.dongdongbh.mindwtr?label=F-Droid&logo=fdroid&logoColor=white&color=1976D2)](https://f-droid.org/en/packages/tech.dongdongbh.mindwtr/)

从 F-Droid 安装：

1. 安装 F-Droid 客户端。
2. 打开 [F-Droid 上的 Mindwtr](https://f-droid.org/en/packages/tech.dongdongbh.mindwtr/)并安装。

### IzzyOnDroid

[![IzzyOnDroid](https://img.shields.io/endpoint?url=https://apt.izzysoft.de/fdroid/api/v1/shield/tech.dongdongbh.mindwtr&label=IzzyOnDroid)](https://apt.izzysoft.de/packages/tech.dongdongbh.mindwtr)

如果使用 Droid-ify、Neo Store 或 F-Droid 等兼容 F-Droid 的客户端，可从 IzzyOnDroid 安装：

1. 添加 IzzyOnDroid 仓库：`https://apt.izzysoft.de/fdroid/repo`。
2. 打开 [IzzyOnDroid 上的 Mindwtr](https://apt.izzysoft.de/fdroid/index/apk/tech.dongdongbh.mindwtr)并安装。

### 下载 APK

1. 前往 [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. 下载最新 APK（例如 `mindwtr-<version>.apk`）
3. 在设备上打开 APK

**鸿蒙适配**

Mindwtr 目前没有鸿蒙原生版。上面的 APK 下载方式适用于支持 Android APK、且满足 Mindwtr 运行要求的设备；不能将 Android 安装包当作 HarmonyOS 5 及更新版本的原生应用安装。

部分鸿蒙设备可以通过卓易通等兼容环境运行 Android 应用，具体范围以[华为的安装说明](https://consumer.huawei.com/cn/support/content/zh-cn16061787/)和兼容环境实际支持为准。Mindwtr 尚未验证这些环境中的运行、通知、后台同步和小组件行为，因此不将其列为已支持的平台。

鸿蒙原生版需要单独适配界面、系统接口和打包流程，并投入真机测试与持续维护。发布到应用市场还需要按具体渠道准备主体认证、可能需要的企业资质、APP 备案及相关网络资源、软件著作权或其他权属材料，并完成隐私合规和上架审核；具体以[华为上架要求](https://developer.huawei.com/consumer/cn/app/submit)为准。下文也介绍了国内应用市场分发的相关工作。

如果用户需求足够，并有足够的开发、真机测试、上架协助或资金支持，我们会推进鸿蒙适配。目前没有确定的发布时间表。欢迎在[鸿蒙支持讨论 #1393](https://github.com/dongdongbh/Mindwtr/discussions/1393)中补充设备型号、系统版本和愿意提供的帮助；捐赠不保证某项适配或具体发布时间。

**中国大陆厂商应用商店**

Mindwtr 暂未上架小米、OPPO、vivo 等中国大陆厂商的应用商店。这说的是商店分发渠道：使用这些品牌的手机，只要设备满足 Android 版本等运行要求，你仍可通过上面的官方 APK 安装。系统可能要求你确认安装来源，操作见下文。

在这些商店发布应用，维护者需要按各平台的规则准备材料、提交审核，并在后续版本中持续维护。除安装包和截图外，还可能涉及以下工作。

**主体认证与企业资质。** 各平台对个人和企业开发者开放的业务不同。例如，[OPPO 公布的账号认证指南](https://open.oppomobile.com/bbs/forum.php?mod=viewthread&tid=1745)将 Android 应用分发列为企业开发者业务。进入要求企业主体的渠道，就需要具备相应的企业资质，并承担注册和维护主体的成本；不能据此推断所有 Android 商店都要求开发者注册公司。

**APP 备案与网络资源。** [工信部的备案说明](https://www.miit.gov.cn/jgsj/xgj/hlwgl/art/2023/art_564bf0759d7e41d5b4aa8ce4996b9e84.html)介绍了实名核验、网络资源与业务信息登记，以及通过接入服务商或分发平台提交申请的流程。如果为上架渠道部署境内服务，还需要评估服务器租用、域名及相应备案的成本。不过，购买服务器或域名并非所有应用统一适用的前提；APP 备案也不等同于网站备案。例如，[OPPO 的上传指南](https://open.oppomobile.com/bbs/forum.php?mod=viewthread&tid=6304)对单机资源列有例外，并要求单机承诺函。Mindwtr 虽然支持离线使用，也提供可选的联网功能，我们仍需逐平台确认适用要求，不能直接假定符合单机例外。

**软件著作权与上架审核。** 这里涉及的是软件著作权（软著）或平台接受的版权证明，不是“软件专利”。例如，[小米的应用资质 FAQ](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2251)要求上架应用提供 APP 备案及规定的版权证明。维护者还需分别处理各商店的资料填写、隐私与权限说明、审核反馈和版本更新。

目前，我们没有足够的预算和精力完成并长期维护这些渠道，因此继续提供官方 APK 下载。如果你希望 Mindwtr 在国内厂商应用商店上架，欢迎[反馈你的需求](https://github.com/dongdongbh/Mindwtr/discussions)，也可以[捐赠支持项目](https://mindwtr.app/zh-Hans/donate)。当需求和资源允许时，我们会重新评估；捐赠支持项目维护，不保证某个商店一定上架或具体上架时间。

以上说明依据各平台公开资料整理，具体资格和材料以主管部门及各平台最新要求为准。

### 允许安装未知来源应用

如果系统提示，请允许安装未知来源应用：

1. 前往**设置 → 安全**（或**设置 → 应用 → 特殊访问权限**）
2. 允许浏览器或文件管理器**安装未知应用**
3. 返回 APK 并安装

### 验证安装

安装后：

1. 从应用抽屉打开 Mindwtr
2. 授予所请求的权限
3. 开始记录任务！

---

## iOS

### 当前状态

iOS 版现已在 App Store 上架：

[![App Store](https://img.shields.io/badge/App_Store-iOS-0A84FF?logo=apple&logoColor=white)](https://apps.apple.com/app/mindwtr/id6758597144)

TestFlight 测试版也可通过 https://testflight.apple.com/join/7SMJCTSR 获取。退出测试版的说明和其他平台的测试版渠道请参阅[加入测试版渠道](/zh-Hans/start/beta-channels)。

[![TestFlight beta](https://img.shields.io/badge/TestFlight-Beta-0A84FF?logo=apple&logoColor=white)](https://testflight.apple.com/join/7SMJCTSR)

iOS App 包含已在配对实体手表上测试的原生 Apple Watch App。将运行 watchOS 10 或更新版本的 Apple Watch 与 iPhone 配对，安装 Mindwtr，然后通过 iPhone 上的 Watch App 将其安装到手表。轻点**说话**可录制音频并由 iPhone 转写，轻点**输入**可键入文字。你还可以完成或推迟专注任务，并控制关联的番茄钟。

### 选项

1. **App Store（推荐）**：安装稳定版
2. **TestFlight**：安装最新 iOS 测试版构建
3. **模拟器构建**：源代码中提供，用于开发
4. **自行构建**：使用 Xcode 自行构建并签名（设备签名需要 Apple Developer 账户）

不过，在 App Store 上维护 iOS 版本需要每年支付一笔不小的费用（参阅 [Apple Developer Program](https://developer.apple.com/support/enrollment/)），目前由开发者个人承担。

为了确保 Mindwtr 能够持续存在和发展，非常感谢你的支持。如果这款应用对你有价值，请考虑通过 [GitHub Sponsors](https://github.com/sponsors/dongdongbh) 或 [Ko-fi](https://ko-fi.com/D1D01T20WK) 支持项目。

---

## 从源码构建（开发者）

自 `1.4.0` 起，iPhone 和 Android 应用分别是位于 `apps/ios-native`（Swift + SwiftUI）和 `apps/android-native`（Kotlin + Jetpack Compose）的原生应用。`1.3.x` 版的 React Native 应用（位于 `apps/mobile`）已冻结为旧版。

### iOS（`apps/ios-native`）

需要安装有 Xcode、Bun 和 Python 3 的 macOS。无需执行 Expo prebuild 或 CocoaPods 步骤。在仓库根目录运行：

```bash
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

如需在 Xcode 中为真机构建或签名，请打开 `apps/ios-native/MindwtrNative.xcodeproj`（设备签名需要 Apple Developer 账户）。

### Android（`apps/android-native`）

需要 Bun、Node.js、JDK，以及包含 NDK `27.1.12297006`（`ndk;27.1.12297006`）和 CMake `3.22.1`（`cmake;3.22.1`）的 Android SDK。在仓库根目录运行：

```bash
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

完整的移动端构建与测试说明请参阅[开发者指南](/zh-Hans/developers/developer-guide)。

---

## 数据位置

移动端数据保存在应用内部存储中，以 SQLite 为主要存储，并包含用于备份/同步的 JSON 数据。

---

## 更新

### Android

1. 从 [Releases](https://github.com/dongdongbh/Mindwtr/releases) 下载新 APK
2. 覆盖现有应用安装
3. 你的数据会予以保留

> **提示**：在应用中前往**设置 → 关于 → 检查更新**，可查看是否有新版本。

---

## 卸载

### Android

1. 长按 Mindwtr 图标
2. 选择**卸载**或拖到垃圾桶

### 清理数据

卸载会移除所有本地数据。如果想保留数据：

1. 先导出备份（**设置 → 数据 → 导出备份**）
2. 保存导出的文件
3. 卸载应用

---

## 故障排除

### 应用启动时崩溃

尝试清除应用数据：

1. 前往**设置 → 应用 → Mindwtr**
2. 点按**存储 → 清除数据**
3. 重新打开应用

> **注意**：这会删除所有本地数据。请从同步或备份恢复。

### 同步无法工作

同步故障排除请参阅[数据与同步](/zh-Hans/data-sync/)。

### APK 无法安装

- 确保有足够的存储空间
- 允许安装未知来源应用
- 尝试重新下载 APK（原文件可能已损坏）

---

## 另请参阅

- [开始使用](/zh-Hans/start/getting-started)
- [移动端用户指南](/zh-Hans/use/mobile)
- [数据与同步](/zh-Hans/data-sync/)
