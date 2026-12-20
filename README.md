# SpringDesk

Desktop organizer built exclusively for Windows 11.

**Website: [springdesk.app](https://springdesk.app)** · [Trailer on YouTube](https://youtu.be/7TnEGOzcL3Y) · [Microsoft Store](https://apps.microsoft.com/detail/9NRL4M710KQB?cid=github)

SpringDesk groups desktop icons into grid-aligned clear glass boxes that keep static backgrounds and live wallpapers fully visible. Newly saved desktop files sort into tabs by type automatically, pressing Space previews files in place, and pressing Alt+Space searches every box from anywhere. Available on the Microsoft Store with a 7-day free trial and a one-time purchase—no subscription.

[中文说明](#中文说明)

![SpringDesk](screenshot.jpg)

## Key Features

- **Clear & frosted glass boxes**: Create, rename, move, and resize boxes on an even grid with zero overlap. Default 100% clear glass shows static and live wallpapers cleanly; lower transparency anytime for a frosted finish.
- **Multi-tab groups & roll-up**: Drag one box onto another's title bar to combine them into tabs, drag tabs out into standalone boxes, or roll boxes up into single-line title bars.
- **Automatic file sorting**: Organizes existing desktop items into Apps, Files, Folders, and Downloads on first launch. Newly saved or downloaded desktop files automatically sort into matching type tabs, while unsorted items wait in the Inbox.
- **Folder boxes**: Pin Downloads or active project folders directly to the desktop and browse subfolders level by level inside the box without opening File Explorer.
- **Spacebar preview**: Select any item and press `Space` to inspect images, video, audio, plain text, source code, and PDFs without launching external apps, using the arrow keys to step through neighboring files.
- **Instant desktop search**: Click the desktop and type, or press `Alt+Space` over any active window, to search across all boxes, tabs, and folder boxes—and drag results straight into emails or chat apps.
- **Double-click hide & idle auto-fade**: Double-click an empty spot on the desktop to hide all boxes, or configure them to fade out automatically when your PC is idle.
- **Multi-monitor & layout protection**: One unified layout adapts proportionally across external displays, DPI scaling changes, and Remote Desktop sessions, with layout locking (plus 30-minute temporary unlock) and 10 daily automatic backups.

Built-in support for 10 languages: English, Deutsch, Español, Français, Italiano, Português (Brasil), 日本語, 한국어, 简体中文, and 繁體中文 (follows Windows by default; configurable in **Settings › General › Language**).

## Installation

1. Install SpringDesk from the [Microsoft Store](https://apps.microsoft.com/detail/9NRL4M710KQB?cid=github) (includes a full-featured 7-day free trial).
2. On first launch, SpringDesk organizes your existing desktop icons into boxes and configures optional sign-in startup.

Upgrading from an earlier GitHub release? Open the Microsoft Store version once—it imports your existing layout automatically and prompts you to remove the old standalone copy.

Requires **Windows 11** (native `x64` and `ARM64`). If another desktop icon organizer is running, exit it before starting SpringDesk.

## Guides & Comparisons

- [SpringDesk vs. Stardock Fences: Feature & Pricing Comparison](https://springdesk.app/fences-alternative/)
- [Windows 11 Desktop Organizers Compared](https://springdesk.app/best-desktop-organizer-windows-11/)
- [How to Organize Your Windows 11 Desktop](https://springdesk.app/guides/organize-windows-11-desktop/)
- [How to Preview Files with Spacebar on Windows 11](https://springdesk.app/guides/spacebar-preview-windows-11/)
- [How to Keep Desktop Icons Clean Over Wallpaper Engine](https://springdesk.app/guides/wallpaper-engine-desktop-icons/)
- [Why Desktop Icons Move on Windows 11, and How to Stop It](https://springdesk.app/guides/stop-windows-11-desktop-icons-moving/)
- [Press Kit](https://springdesk.app/press/)

## Updates

Delivered automatically through the Microsoft Store. Latest: 2.2.10 (December 21, 2026). Full release notes: [springdesk.app/changelog](https://springdesk.app/changelog/).

## Uninstalling

Go to **Windows Settings › Apps › Installed apps › SpringDesk › Uninstall**. SpringDesk never moves files out of your standard `Desktop` folder—uninstalling immediately restores Windows' native desktop icon view.

## FAQ

**Does SpringDesk move or alter my desktop files?**
No. All shortcuts, folders, and files remain in your standard Windows `Desktop` directory. SpringDesk only renders them inside organized boxes.

**How do I temporarily switch back to the standard Windows desktop?**
Right-click the SpringDesk tray icon and uncheck **Use SpringDesk** (also available under **Settings › General › Desktop**). Windows' native desktop icons appear immediately while your SpringDesk layout stays saved for when you re-enable it.

**Why does third-party security software (such as 360 or Huorong) display a keyboard prompt?**
Type-to-search on the desktop listens for keyboard input when the desktop or a box is focused, which some security utilities flag. Allow the prompt to keep desktop type-to-search active, or disable **Type on the desktop to search** under **Settings › General › Search**.

**How do I report an issue?**
Open **Settings › About › Export diagnostics…** and send the generated `.zip` archive to `contact@springdesk.app` or attach it to a [GitHub issue](https://github.com/lchovo/SpringDesk/issues). Diagnostics include logs, layout metadata, and item names—never file contents.

---

## 中文说明

专为 Windows 11 设计的桌面分区整理工具。将桌面图标收纳进网格对齐的全透明玻璃分区，完整保留静态与动态壁纸；新增文件按类型自动归位，按空格快速预览，按 `Alt+空格` 全局搜索。支持 7 天全功能免费试用，一次买断，无订阅。

### 核心功能

- **全透明与雾面玻璃分区**：自由新建、重命名、移动和缩放分区，自动对齐网格且互不重叠。默认全透明细边框不遮挡动态壁纸，也可随时调低透明度切换为柔和的雾面效果。
- **多标签页与一键卷起**：将一个分区拖到另一个分区的标题栏即可合并为多标签页，拖出即可拆分为独立分区；点击标题栏箭头或按快捷键可将分区卷起为单行标题栏。
- **开箱即用与自动归位**：首次启动自动将现有桌面项目整理为“程序 / 文件 / 文件夹 / 下载”分区；此后下载或保存到桌面的新文件会自动归入对应类型标签页，未分类项目暂存至“临时分区”。
- **文件夹门户**：将“下载”或常用项目目录直接映射为桌面分区，无需打开文件资源管理器即可在分区内逐层浏览子文件夹。
- **空格键快速预览**：选中任意项目按 `空格` 即可直接查看图片、视频、音频、纯文本、代码与 PDF，支持方向键连续翻看相邻文件，其他办公文档与文件夹即时显示属性信息卡。
- **桌面与全局搜索**：点击桌面直接输入，或在任意窗口下按 `Alt+空格` 搜索全部分区、标签页与文件夹门户；支持中文全拼与首字母匹配（如输入 `wx` 匹配“微信”），搜索结果可直接拖入邮件或聊天窗口。
- **双击隐藏与暂离淡出**：双击桌面空白处一键隐藏全部分区；开启暂离隐藏后，电脑无操作时分区自动淡出，移动鼠标或按键即刻恢复。
- **多屏自适应与布局备份**：多显示器、不同缩放比例与远程桌面共用一套布局并自动按比例适配；支持防误触锁定（含 30 分钟临时解锁）及每日首次修改前自动备份（保留最近 10 份记录）。
- **10 种界面语言**：内置 English、Deutsch、Español、Français、Italiano、Português (Brasil)、日本語、한국어、简体中文、繁體中文，默认跟随系统显示语言，也可在 **设置 › 通用 › 语言** 中手动切换。

### 安装与系统要求

1. 前往 [Microsoft Store（微软商店）](https://apps.microsoft.com/detail/9NRL4M710KQB?cid=github) 安装 SpringDesk（提供 7 天全功能免费试用）。
2. 首次启动后自动完成初始桌面分区整理，并默认配置登录时自动启动。

如曾安装早期 GitHub 独立安装包，启动一次微软商店版即可自动迁移原有分区布局，并按提示卸载旧版。

系统要求：**Windows 11**（原生支持 `x64` 与 `ARM64` 架构）。若当前运行了其他桌面图标整理软件，请先将其退出并关闭开机自启。

### 更新与卸载

- **更新**：通过微软商店自动静默更新。完整更新记录见 [springdesk.app/zh/changelog](https://springdesk.app/zh/changelog/)。
- **卸载**：打开 **Windows 设置 › 应用 › 已安装的应用 › SpringDesk › 卸载**。SpringDesk 不会改动文件在系统“桌面”文件夹中的实际路径，卸载后立即恢复系统原生桌面图标。

### 常见问题

**桌面上的文件会被移动位置吗？**
不会。所有文件、快捷方式与文件夹始终保存在系统默认的“桌面”文件夹中，SpringDesk 仅接管它们在桌面上的分组展示。

**如何临时切回系统原生桌面？**
右键点击任务栏托盘区的 SpringDesk 图标，取消勾选 **启用 SpringDesk**（也可在 **设置 › 通用 › 桌面** 中切换），即可立即恢复系统原生桌面图标，已配置好的分区布局会完整保留。

**安全软件（如 360、火绒）弹出键盘输入提示怎么办？**
“在桌面上键入以搜索”功能需要在桌面处于前台时响应按键输入，部分安全软件会弹出拦截询问。选择允许即可正常使用；若无需此功能，可在 **设置 › 通用 › 搜索** 中将其关闭。

**遇到异常问题如何反馈？**
打开 **设置 › 关于 › 导出诊断信息…**，将生成的压缩包发送至 `contact@springdesk.app` 或提交至 [GitHub Issues](https://github.com/lchovo/SpringDesk/issues)。诊断包仅包含运行日志、布局结构与桌面项目名称，不包含任何文件内容。
