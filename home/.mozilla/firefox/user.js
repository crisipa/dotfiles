// MOZILLA

/* Security/Referrer
 * 20241221
 * https://wiki.mozilla.org/Security/Referrer
 */

// referer 裁剪策略
// 0 不裁剪 默认
// 1 不含查询字符串
// 2 仅域名
user_pref("network.http.referer.trimmingPolicy", 2);
user_pref("network.http.referer.XOriginTrimmingPolicy", 2);

/* Tweaking preferences
 * 20251015
 * https://kb.mozillazine.org/Category:Tweaking_preferences
 */

// 连接数
// user_pref("network.http.max-persistent-connections-per-server", 16);
// user_pref("network.http.max-urgent-start-excessive-connections-per-host", 4);
// user_pref("network.http.max-persistent-connections-per-proxy", 16);

/* Category:Security and privacy-related preferences
 * 20251015
 * https://kb.mozillazine.org/Category:Security_and_privacy-related_preferences
 */

// punycode
user_pref("network.IDN_show_punycode", true);

//
/* archlinux wiki
 * Firefox
 * 20250308
 * https://wiki.archlinux.org/title/Firefox
 */

// 强制启用硬件 WebRender
user_pref("gfx.webrender.all", true);

// VAAPI 硬解
// user_pref("media.ffmpeg.vaapi.enabled", true);

// 强制视频硬解
// user_pref("media.hardware-video-decoding.force-enabled", true);

// 禁用来自 Firefox 的媒体条目
// user_pref("media.hardwaremediakeys.enabled", false);

// 页面主题
// 3 将跟随浏览器主题
// 2 将跟随系统的黑暗模式首选项
// 1 浅色模式
// 0 深色模式
user_pref("layout.css.prefers-color-scheme.content-override", 2);

// 在 PDF 查看器中并排查看两个页面
// user_pref("pdfjs.spreadModeOnLoad", 1);

// 允许多少字体替换来自 Fontconfig
// user_pref("gfx.font_rendering.fontconfig.max_generic_substitutions", 127);

// 使用系统的 emoji 字体
// user_pref("font.name-list.emoji", "emoji");

//
/* archlinux wiki
 * Firefox/Tweaks
 * 20250308
 * https://wiki.archlinux.org/title/Firefox/Tweaks
 */

// 禁用 使用推荐的性能设置
// user_pref("browser.preferences.defaultPerformanceSettings.enabled", false);

// 磁盘缓存
// 1 - 禁用
user_pref("browser.cache.disk.enable", false);
user_pref("browser.cache.memory.enable", true);
// 2 - 将磁盘缓存移动到内存中
// /run/user/UID/firefox
// UID : 用户 ID，可以通过 id -u 获取当前用户 ID
// user_pref("browser.cache.disk.enable", true);
// user_pref("browser.cache.disk.parent_directory", "/run/user/1000/firefox-cache");

// 会话信息记录间隔时间
// 1 分钟 60000 毫秒
// user_pref("browser.sessionstore.interval", 60000);

// 禁用pocket
user_pref("extensions.pocket.enabled", false);

//
/* archlinux wiki
 * Firefox/Privacy
 * 20250308
 * https://wiki.archlinux.org/title/Firefox/Privacy
 */

// Tracking protection
user_pref("privacy.trackingprotection.enabled", true);

// user agent
// user_pref("general.useragent.override", "Mozilla/5.0 (Wayland; Linux x86_64; rv:136.0) Gecko/20100101 Firefox/136.0");

// Encrypted Client Hello
// network.trr.mode need to 2/3
user_pref("network.dns.echconfig.enabled", true);
user_pref("network.dns.http3_echconfig.enabled", true);

// 禁用 webgl
// user_pref("webgl.disabled", true);

//
/* lite edit
 * 20250308
 */

// https://github.com/arkenfox/user.js/blob/master/user.js
// 20250308

// WebRTC

// 混淆本地地址
// user_pref("media.peerconnection.ice.obfuscate_host_addresses", true);
// 是否使用页面提供的服务器
// 与 relay_only 有关 (TURN)
// user_pref("media.peerconnection.use_document_iceservers", true);
// 指定相关服务器
// :)
// user_pref("media.peerconnection.default_iceservers", '');

// 如果有配置代理则强制通过代理进行连接
user_pref("media.peerconnection.ice.proxy_only_if_behind_proxy", true);
// 不使用本地(lan)地址
user_pref("media.peerconnection.ice.no_host", true);
// 仅默认地址
// 即默认用于发出连接的接口地址
user_pref("media.peerconnection.ice.default_address_only", true);
// 通过中转服务器(TURN)连接
// 仅向中转服务器暴露地址
// 未配置中转服务器则不启用webrtc
// user_pref("media.peerconnection.ice.relay_only", true);
// 通过代理服务器连接
// 未配置代理则不启用webrtc
// user_pref("media.peerconnection.ice.proxy_only", true);
// 完全禁用 WebRTC
// user_pref("media.peerconnection.enabled", false);

// 关闭剪切板事件
// 阻止网页知晓复制行为
user_pref("dom.event.clipboardevents.enabled", false);

// 禁用网页自定义右键功能菜单
// 浏览器右键菜单在最前端
// user_pref("dom.event.contextmenu.enabled", false);

// 禁用 WebAssembly
// user_pref("javascript.options.wasm", false);

// 禁用 JS jit 优化
user_pref("javascript.options.ion", false);
// 禁用 wasm jit 优化
user_pref("javascript.options.wasm_optimizingjit", false);

// 禁用 jit
// 会影响性能
// user_pref("javascript.options.ion", false);
// user_pref("javascript.options.baselinejit", false);
// 使扩展可使用jit
// user_pref("javascript.options.jit_trustedprincipals", true);

// fingerprint
user_pref("privacy.fingerprintingProtection", true);
// trackingprotection
user_pref("privacy.trackingprotection.cryptomining.enabled", true);
user_pref("privacy.trackingprotection.fingerprinting.enabled", true);

// https://github.com/pyllyukko/user.js/blob/master/user.js
// 20250308

// 地址栏不隐藏 http://
user_pref("browser.urlbar.trimURLs", false);

// self use
// 20250308

// 减少
user_pref("browser.sessionhistory.max_entries", 16);
user_pref("browser.sessionhistory.max_total_viewers", 4);

// 内存控制
// 冻结标签页？
user_pref("browser.tabs.unloadOnLowMemory", true);
// 开始回收内存时的可用内存
// user_pref("browser.low_commit_space_threshold_mb", 1024);
// 开始回收内存时的可用内存百分比
// user_pref("browser.low_commit_space_threshold_percent", 10);

user_pref("privacy.userContext.enabled", true);
user_pref("media.suspend-background-video.enabled", true);
// user_pref("layers.acceleration.force-enabled", true);

// 阻止自动从操作系统导入证书
// 在 windows 上可能不起作用
user_pref("security.certerrors.mitm.auto_enable_enterprise_roots", false);
user_pref("security.enterprise_roots.enabled", false);

// need to false for adguard
// user_pref("network.http.http3.disable_when_third_party_roots_found", false);

// Happy Eyeballs
// from ietf
user_pref("network.http.happy_eyeballs_enabled", true);
// 解析延迟
// 先收到有效的IPv4 A响应后等待IPv6 AAAA解析的时间
// 单位毫秒
user_pref("network.http.happy_eyeballs_resolution_delay", 10);
// 连接尝试延迟
// 每个连接尝试之间的时间间隔
// 需大于100毫秒？
// user_pref("network.http.happy_eyeballs_connection_attempt_delay", 200);
