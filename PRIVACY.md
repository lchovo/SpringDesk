# SpringDesk Privacy Policy

Last updated: December 6, 2026

SpringDesk is a desktop organizer for Windows 11. All organizing, previewing, and search features run locally on your PC.

## Data Collection

SpringDesk collects no personal data. There are no user accounts, no advertisements, no analytics SDKs, and no telemetry. SpringDesk never collects, transmits, sells, or shares your personal data or file information.

## Local Data Processing on Your PC

- **Desktop items & previews**: To display your desktop in boxes, SpringDesk reads the names, metadata, and icons of items in your Desktop folders, as well as the contents of any directory you explicitly add as a folder box. File contents are read locally only to render thumbnails or when you press `Space` to preview a file, and are never transmitted anywhere.
- **Wallpaper rendering**: To render clear and frosted glass box backgrounds, SpringDesk captures the desktop wallpaper layer (excluding open application windows) in memory. That image stays in volatile memory and is never saved to disk or sent over the network.
- **Keyboard input for desktop search**: To support typing directly on the desktop to search—and to prevent stray keystrokes from acting on hidden native desktop icons while SpringDesk is active—SpringDesk monitors keyboard events locally. Keystrokes are processed only when the desktop or a SpringDesk box has input focus, are never written to log files, and are never transmitted anywhere.
- **Layouts, backups & logs**: Your box layout, settings, and up to 10 daily automatic backups are stored locally under `%APPDATA%\SpringDesk`. A recovery copy of your latest layout is also saved in `Documents\SpringDesk` so your layout can be restored if you reinstall the app (if your `Documents` folder is synced via a service such as OneDrive, that layout file will sync under your own cloud storage settings). Local troubleshooting logs are stored under `%LOCALAPPDATA%\SpringDesk` (or the app's local package cache for Microsoft Store installations).

## Network Access & Store Licensing

SpringDesk itself makes no network connections. Installation, updates, and license verification (7-day free trial or one-time purchase) are handled by the Microsoft Store and Windows (`Windows.Services.Store`) under the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement). SpringDesk receives only your local license status (trial or purchased, and the trial expiration date).

## Diagnostic Exports

Choosing **Settings › About › Export diagnostics…** creates a `.zip` archive on your PC containing recent application logs, layout configuration, basic display/OS version info, and the file names shown in your boxes (never file contents). Nothing in that archive leaves your PC unless you choose to send it to support yourself.

## Contact

For privacy questions, email `contact@springdesk.app` or open an issue at [github.com/lchovo/SpringDesk](https://github.com/lchovo/SpringDesk/issues).

---

# SpringDesk 隐私政策

最后更新：2026 年 12 月 6 日

SpringDesk 是专为 Windows 11 设计的桌面分区整理工具，所有分区管理、文件预览与搜索功能均完全在你的本地电脑上运行。

## 数据收集说明

SpringDesk 不收集任何个人数据。软件无需注册账号，不包含广告、统计分析组件或后台遥测，不会收集、上传、出售或向任何第三方共享你的个人信息或文件数据。

## 本地数据处理说明

- **桌面项目与文件预览**：为在分区中展示图标，SpringDesk 会在本地读取桌面文件夹中的项目名称、基础属性与图标，以及你主动添加至“文件夹门户”的目录列表。仅在生成缩略图或你按下 `空格` 键预览文件时，软件才会在本地读取对应文件内容，相关数据绝不会对外发送。
- **壁纸玻璃渲染**：为绘制分区的透明与雾面玻璃效果，SpringDesk 会在内存中读取系统桌面背景层画面（不包含其他打开的应用窗口）。该画面仅驻留于本地运行内存，不会保存为文件或对外传输。
- **桌面按键响应**：为支持在桌面上直接打字搜索，并避免在隐藏系统原生桌面图标期间发生键盘误操作，SpringDesk 会在本地监听按键事件。软件仅在桌面或分区处于焦点状态时响应输入，绝不会将输入内容记录到日志，也不会向任何位置发送按键信息。
- **布局、备份与运行日志**：你的分区布局、偏好设置及最近 10 份每日自动备份保存在本地用户目录（`%APPDATA%\SpringDesk`）。最新布局同时会在 `文档\SpringDesk` 中保留一份恢复副本，以便重装软件后恢复原有分区（若你的“文档”目录开启了 OneDrive 等云同步服务，该布局副本将随你的个人网盘同步）。用于故障排查的本地日志保存在 `%LOCALAPPDATA%\SpringDesk`（微软商店版位于应用本地包缓存目录内）。

## 网络连接与商店许可验证

SpringDesk 本体不发起任何联网请求。软件的安装、版本更新与正版许可状态验证（7 天免费试用或买断授权）均由 Windows 系统与 Microsoft Store（`Windows.Services.Store` 接口）完成，受《Microsoft 隐私声明》约束；SpringDesk 仅在本地读取许可结果（试用中或已购买，以及试用截止日期）。

## 导出诊断信息

当你主动点击 **设置 › 关于 › 导出诊断信息…** 时，软件会在你指定的位置生成一份 `.zip` 压缩包，内含运行日志、分区布局配置、基础系统与显示器参数以及桌面项目名称（不含任何文件内容）。除非你主动将该压缩包发送给我们，其中的任何信息都不会离开你的电脑。

## 联系方式

如有隐私相关疑问，请发送邮件至 `contact@springdesk.app`，或在 [github.com/lchovo/SpringDesk](https://github.com/lchovo/SpringDesk/issues) 提交 Issue。
