# SpringDesk Privacy Policy

Last updated: January 3, 2027

SpringDesk is a desktop organizer for Windows 11. All organizing, previewing, and search features run locally on your PC.

## Data Collection

SpringDesk collects no personal data. There are no user accounts, no advertisements, no analytics SDKs, and no telemetry. SpringDesk never collects, transmits, sells, or shares your personal data or file information.

## Local Data Processing on Your PC

- **Desktop items & previews**: To display your desktop in boxes, SpringDesk reads the names, metadata, and icons of items in your Desktop folders, as well as the contents of any directory you explicitly add as a folder box. File contents are read locally only to render thumbnails or when you press `Space` to preview a file, and are never transmitted anywhere.
- **Wallpaper rendering**: To render clear and frosted glass box backgrounds, SpringDesk captures the desktop wallpaper layer (excluding open application windows) in memory. That image stays in volatile memory and is never saved to disk or sent over the network.
- **Keyboard input for desktop search**: To support typing directly on the desktop to search—and to prevent stray keystrokes from acting on hidden native desktop icons while SpringDesk is active—SpringDesk monitors keyboard events locally. Keystrokes are processed only when the desktop or a SpringDesk box has input focus. What you type is never written to log files, and keystrokes are never transmitted anywhere.
- **Layouts, backups & logs**: Your box layout, settings, and up to 10 daily automatic backups are stored locally under `%APPDATA%\SpringDesk`. A recovery copy of your latest layout is also saved in `Documents\SpringDesk` so your layout can be restored if you reinstall the app (if your `Documents` folder is synced via a service such as OneDrive, that layout file will sync under your own cloud storage settings). Local troubleshooting logs are stored under `%LOCALAPPDATA%\SpringDesk` (or the app's local package cache for Microsoft Store installations).

## Network Access & Store Licensing

SpringDesk itself makes no network connections. Installation, updates, and license verification (7-day free trial or one-time purchase) are handled by the Microsoft Store and Windows (`Windows.Services.Store`) under the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement). SpringDesk receives only your local license status (trial or purchased, and the trial expiration date).

## Diagnostic Exports

Choosing **Settings › About › Export diagnostics…** creates a `.zip` archive on your PC containing recent application logs, layout configuration, basic display/OS version info, and the file names shown in your boxes (never file contents). Nothing in that archive leaves your PC unless you choose to send it to support yourself.

If SpringDesk closes unexpectedly and reopens, it may ask, at most once a week, whether you want to send us this file. Only if you choose to, it saves the file to your Downloads folder and opens a draft in your email app. SpringDesk never sends it by itself: you attach the file and send the message, or don't. The archive also includes what Windows recorded about SpringDesk crashing.

## Website analytics

On springdesk.app, we count page views, pages with interaction and Microsoft Store link clicks to understand how people find the site and spot automated traffic. The desktop app does not send these events.

Cloudflare processes the requests. Our database stores hourly totals by country or region, referring domain when available, promotion label, landing page, current page, Store button and broad automation category. We do not store IP addresses, full referrer URLs, search terms, keystrokes, raw browser identifiers or individual visitor IDs in this database. Counts older than 90 days are removed when new data arrives.

The site uses temporary tab storage to carry the source between pages. It sets no analytics cookies. The counter respects Do Not Track and Global Privacy Control. Automation estimates can miss bots and misclassify people.

## Contact

For privacy questions, email `contact@springdesk.app` or open an issue at [github.com/lchovo/SpringDesk](https://github.com/lchovo/SpringDesk/issues).

---

# SpringDesk 隐私政策

最后更新：2027 年 1 月 3 日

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

如果 SpringDesk 意外关闭后自动恢复，可能会询问你是否愿意把这份文件发给我们，每周最多一次。只有在你同意后，软件才会把文件存到“下载”文件夹，并在你的邮件程序里打开一封草稿。SpringDesk 不会自行发送，是否添加附件、是否发出，都由你决定。压缩包内还包含 Windows 记录的 SpringDesk 崩溃信息。

## 官网访问统计

springdesk.app 会统计页面浏览、有交互的页面和 Microsoft Store 链接点击次数，帮助我们了解访客从哪里来、识别可能的自动访问。桌面软件不会发送这些统计数据。

统计请求由 Cloudflare 处理。我们的数据库按小时汇总国家或地区、可用的来源域名、推广标记、入口页、当前页面、商店按钮和自动化类别。库中不保存 IP 地址、完整来源网址、搜索词、按键内容、原始浏览器标识或个人访客编号。写入新数据时会清理超过 90 天的统计。

官网通过浏览器标签页的临时存储在站内传递来源，不使用统计 Cookie。浏览器开启“请勿跟踪”（DNT）或全局隐私控制（GPC）后，官网会停用该计数器。自动访问识别可能漏判或误判。

## 联系方式

如有隐私相关疑问，请发送邮件至 `contact@springdesk.app`，或在 [github.com/lchovo/SpringDesk](https://github.com/lchovo/SpringDesk/issues) 提交 Issue。

---

## springdesk.app

### Website-Statistik

Nur die Website zählt über Cloudflare Seitenaufrufe, Interaktionen und Klicks auf Store-Links. Wir speichern stündliche Summen nach Land oder Region, verweisender Domain, Kampagne, Einstiegsseite, aktueller Seite, Store-Schaltfläche und Hinweisen auf automatisierte Zugriffe. Die Erkennung kann sich irren. Die Statistik enthält keine IP-Adressen oder Besucher-IDs. Bei neuen Einträgen löschen wir Daten, die älter als 90 Tage sind. Die Herkunft bleibt vorübergehend im Browser-Tab. Wir setzen keine Analyse-Cookies und beachten DNT und GPC.

### Estadísticas del sitio web

Solo el sitio web cuenta mediante Cloudflare las páginas vistas, las interacciones y los clics hacia la tienda. Guardamos totales por hora según país o región, dominio de origen, campaña, página de entrada, página actual, botón de la tienda e indicios de automatización. La detección puede fallar. No guardamos direcciones IP ni identificadores de visitantes en las estadísticas. Al recibir datos nuevos, eliminamos los de más de 90 días. La pestaña conserva temporalmente el origen. No usamos cookies de análisis y respetamos DNT y GPC.

### Statistiques du site

Seul le site compte les pages vues, les interactions et les clics vers le Store via Cloudflare. Nous conservons des totaux horaires par pays ou région, domaine référent, campagne, page d’entrée, page consultée, bouton du Store et indices d’automatisation. La détection peut se tromper. Ces statistiques ne contiennent ni adresse IP ni identifiant de visiteur. Les données de plus de 90 jours sont supprimées à l’arrivée de nouvelles données. L’onglet conserve temporairement la provenance. Nous n’utilisons aucun cookie de mesure d’audience et respectons les signaux DNT et GPC.

### Statistiche del sito

Solo il sito conta tramite Cloudflare le visualizzazioni, le interazioni e i clic verso lo Store. Salviamo totali orari per paese o area geografica, dominio di provenienza, campagna, pagina di ingresso, pagina attuale, pulsante dello Store e indizi di automazione. Il rilevamento può sbagliare. Le statistiche non contengono indirizzi IP né identificativi dei visitatori. All’arrivo di nuovi dati eliminiamo quelli più vecchi di 90 giorni. La scheda conserva temporaneamente la provenienza. Non usiamo cookie di analisi e rispettiamo DNT e GPC.

### Estatísticas do site

Apenas o site contabiliza visualizações, interações e cliques para a Store por meio da Cloudflare. Armazenamos totais por hora, país ou região, domínio de origem, campanha, página de entrada, página atual, botão da Store e sinais de automação. A detecção pode falhar. As estatísticas não contêm endereços IP nem identificadores de visitantes. Ao receber novos dados, excluímos os de mais de 90 dias. A aba mantém a origem temporariamente. Não usamos cookies de análise e respeitamos DNT e GPC.

### ウェブサイトのアクセス解析

ウェブサイトのみで Cloudflare を通じてページの閲覧、操作、ストアへのリンクのクリックを集計します。国や地域、参照元ドメイン、キャンペーン、最初に開いたページ、現在のページ、ストアのボタン、自動アクセスの兆候ごとに、1 時間単位の集計値を保存します。判定には誤りが生じることがあります。統計には IP アドレスや訪問者 ID を保存しません。新しいデータの記録時に 90 日を超えたデータを削除します。参照元はタブ内に一時保存します。解析用 Cookie は使用せず、DNT と GPC を尊重します。

### 웹사이트 방문 통계

웹사이트에서만 Cloudflare를 통해 페이지 조회, 상호 작용 및 스토어 링크 클릭을 집계합니다. 국가 또는 지역, 유입 도메인, 캠페인, 첫 페이지, 현재 페이지, 스토어 버튼 및 자동화 징후에 따라 시간별 합계를 저장합니다. 자동화 감지에는 오류가 있을 수 있습니다. 통계에는 IP 주소나 방문자 ID를 저장하지 않습니다. 새 데이터가 들어오면 90일이 지난 데이터를 삭제합니다. 유입 정보는 브라우저 탭에 임시 저장합니다. 분석용 쿠키를 사용하지 않으며 DNT와 GPC를 준수합니다.

### 官網流量統計

只有官網會透過 Cloudflare 統計網頁瀏覽、互動和商店連結點擊次數。我們依國家或地區、來源網域、推廣標記、入口頁、目前頁面、商店按鈕與自動化跡象，按小時彙整。自動化判斷可能有誤。統計資料庫不儲存 IP 位址或訪客識別碼，寫入新資料時會清除超過 90 天的統計。來源會暫存在瀏覽器分頁內。官網不使用分析 Cookie，並尊重 DNT 和 GPC 設定。
