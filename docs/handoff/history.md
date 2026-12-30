# Cedar Trips 推进历史

本文件记录已发生的工作和已决定的边界。未来工作见 [roadmap](roadmap.md)，当前日期快照见 [交接](README.md)。更新于 2026-11-21，更早的验收链接保留当时状态。

## 2026-11-19：实测跨州补稿

## 2026-11-19：多语言路由与译文自动化

- 增加 12 个语言注册记录，保留英语根路径，新增 11 个语言前缀及 RTL Arabic 元数据。首页、目录、专题、站务页和旧金山专题都有静态语言路由，文章译文使用独立 Markdown 集合。
- 加入 `sourceDigest` 与补充景点数据指纹、来源新鲜度和事实冲突门禁。33 份首批景点译文覆盖 Grand Canyon、Yellowstone、Yosemite 和 11 种新增语言。本地实际来源报告通过后已提升为 `published`，未改变英文发布账本。
- 语言切换、导航和页脚使用本地路径与标签。页面生成 `lang`、`dir`、canonical、Open Graph、双向 `hreflang`、`x-default` 和 sitemap alternates。修复 Astro 内容归一化造成的来源指纹误差，并增加过期译文不生成路由的检查。
- 更新 `cedar-trips` 定时任务，在英文发布和景点补稿之后每轮计划最多四篇英文原文的译文，逐项复核官方来源后独立提交。检查通过 `npm run check`、168 项测试、生产 176 页和预览 182 页静态校验。
- PR #60 已合并到 `main`，提交 `94572b4` 的 GitHub verify 和 Cloudflare production build 成功。正式 HTTP 验收核对了 `/es/destinations/grand-canyon/`、`/ar/destinations/yosemite/`、`/zh-hans/destinations/yellowstone/`、本地 JPEG 和 sitemap。sitemap 返回 175 个唯一 URL，Grand Canyon 的 12 个语言版本均已列出。

## 2026-11-20：定时任务完成第四篇译文补齐

- 定时任务读取 main `81970c6` 并确认景点待发队列为六篇，没有补稿候选。翻译计划选择 Grand Canyon、旧金山 cable car、Yellowstone 和 Yosemite，只有旧金山 cable car 的 11 个语言版本缺失。
- 生成并保存 11 份译文，来源 `sfmta-cable-cars` 与 `sfmta-f-line` 的当前报告在 24 小时内且 unchanged，11 份译文全部通过指纹、来源、内容质量和发布门禁。内容提交为 `0076aa0`，没有修改英文发布账本或英文配额。
- `npm run verify`、预览构建和静态校验通过。GitHub verify、Cloudflare production build 成功。正式站西班牙语和阿拉伯语译文返回 200，sitemap 现有 186 个唯一 URL。

## 2026-11-20：多语言 UI 视觉与文案修正

- 用户反馈语言切换平铺且页面残留英文。将语言入口改为右上角原生下拉，使用紧凑菜单、当前语言状态、键盘焦点、RTL 定位和移动端布局，修正下拉菜单被主导航通用 CSS 覆盖的问题。
- 本地化跳转正文、预览提示、页脚免责声明、Cookie 控件、文章事实复核提示、图片署名、类别和来源检查标签。没有对应译文的动态事实在非英语页面显示本地化的官方来源复核提示，避免直接混入英文断言。
- PR #63 和 #64 合并后，GitHub verify 与 Cloudflare production build 均成功。正式站西班牙语首页、景点页和阿拉伯语攻略页返回 200，均只显示一个语言下拉，sitemap 保持 186 个唯一 URL。

- 实际发现尚未覆盖的州与公园候选。通过入队入口录入 Acadia National Park 和 Hot Springs National Park 及其授权实景照片，储备达到六篇。已核对固定证据、原图身份与哈希，并保留两篇 `review` 与所有发布记录。

## 2026-11-19：自动补充景点待发队列

- 按用户要求实现景点队列的补稿流程。队列低于六篇可用待发稿时，优先从覆盖较少的美国州发现 NPS 景点，校验官方资料、证据和真实 Commons 照片。通过的材料单独入队，发布继续按当日配额逐篇验证。
- 本轮已实测 Commons 景点检索、精确文件授权记录及原图获取。Acadia National Park 候选照片通过原图 SHA-1 核验，规范化为 2141 × 1600 JPEG 并生成独立本地 SHA-256。 [Commons 文件页](https://commons.wikimedia.org/wiki/File:Granite_sea_cliffs_and_surf_along_Ocean_Path,_Acadia_National_Park,_Maine.jpg)

## 2026-11-19：发布配额调整

- 用户要求 11 月 19 日额外推进一篇，自 11 月 20 日开始按北京时间自然日安排有条件的一至三篇发布，上限为每天三篇。选题、证据、质量和正式部署验收继续适用。切换前，11 月 19 日的三篇已占满当时的滚动七天额度。
- 优胜美地以单日过渡名额发布至 `main` 的 `4085f71`。正式页、封面、响应式配图和 sitemap 均已核对。

## 2026-11-19：筛选体验修正与黄石发布

- 景点筛选替换为主题下拉菜单，留出箭头内边距，支持键盘和减少动态效果。走查发现并修正了窄屏搜索溢出与重置焦点、移动导航点击区域及面包屑换行。Chrome 对 26 个预览页面和六种视口宽度完成横向溢出检查。
- 按用户要求触发一次现有自动发布流程，选中 Yellowstone 并以 `manualApproval=false` 随 `108e8fd` 发布。黄石四项 NPS 来源匹配基线，全部 56 项来源的报告含 47 项匹配、9 项既有不可用、零证据冲突。该次 [GitHub CI](https://github.com/jageros/travel/actions/runs/44497205204) 和 Cloudflare 生产构建成功，正式页、响应式配图和 sitemap 均已验证。

## 2026-11-19：美国景点改版

- 完成美国景点首页、地区与类别筛选、景点文章模板和结构化数据。首批八处景点采用真实授权照片，七篇新稿进入待发布内容目录。Golden Gate Bridge 增加独立景点亮点，原 Markdown 指纹与历史账本保留。
- 为首批景点登记 27 个官方页面，用即时抓取核对基线和登记证据。隔离运行验证了 47 个来源结果，既有九个 BART/Clipper 来源仍返回 403。隔离自动发布选择 Grand Canyon，生成一条 digest 一致、无人审批的发布账本记录。
- 增加当前会话的定向选题、受控草稿接收和单篇发布命令。搜索匹配使用真实导入数据，未匹配时按编辑优先级排序。

## 2026-11-19：首次当前会话自动发布

- `cedar-trips` scheduled task 首次完成来源抓取、选题排序、当前会话模型生成、自动发布和生产验证。按真实导入的 Search Console 机会排序后，符合来源和事实门禁的 `sf-cable-car-vs-historic-streetcar` 自动发布，`manualApproval=false`，`articleDigest=fea4b013debbb0ade3eb35b3ed2f45e09818ed1daf284258485b0806f0c86ca7`。
- 来源报告捕获于 `2026-11-19T02:34:04.369Z`，20 个来源 unchanged，9 个 BART/Clipper 官方来源返回 HTTP 403 并保持 unavailable，0 个 evidence conflict。受阻来源没有被当作已核验数据。
- 本地生产验证通过，内容 7 篇，Astro 60 文件零诊断，138/138 测试，生产构建 18 页。提交 `d80a156` 的 GitHub `verify` 和 Cloudflare Workers 生产 build 均成功。首页、sitemap、新文章页返回 200，未知路径返回 404。

## 2026-11-18：切换到当前会话自动化

- 按用户要求移除 GitHub editorial workflow 的模型/API 发布依赖，改由当前 Codex 会话的 `cedar-trips` scheduled task 每日 09:15 Asia/Shanghai 在本地项目执行来源抓取、选题、生成、验证和 `main` 提交。当前路径不需要 `DRAFT_API_KEY`。
- `.github/workflows/editorial.yml` 现在只提供手动触发的只读来源诊断和生产验证，不会生成文章、提交或推送。
- PR [#52](https://github.com/jageros/travel/pull/52) 通过 `verify` 和 Cloudflare 预览检查后以 squash 方式合并，`main` 为 `aac2579`；合并后的 `Content and site checks` run [44261703797](https://github.com/jageros/travel/actions/runs/44261703797) 成功。首次 scheduled task 实际发布结果和对应 Cloudflare 生产活动版本仍待观察。

## 2026-11-17：自动发布机制改造

- 按用户决定，将 editorial workflow 从“监测 → review PR → 人工审批/合并”改为 `main` 上的自动流程。workflow 现在抓取登记的官方来源，按 `automation/gsc-opportunities.json` 对 `ready` 主题排序，调用已配置的服务端模型生成一篇文章，运行生产验证，并在成功且 main 未发生竞态时直接提交 `main`。
- 发布账本改为 `requiredManualApprovals: 0`、`fullyAutomatic: true`。历史五篇人工批准和既有发布记录原样保留，后续自动发布记录 `manualApproval: false` 与精确 `articleDigest`。
- changed 来源自动推进仅限于抓取成功、登记 evidence 全部存在且来源不含人工事实的情况。证据缺失、人工事实、不可用来源、过期事实、重复、质量或构建失败继续阻止该次发布并进入队列。
- 增加 Search Console 机会排序、自动来源 baseline 测试、无人工批准发布测试和 main 直写 workflow 测试。清理 Astro/Vite 忽略缓存后，内容校验、Astro 检查、137 个测试、生产构建和静态验证均通过。
- 本地提交最初被远端 source-health 提交阻塞，随后 fetch、rebase 到 `05bc210` 后以 `0b946d2` 推送到远端 `main`。交接文档随后以 `d42fe76` 更新。对应的 required CI run `44074195972` 和 Cloudflare Workers build check `fc01f963-d659-4230-99c5-81c6ae070d47` 均成功。尚未独立确认 Cloudflare 活动版本和 100% 流量分配；生产首页、sitemap 和未知路径的只读 HTTP 检查分别为 200、200/12 URLs、404。
- 当前会话创建了 `cedar-trips` Codex scheduled task，计划每日 09:15 Asia/Shanghai 在本地项目中使用当前会话模型执行来源抓取、选题、生成、验证和 main 提交。GitHub editorial workflow 已改为只读 source diagnostics，避免与当前会话任务重复发布。

## 2026-10-19：内容与技术方向

- 原站以 100 条很短的景点种子为主，卡片打开 Google 搜索，存在打断点击的广告链、缺失 SEO 文件和未统一管理的外链图片。
- 决定面向美国英语读者，围绕具体旅行决策建设内容站；比较旧金山无车游、西南国家公园、纽约低预算三个候选主题，选择旧金山作为编辑可行性起点。没有编造搜索量或关键词难度。
- 改为 Astro 静态页面 + React 搜索 + Markdown；建立 topics/guides/destinations、SEO 模板、真实 404、来源事实、照片许可、信任说明和可控广告/统计组件。
- 前五篇人工确认精确版本，之后按质量/来源门禁自动发布；每滚动七天最多三篇，质量优先。见 [关键词研究](../keyword-research.md)、[自动化](../automation.md)。

## 2026-10-20：首五篇批准与首发

- jageros 确认五篇精确稿件；实际 digest 和 reviewer 登记于 `automation/editorial.json`，逐篇内容与照片边界见 [首五篇审阅包](../first-five-review.md)。批准不等于发布。
- 首批总览、BART/Muni/Clipper、SFO 行李接驳三篇于 `2026-10-20T12:18:20.750Z` 实际发布。另两篇当时等待配额；这一等待状态已于 10 月 28 日结束。
- 补上许可明确的本地真实照片及作者、Commons 文件页、许可、原图校验值；不把历史照片当成今日服务证据。
- 新品牌 **Cedar Trips**、主站 **https://www.cedartrips.com**。Search Console 加入新域；GA4 新建独立 property 559805493，避免与其他网站混合。
- 旧旅游域没有经营积累，用户决定删除 travel CNAME 并接受通配符回落，不要求迁移跳转；不修改 mumasir.com 其他站点。新域裸域保留到 www 的 308。
- 用户授权 Actions 建 PR、仓库 auto-merge、main 必过 verify；专用 Editorial GitHub App 仅限 travel，私钥留 Actions Secret。不是整个账号的无限权限。见 [首发记录](../launch-status-2026-10-20.md)。

## 2026-10-21：自动化验收与 Cloudflare 迁移

- 实际跑通来源监测 → App PR → 必过 CI → 普通受保护自动合并 → 部署。未把源基线变更纳入自动接受。
- 按用户决定从 Vercel 全迁 Cloudflare Workers Static Assets + Builds；先部署验收，再切 DNS，随后删除 travel Vercel 项目及历史部署，不设保留期。不影响其他项目/共享集成。
- 统一 www canonical；生产/预览隔离、安全头、缓存、真实 404、Cloudflare 分支预览完成。首次迁移时仍是三篇/sitemap 九条，是当时快照。
- 建立后续八个独立简报的官方资料与事实，使初始五篇可扩展至约十三篇；另三个重叠简报待评估。滨水区稿进入 review。
- 建立移动实验室基线并实测响应式图片优化；不是已获得生产真实用户 INP。
- 此时 GSC 数据仍 processing，GA 数据很小且为 Direct/验收兼容访问；无自然增长或广告收入结论。
- 详见 [迁移验收](../cloudflare-migration-2026-10-21.md)、[自动化验收](../automation-acceptance-2026-10-21.md)、[增长运营](../growth-operations-2026-10-21.md)、[移动性能](../mobile-performance-2026-10-21.md)。

## 2026-10-26：首次可下载搜索数据与来源处理

- 实际 GSC 可用日行为 10 月 19–23 日：40 展示、0 点击；7 条披露查询词合计 11 展示、0 点击。只导入真实导出，原始文件留 ignored artifacts。
- 修复来源状态历史混合时间的严格分类及 PR head 短暂不匹配的有限重试，并保留完整本轮 source snapshots，帮助逐项语义审核。没有自动接受新哈希。
- PR #23 正常合并 `211fb45`；监测 run #13、状态 PR #24 合并 `48e39d4` 并部署，恢复自动链路。
- 用户确认 8 项源基线更新；PR #25 后与自动监测状态发生两文件冲突，按已批准基线和真实最新捕获处理后由用户确认已合并。不得把 changed 健康行直接当成 unchanged。
- 两条 Sausalito 人工事实 10 月 24 日到期，未续期。见 [周复盘](../weekly-review-2026-10-26.md)、[来源审核](../source-review-2026-10-26.md)。

## 2026-10-28：首五篇全部发布，滨水区成为第六篇

- 用户确认来源审阅版本 `18f513c` 的 8 项更新；PR #29 正常合并，9 条事实语义不变。见 [逐源记录](../source-review-2026-10-28.md)。
- 用户手动启动既有发布 workflow；PR #30 受保护合并，main 为 `2b5cec0`。当天捕获 29 unchanged、无 conflict，保留原五个文章 SHA 与人工批准。
- Muni 比较、Golden Gate 指南于 `2026-10-28T08:54:28.653Z` 实际发布；首五篇完成后，滨水区按现有规则同轮自动发布。后三篇恰好占用滚动七天三篇额度，滨水区 `manualApproval=false`，没有审核人伪造。
- Cloudflare 正式 build `adc81a68` 成功，活动版本 `6eefb799` 100%；6 篇 200、静态正文/图片许可、sitemap 12、未知 404、同意后 GA 配置和广告关闭已验收。
- 曾有预览 build `2f7d49f4` 在 GitHub 仓库拉取阶段失败；重试 `d20d5a5f` 成功，unique version `c0bfcef1` 的实际 HTTP 预览 noindex、无 GA/广告、空 sitemap、未知 404。该旧失败已经恢复，不要反复当成当前生产故障。
- Google 当天实时测试可抓取两篇新页；当时尚不能说已收录。一次性首五篇验收自动化完成后删除，保留每周复盘。

## 2026-11-02–03：真实周复盘与未提交候选

- 11 月 2 日 GSC 下载实际日行为 10 月 19–30 日：151 展示、0 点击；SFO/行李页 124 展示。披露 10 个查询词合计 16 展示，不等于属性总量。Muni/Golden 个别 URL 检查已收录，汇总报告仍落后。
- GA4 实际 10 月 26 日–11 月 1 日只有 1 个 Direct session，未见 Organic Search 行；不当作自然流量增长。没有广告平台收入/成本账单，不计算 RPM/净收益。
- 现有 SFO 内容已覆盖早期查询意图，不因单次展示创建重复机场文章。准备 cable car 与 historic streetcar 的独立 review 稿及真实查询词更新。
- 候选在 `61f196f` 内容基线上通过 135/135 本地测试及生产/预览静态检查；**未创建远程分支/PR，未有该候选远程必过 CI 或真实 Cloudflare 预览**。源健康旧于 24 小时时仍正确阻止发布。
- 仓库短暂改 private 后连接器读 404，改回 public 后读恢复；11 月 3 日 main 为 `6341bfa`，写分支仍 403，内置浏览器 origin gate 仍拒绝。用户的权限截图显示始终允许；具体工具/界面不一致原因未确认。没有改用 SSH/CDP/其他浏览器绕过。
- 11 月 2 日实际 Cloudflare 生产 `61f196f` build `5431e6c3` 成功，活动版本 `356c28cf` 100%。这是最后一次此会话查看到的 100% 活动分流，不是 11 月 5 日重新验收。

## 2026-11-05：仓库接续记录

- 按用户要求新增根目录 Codex 入口、当前交接、历史与路线图；把原 ignored ZIP 中的候选文本保存到受版本管理的 `docs/handoff/pending/`，保持非生产状态。
- 只读核对远端 main `7db90ca`、来源 19 unchanged/10 changed/0 conflict、账本仍 6 篇/5 批准、open PR 为空、Cloudflare 对应 build check success；没有把它称为今日生产 HTTP/活动分流验收。
- 本次不更改文章、事实基线、事实日期、发布账本、广告或部署。交接文件的提交/远端同步结果以最终实际 Git/PR 记录为准；仅本机保存不意味着另机已可 clone。
- 本次通过既有连接器尝试创建 `codex/project-handoff-2026-11-05` 分支仍返回 403，未创建远端分支或 PR；没有改用其他访问通道绕过。文件先保存在本地受版本管理的独立提交，远端同步待完成。

## 2026-11-05（后续）：本地分支合并与清理

- 用户要求核对所有本地改动、合并至 main 并只保留 main。开始时主工作区 clean，20 个本地分支中 18 个非 main 分支均已成为 main 的真实祖先；没有需要重新应用的旧内容。
- 唯一未合入分支是 `codex/project-handoff-2026-11-05`，提交 `e5ee3a48a46e043082fcec8e779bf572978bd996`。本地 main 从 `2b5cec0` 快进到该提交，保存全部项目交接文件和非生产候选文本。
- 对照清理前快照验证全部分支 tip 均可从 main 到达，且六篇现有文章、照片许可登记、批准/发布账本、来源/健康/待审状态共 11 个 Git blob 未变。使用安全的 `git branch -d` 删除全部 19 个已合并本地分支，只保留 main；不丢弃提交历史。
- 保留 detached worktree、ignored 原始证据和已有本地配置。本轮无网络 Git 操作，不修改或删除远端分支，不部署、不发布文章，也不把本地旧 `origin/main` 当作服务器最新状态。
- 完整分支名和清理前 tip 清单保留于 ignored `artifacts/local-branch-consolidation-2026-11-05/`。本记录随本地 main 保存；远端同步仍走正常受保护流程。

## 2026-11-21：简化语言切换按钮

- 移除按钮前的「文」图标和圆形装饰，保留当前语言名、箭头和菜单入口。

## 2026-11-21：三篇英文景点、队列补稿与译文上线

- 按当天配额逐篇发布自由女神像、国家广场和肯尼迪航天中心；三个提交分别经过全量本地验证、GitHub CI、Cloudflare 生产构建及线上核验。发布账本保留实际时间与原文指纹。
- 补稿提交 `48076f6` 仅追加三篇景点 `review` 稿件、三张本地 JPEG 及配套登记，队列从三篇恢复至六篇。Commons 照片来自 [甘尼森黑峡谷](https://commons.wikimedia.org/wiki/File:BlackCanyonoftheGunnisonNationalPark.jpg)、[哈莱阿卡拉](https://commons.wikimedia.org/wiki/File:Haleakala_National_Park_Crater.jpg)和 [印第安纳沙丘](https://commons.wikimedia.org/wiki/File:Part_of_the_Dunes_Succession_Trail_at_West_Beach,_Indiana_Dunes_National_Park.jpg)。正式站三篇待发稿均返回 404。
- 三篇新英文稿的 33 份译文在 `46a60d0` 独立发布。译文按原文逐节核对，保留官方链接，发布前通过来源、事实、原文指纹和构建检查。线上核验全部 33 个译文地址，sitemap 含 222 个唯一 URL。[CI](https://github.com/jageros/travel/actions/runs/44850146138/job/136679311051)

## 2026-11-23 每日发布、补稿和多语言维护

- 从远端 `e77c07b` 重新执行当日门禁。11 月 22 日中断的巴尔博亚发布仅存在于本地。留存待查补丁后，按 11 月 23 日账本重新计算额度、抓取官方来源并正式发布。
- 英文发布顺序为巴尔博亚公园（`31467d6`）、旧金山 F 线海滨无台阶出行指南（`dc82b41`）、阿卡迪亚国家公园（`3ee28dd`）。均通过对应提交的 GitHub 和 Cloudflare 检查及生产 HTTP、配图、canonical、sitemap 检查。F 线指南有往返停靠站与步行路线核对表，分享图使用登记的 Golden Gate JPEG。 [巴尔博亚](https://www.cedartrips.com/destinations/balboa-park/) · [F 线指南](https://www.cedartrips.com/guides/sf-waterfront-step-free-transit-planning/) · [阿卡迪亚](https://www.cedartrips.com/destinations/acadia-national-park/)
- 补稿提交 `7a4fa08` 追加 Effigy Mounds National Monument 和 Lincoln Home National Historic Site，把可用队列从四篇补到六篇。两张 Commons 照片均为 CC BY-SA 4.0 实景图，已核对作者、原图哈希和主体。发布账本保持原样，待发页经核对返回 404。 [Effigy Mounds 封面](https://commons.wikimedia.org/wiki/File:Great_Bear_Mound_Group,_North_Unit,_Effigy_Mounds_National_Monument.jpg) · [Lincoln Home 封面](https://commons.wikimedia.org/wiki/File:Lincoln_Home_1.jpg)
- 译文提交 `ded7480` 发布 33 份译文。计划选出的第四篇 Kennedy Space Center 已有全套译文。110 份译文校验、168 项测试通过，生产和预览分别核验 259 和 265 页。正式站核对全部 36 个对应语言页面及其双向 hreflang，sitemap 共 258 个唯一 URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45099371377/job/137446408917)

## 2026-11-24 每日发布、补稿和多语言维护

- 从 `9467f4b` 同步主分支，按当日配额依次发布温泉国家公园（`ea7af61`）、甘尼森黑峡谷国家公园（`dd3731f`）和哈莱阿卡拉国家公园（`401e33f`）。每篇都在对应 GitHub 和 Cloudflare 检查完成后验收了正式页面、配图、canonical 与 sitemap。 [温泉国家公园](https://www.cedartrips.com/destinations/hot-springs-national-park/) · [甘尼森黑峡谷](https://www.cedartrips.com/destinations/black-canyon-of-the-gunnison-national-park/) · [哈莱阿卡拉](https://www.cedartrips.com/destinations/haleakala-national-park/)
- 补稿 `dcde7cc` 追加 Andersonville National Historic Site、City of Rocks National Reserve 和 Brown v. Board of Education National Historical Park。从三篇补到六篇，发布账本保持原样，三篇待发页在线上均返回 404。Commons 实景图核对了主体、作者、许可和原图校验值。 [Andersonville 封面](https://commons.wikimedia.org/wiki/File:Andersonville_National_Historic_Site,_GA,_US.jpg) · [City of Rocks 封面](https://commons.wikimedia.org/wiki/File:City_of_Rocks_7.jpg) · [Monroe School 封面](https://commons.wikimedia.org/wiki/File:Monroe_School_Brown_v._Board_of_Education_IMG_5325.jpg)
- 译文 `0a6c861` 发布 33 份。现有 143 份译文全部通过校验，168 项测试通过，生产 295 页和预览 301 页静态核验完成。生产检查覆盖这轮三篇原文和全部译文的 36 个链接、双向 hreflang 和配图，sitemap 共 294 个唯一 URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45305765865/job/138149107645)

## 2026-11-25 每日发布、补稿和多语言维护

- 从 `d37e170` 同步主分支。印第安纳沙丘国家公园（`2233da6`）、林肯故居国家历史遗址（`21a3380`）和 Effigy Mounds 国家纪念地（`9e65caf`）依次通过发布门禁及对应提交的 GitHub、Cloudflare 和正式站验收。 [印第安纳沙丘](https://www.cedartrips.com/destinations/indiana-dunes-national-park/) · [林肯故居](https://www.cedartrips.com/destinations/lincoln-home-national-historic-site/) · [Effigy Mounds](https://www.cedartrips.com/destinations/effigy-mounds-national-monument/)
- 补稿 `744f897` 追加 Mammoth Cave National Park、Cane River Creole National Historical Park 和 Adams National Historical Park。核对了九项 NPS 来源及三张 Commons 实景图的主体、作者、许可和原图校验值，发布账本保持原样。队列恢复至六篇，三个待发页在正式站返回 404。 [猛犸洞封面](https://commons.wikimedia.org/wiki/File:Travertine_speleothem_(Crystal_Lake-Rainbow_Dome_area,_Mammoth_Cave,_Kentucky,_USA)_2_(25075689038).jpg) · [Oakland Plantation 封面](https://commons.wikimedia.org/wiki/File:Oakland_Plantation_Cane_River_Creole_2022.jpg) · [Peacefield 封面](https://commons.wikimedia.org/wiki/File:Gardens_at_the_Old_House,_Adams_National_Historical_Park,_Quincy_MA.jpg)
- 译文 `8cbc8c4` 发布 33 份。计划返回的第四篇甘尼森黑峡谷已有全套译文。176 份译文校验和 168 项测试通过，生产与预览分别验证 331、337 页。生产检查覆盖新增原文和译文的 36 个页面、双向 hreflang 与配图，sitemap 共 330 个唯一 URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45528107207/job/138916374032)

## 2026-11-26 每日发布、补稿和多语言维护

- 从 `fba3a4c` 同步主分支，按当日配额依次发布 Andersonville（`b26a22a`）、City of Rocks（`2a34f5c`）和 Brown v. Board of Education（`b9f8b18`）。三篇均通过对应提交的 GitHub、Cloudflare 和正式站页面、配图、canonical、sitemap 核验。 [Andersonville](https://www.cedartrips.com/destinations/andersonville-national-historic-site/) · [City of Rocks](https://www.cedartrips.com/destinations/city-of-rocks-national-reserve/) · [Brown v. Board of Education](https://www.cedartrips.com/destinations/brown-v-board-of-education-national-historical-park/)
- 补稿 `178f323` 追加 Antietam National Battlefield、Isle Royale National Park 和 Voyageurs National Park。核对了九项 NPS 来源及三张 Commons 照片的主体、作者、许可、原图校验值。队列恢复至六篇，发布账本保持原样，三个待发页在线上返回 404。 [Antietam 封面](https://commons.wikimedia.org/wiki/File:Miller_Farm_Antietam_MD1.jpg) · [Isle Royale 封面](https://commons.wikimedia.org/wiki/File:Rock_Harbor_Lighthouse_at_Isle_Royale_National_park.jpg) · [Voyageurs 封面](https://commons.wikimedia.org/wiki/File:Sunrise,_Rainy_Lake.jpg)
- 译文 `c85fba0` 发布 33 份。第四篇 Effigy Mounds 已有全套译文。209 份译文与 168 项测试通过，生产和预览分别验证 367、373 页。生产检查覆盖新增原文和译文的 36 个页面、双向 hreflang 及配图，sitemap 共 366 个唯一 URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45737051849/job/139632707073)
- Clipper 的无接触支付、青少年与长者、支付方式三个已登记来源恢复并与基线匹配。六个 BART 来源仍不可用，相关选题继续由来源和事实门禁处理。

## 2026-11-27 每日发布、补稿和多语言维护

- 同步 `40c6262`，补验 11 月 26 日交接提交的 GitHub 和 Cloudflare 检查均通过。当天发布前的正式站基线包含 366 个 sitemap URL。 [11 月 26 日交接 CI](https://github.com/jageros/travel/actions/runs/45737463899/job/139634042243)
- 依次发布 Mammoth Cave（`c04ab01`）、Cane River Creole（`1fcc877`）和 Adams（`a553806`）。逐篇通过对应提交的 GitHub、Cloudflare 和正式页面、配图、canonical、sitemap 核验。 [猛犸洞](https://www.cedartrips.com/destinations/mammoth-cave-national-park/) · [Cane River Creole](https://www.cedartrips.com/destinations/cane-river-creole-national-historical-park/) · [亚当斯](https://www.cedartrips.com/destinations/adams-national-historical-park/)
- 补稿 `84d7574` 追加 Glacier National Park、Agate Fossil Beds National Monument 和 Great Basin National Park。核对了九项官方来源和三张照片的主体、署名、许可、原图校验值。队列恢复至六篇，发布账本保持原样，三个待发页线上返回 404。 [Lake McDonald 封面](https://commons.wikimedia.org/wiki/File:Lake_McDonald,_Glacier_National_Park,_Montana_USA.jpg) · [Niobrara River 封面](https://commons.wikimedia.org/wiki/File:Niobrara_River_(Agate_Fossil_Beds_National_Monument,_Nebraska,_USA)_2_(24434017679).jpg) · [Great Basin 封面](https://commons.wikimedia.org/wiki/File:Great_Basin_National_Park_-_53837528271.jpg)
- 译文 `407aadb` 发布 33 份。计划中的第四篇 Andersonville 已有全套译文。242 份译文与 168 项测试通过，生产与预览分别核验 403、409 页。正式站检查覆盖当日 36 个语言页面、双向 hreflang 和配图，sitemap 共 402 个唯一 URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45923454174/job/140259285026)

## 2026-11-27 首页展示最新景点

- 英文和译文首页按英文原文的账本发布时间选取首屏与近期景点卡片。同日发布按账本精确时间排序，缺少账本时间时使用文章发布日期。各语言只展示已发布且指纹匹配的译文。景点目录继续使用其原有顺序。
- 回归测试覆盖同日排序、发布日期回退、首屏与卡片去重、预览排除待审稿及缺译回退。本地全量校验、168 项测试、生产与预览静态核验通过。浏览器检查英文桌面与手机首屏，以及阿拉伯语手机布局和图片加载。

## 2026-11-28 每日发布、补稿和多语言维护

- 从首页修改提交 `9e5107a` 同步 `main`。安提坦（`16e1032`）、皇家岛（`90d0032`）和航海家（`1281298`）按当天剩余名额逐篇通过来源和发布门禁。每次部署后核对了对应攻略、封面、canonical、sitemap 及首页首屏，再推进下一步。 [安提坦 CI](https://github.com/jageros/travel/actions/runs/46092766307/job/140817235070) · [皇家岛 CI](https://github.com/jageros/travel/actions/runs/46093148684/job/140818448097) · [航海家 CI](https://github.com/jageros/travel/actions/runs/46093454441/job/140819422700)
- `454543b` 追加 Brices Cross Roads National Battlefield Site、Gateway Arch National Park 和 Carlsbad Caverns National Park。常规 HTTPS 代理恢复了 Commons API 的连接，七项官方来源与三张照片通过原有门禁。Birmingham 和 Denali 的备选照片元数据未通过景点匹配，Coltsville 的备选照片未通过复用门禁，本轮用符合条件的其他景点补齐。三个新稿保持 `review`，页面返回 404，发布账本逐项一致。 [战场纪念碑封面](https://commons.wikimedia.org/wiki/File:Brice%27s_Cross_Roads_Battlefield_Monument.jpg) · [拱门封面](https://commons.wikimedia.org/wiki/File:The_Gateway_Arch_in_St._Louis,_Missouri,_United_States.jpg) · [洞窟封面](https://commons.wikimedia.org/wiki/File:Carlsbad_Caverns_National_Park_and_White%27s_City,_New_Mexico,_USA_-_48345330467.jpg)
- `1032bdb` 独立发布三篇新原文的 33 份译文，计划中的第四篇 Adams 已覆盖全部语言。发布检查后重新读取翻译计划，四篇均已齐备。线上核对 36 个文章地址和 12 个首页，确认首屏随译文部署更新为航海家国家公园。 [译文 CI](https://github.com/jageros/travel/actions/runs/46094001084/job/140821103850) · [sitemap](https://www.cedartrips.com/sitemap.xml)

## 2026-11-29 每日发布、补稿和多语言维护

- 从 `eef05c6` 同步 `main`。Glacier（`d102b0a`）、Agate Fossil Beds（`1b65d99`）和 Great Basin（`2dc1d41`）依次通过发布门禁，各自完成对应 GitHub 检查、Cloudflare 部署及正式页、配图、canonical、sitemap 和英文首页核验。 [Glacier CI](https://github.com/jageros/travel/actions/runs/46210290926/job/141182254102) · [Agate Fossil Beds CI](https://github.com/jageros/travel/actions/runs/46210637139/job/141183342991) · [Great Basin CI](https://github.com/jageros/travel/actions/runs/46210964073/job/141184346813)
- 补稿 `5919306` 含 Saint-Gaudens National Historical Park、Cape Hatteras National Seashore 和 Theodore Roosevelt National Park。官方证据、照片主体与许可、原图校验和及本地 JPEG 通过核验。三个稿件保留 `review`，发布账本逐项一致。 [Aspet 封面](https://commons.wikimedia.org/wiki/File:Saint-Gaudens_National_Historic_Site_-_Aspet_front_from_green.JPG) · [海角灯塔封面](https://commons.wikimedia.org/wiki/File:Cape_Hatteras_Lighthouse_from_beach_02.jpg) · [小密苏里河封面](https://commons.wikimedia.org/wiki/File:Little_Missouri_in_Theodore_Roosevelt_NP_ND1.jpg)
- `d06b997` 独立发布 33 份译文，最近四篇原文的翻译计划已无待办。对应 GitHub 和 Cloudflare 均通过，正式站核验 36 个文章地址与 12 个首页。所有首页首屏指向大盆地国家公园攻略。 [译文 CI](https://github.com/jageros/travel/actions/runs/46211376325/job/141185649376) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 布朗诉教育委员会国家历史公园访客页更新了概况入口说明，原证据片段缺失。来源监控记录一项冲突，旧证据与基线留待重新核验。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)

## 2026-11-30 每日发布与部署阻塞

- 从 `47ab97b` 同步主分支。Brices Cross Roads（`5cdcfac`）通过逐篇发布和正式站验收，首页指向新攻略，sitemap 由 474 个 URL 增至 475 个。 [发布 CI](https://github.com/jageros/travel/actions/runs/46339050391/job/141586086004)
- Gateway Arch 提交 `116784e` 通过 168 项测试、本地生产 477 页和预览 481 页静态验收及 GitHub CI。对应 Cloudflare 构建返回失败，正式攻略为 404，首页和 sitemap 仍停在上一版，第三篇英文发布及后续提交在此检查点暂停。 [GitHub CI](https://github.com/jageros/travel/actions/runs/46339533003/job/141587645092) · [失败构建](https://github.com/jageros/travel/runs/141587745672)
- 定时会话对 Cloudflare 和 GitHub 重跑入口的浏览器访问均超时，现有 Wrangler 会话显示未登录。恢复后先重跑 `116784e` 对应的构建，核对该提交的检查与线上攻略、图片、首页、canonical 和 sitemap，再按最新账本和来源报告继续。
- 完成三个新候选的预核验及三篇稿件 33 份翻译输入的内容校验。队列插入、译文落库和后续生产发布均待部署确认。 [Brandywine Falls 封面](https://commons.wikimedia.org/wiki/File:Brandywine_Falls,_Cuyahoga_Valley_National_Park_2026_01.jpg) · [Chickasaw 封面](https://commons.wikimedia.org/wiki/File:Little_Niagra_Falls_on_Travertine_Creek,_Sulphur_Oklahoma_-_panoramio.jpg) · [Crater Lake 封面](https://commons.wikimedia.org/wiki/File:Crater_Lake_winter_pano2.jpg)

## 2026-12-01 恢复部署与继续发布

- 11 月 30 日的 Gateway Arch 提交 `116784e` 经 GitHub 对同一提交重跑，Cloudflare 检查通过。正式攻略、两张 JPEG、canonical、英文首页和 476 个 sitemap URL 均已核验，沿用原账本登记。原提交的本地 Cloudflare 构建和 Wrangler 试部署通过，最初失败的具体环节仍需云端构建日志确认。 [重跑记录](https://github.com/jageros/travel/runs/142361791323) · [正式攻略](https://www.cedartrips.com/destinations/gateway-arch-national-park/)
- 按北京时间账本发布 Carlsbad Caverns（`48c42ea`），计入 12 月 1 日一个英文名额。通过对应 CI、Cloudflare、正式攻略、两张 JPEG、canonical、sitemap 和英文首页验收。 [发布 CI](https://github.com/jageros/travel/actions/runs/46565494991/job/142363247168) · [正式攻略](https://www.cedartrips.com/destinations/carlsbad-caverns-national-park/)
- 补稿 `85401e8` 追加 Cuyahoga Valley、Chickasaw 和 Crater Lake，核验九项官方来源和三张 Commons 授权实景图，队列从三篇恢复到六篇。三个待发路径均返回 404，sitemap 排除其各语言地址，发布账本逐项一致。 [补稿 CI](https://github.com/jageros/travel/actions/runs/46566149125/job/142365476599)
- 译文 `b5d521a` 发布 Brices Cross Roads、Gateway Arch 和 Carlsbad Caverns 的 33 份译文。341 份译文校验与 168 项测试通过，生产与预览分别核验 511、517 页。在线检查覆盖 36 个攻略地址、双向 hreflang、6 个本地 JPEG、12 个语言首页及 510 个唯一 sitemap URL。各语言首页首屏指向 Carlsbad Caverns。 [译文 CI](https://github.com/jageros/travel/actions/runs/46566494549/job/142366658788) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 现有定时任务保持北京时间每日 09:15。每轮首先恢复未完成的部署，按目标提交及最新检查记录追踪状态；临时或日志暂不可达的失败按限额重跑，并记录检查点。复现的代码故障按受保护 PR 修复。 [恢复流程](../automation.md#recover-an-interrupted-deployment)
- 最新全量来源报告捕获于 `2026-12-01T03:00:00.950Z`，126 项中 116 项匹配基线，9 项 BART/Clipper 来源返回 403，布朗诉教育委员会国家历史公园的既有证据冲突继续保留。补稿单独核验并登记九项 NPS 来源。

## 2026-12-02 每日发布与部署等待

- Saint-Gaudens（`6ef2ca8`）与 Cape Hatteras（`d4621bb`）完成 GitHub、Cloudflare 和正式站验收。Cape Hatteras 的页面及图片短暂出现 404，使用原地址复测后均恢复。 [Saint-Gaudens](https://www.cedartrips.com/destinations/saint-gaudens-national-historical-park/) · [Cape Hatteras](https://www.cedartrips.com/destinations/cape-hatteras-national-seashore/)
- Theodore Roosevelt（`e0ab467`）使用原 Git 身份通过 GitHub 官方 SSH 443 入口送达 `main`，本地 168 项测试、生产 514 页、预览 517 页及 GitHub CI 通过。账本已计入当日第三个英文名额。 [发布 CI](https://github.com/jageros/travel/actions/runs/46794217076/job/143164149690)
- 北京时间 10:40:44（`2026-12-02T02:40:44.482Z`），GitHub 的 Cloudflare 检查套件 `126554368918` 排队已超过 20 分钟，仍无 Cloudflare check run 或构建 ID。Cloudflare 仪表盘的最新部署仍为 Cape Hatteras，Theodore Roosevelt 正式地址返回 404，sitemap 有 512 个唯一地址。GitHub 页面只提供 GitHub Actions 的重跑，Cloudflare 历史中暂无对应构建可重跑。 [目标检查](https://github.com/jageros/travel/commit/e0ab46760575eee4315d4789b757e09ea860b70c/checks) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 33 份译文、3 篇补稿及 1 篇备用稿已保存在候选目录。隔离副本中 33 份译文和 3 篇补稿通过流水线，168 项测试和生产 547 页、预览 553 页静态检查通过。正式补稿及译文尚待原提交通过部署和正式页验收。
- 本轮全量来源抓取在 `2026-12-02T01:26:11.708Z` 完成。135 项中 119 项匹配基线、15 项不可用，1 项 Brown v. Board 访客页证据冲突。六项新连接失败随后定向复测，均匹配基线。定时任务已加入线上短暂 404 与 Git 连接中断的恢复步骤。
- 11 月 30 日 Gateway Arch 原失败构建的仪表盘日志现已可读。日志结束于初始化成功，未记录克隆、安装、构建或部署步骤，详细故障原因未披露。 [原构建](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/41b700be-d575-4389-877a-99aa04d84294)

## 2026-12-03 Cloudflare 构建触发排查

- Cloudflare 公告确认，12 月 2 日北京时间 10:20–10:30 的内部故障阻止了 Pages 和 Workers Builds 的 webhook 触发。Theodore Roosevelt 提交 `e0ab467` 的 Cloudflare 检查套件在 10:19:58 创建，随后无构建记录。这与故障窗口和症状吻合。公告未确认单次投递。 [Cloudflare 事故记录](https://www.cloudflarestatus.com/incidents/8jwcgfoyvpej)
- 12 月 3 日复核时，GitHub CI 已通过，Cloudflare 套件 `126554368918` 仍排队且含零项检查。仪表盘已连接 `jageros/travel` 的 `main`，构建开启，监视路径含 `*`，无部署挂钩。GitHub 仓库没有自管 webhook 可重放。正式站最新仍为 Cape Hatteras，Theodore Roosevelt URL 返回 404，sitemap 有 512 项。 [目标检查](https://github.com/jageros/travel/commit/e0ab46760575eee4315d4789b757e09ea860b70c/checks) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 将故障证据与接续记录交付至 `main`，并使用正常的 Git 集成验证下一次构建。编辑、来源、代码、部署配置和账本维持原提交版本。后续发布、补稿和译文等待正式部署及线上验收。

## 2026-12-03 部署恢复、正文发布和译文

- 恢复提交 `d603a0c` 包含事故文档。原内容构建与恢复提交的 789 个生产文件逐字节相同。GitHub 和 Cloudflare 均通过，Theodore Roosevelt 正式页、封面、canonical、英文首页和 sitemap 已核验，原账本登记保留。 [恢复构建](https://github.com/jageros/travel/runs/143928326186) · [正式攻略](https://www.cedartrips.com/destinations/theodore-roosevelt-national-park/)
- 依次发布 Cuyahoga Valley（`769d7d8`）、Chickasaw（`3f01269`）、Crater Lake（`b32d471`），用完北京时间当天三个英文名额。逐篇核对目标提交的 GitHub、Cloudflare、正式页、配图、canonical、英文首页和 sitemap。 [Cuyahoga Valley CI](https://github.com/jageros/travel/actions/runs/47011343117/job/143929709249) · [Chickasaw CI](https://github.com/jageros/travel/actions/runs/47011927046/job/143931707135) · [Crater Lake CI](https://github.com/jageros/travel/actions/runs/47012794970/job/143934657353)
- 补稿 `a90170f` 将 Allegheny Portage Railroad National Historic Site、Great Egg Harbor River、Roger Williams National Memorial 加入待发队列。核验 8 项 NPS 来源及 3 张 Commons 实景照片，补入本轮上限三篇，队列现有 3 篇。新增待发地址返回 404，sitemap 排除各语言待发地址。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47013246865/job/143936192706)
- 译文 `63cfb8b` 为 Chickasaw、Crater Lake、Cuyahoga Valley、Cape Hatteras 上线 44 份译文，385 份译文校验和 168 项测试通过，生产与预览分别核验 561、564 页。正式检查覆盖 48 个攻略地址、双向 hreflang、8 个本地 JPEG、12 个语言首页和 560 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/47013663820/job/143937614133) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- Saint-Gaudens National Historical Park、Theodore Roosevelt National Park 的 22 份已准备译文仍在本地交接分支，等待剩余额度和新鲜来源。最后一次全量来源报告 `2026-12-03T01:33:31.052Z` 覆盖 135 项，125 项匹配基线，9 项不可用，1 项证据冲突。

## 2026-12-04 正文发布、补稿和译文

- 依次发布 Great Egg Harbor River（`0ef3ee0`）、Allegheny Portage Railroad National Historic Site（`74873cc`）、Roger Williams National Memorial（`6f07a99`），用完北京时间当天三个英文名额。逐篇核对 GitHub CI、Cloudflare、正式页、配图、canonical、英文首页和 sitemap。 [Great Egg Harbor River CI](https://github.com/jageros/travel/actions/runs/47255581759/job/144781908048) · [Allegheny Portage Railroad National Historic Site CI](https://github.com/jageros/travel/actions/runs/47256299868/job/144784317163) · [Roger Williams National Memorial CI](https://github.com/jageros/travel/actions/runs/47256997678/job/144786679282)
- 补稿 `11cf9e5` 将 Badlands National Park、Congaree National Park、Great Smoky Mountains National Park 加入待发队列。核验 9 项 NPS 来源和 3 张 Commons 实景照片，队列现有 3 篇。待发地址返回 404，sitemap 排除各语言待发地址。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47257475575/job/144788315584)
- 译文 `ba55a59` 为 Allegheny Portage Railroad National Historic Site、Great Egg Harbor River、Roger Williams National Memorial、Saint-Gaudens National Historical Park 上线 44 份译文，429 份译文校验和 168 项测试通过。生产与预览分别核验 608、611 页。正式检查覆盖 48 个攻略地址、双向 hreflang、8 个 JPEG、12 个语言首页和 607 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/47257885243/job/144789704970) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- Theodore Roosevelt National Park 的 11 份已准备译文保留在本地接续分支，等待下轮额度。最后一次全量来源报告 `2026-12-04T03:06:47.270Z` 覆盖 143 项，133 项匹配基线，9 项不可用，1 项证据冲突。

## 2026-12-05 正文发布、补稿和译文

- 依次发布 Congaree National Park（`e591dbb`）、Badlands National Park（`daff4e0`）、Great Smoky Mountains National Park（`4a5df77`），用完北京时间当天三个英文名额。逐篇核对 GitHub CI、Cloudflare、正式页、配图、canonical、英文首页和 sitemap。 [Congaree National Park CI](https://github.com/jageros/travel/actions/runs/47460980292/job/145486171330) / [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/a39739da-22f1-46a3-a575-827fb42d02bc) · [Badlands National Park CI](https://github.com/jageros/travel/actions/runs/47461536733/job/145488020601) / [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/1091f2f4-6724-4980-8686-c71e67d46bb2) · [Great Smoky Mountains National Park CI](https://github.com/jageros/travel/actions/runs/47462157663/job/145490066342) / [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/6f953709-c563-4270-85cc-136fb215880e)
- 补稿 `b63f4a3` 将 Arches National Park、Big Bend National Park、Marsh-Billings-Rockefeller National Historical Park 加入待发队列。核验 8 项 NPS 来源和 3 张 Commons 实景照片，队列现有 3 篇。待发地址返回 404，sitemap 排除各语言待发地址。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47462570832/job/145491425800) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/07482bb0-18f0-4311-920e-41e5bbeca37f)
- 译文 `861950d` 为 Badlands National Park、Congaree National Park、Great Smoky Mountains National Park、Theodore Roosevelt National Park 上线 44 份译文，473 份译文校验和 168 项测试通过。生产与预览分别核验 655、658 页。正式检查覆盖 48 个攻略地址、双向 hreflang、8 个 JPEG、12 个语言首页和 654 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/47462938554/job/145492626787) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/111d8e07-55c2-4d65-9be8-40936c353386) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 此前暂存的 Theodore Roosevelt National Park 的 11 份译文已实际部署。最后一次全量来源报告 `2026-12-05T01:31:14.324Z` 覆盖 152 项，140 项匹配基线，11 项不可用，1 项证据冲突。
- Haleakalā 与 Agate Fossil Beds 的访客页在全量抓取和两次定向复测中均超时，保留现有来源阻塞。
- 补稿时跳过 Birmingham Civil Rights 的雕塑衍生权利疑点、Denali 的照片匹配缺口和 Coltsville 官方研究入口的两次超时。
- 已复核布朗诉教育委员会国家历史公园访客页。本次官方简介列出开放时间、方向和无障碍信息，联系信息仍位于页面页脚。旧证据片段已消失，后续按内容更新流程重审事实措辞及受影响译文。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)

## 2026-12-07 正文发布、补稿和译文

- 依次发布 Big Bend National Park（`e400f8f`）、Arches National Park（`e5c27a3`）、Marsh-Billings-Rockefeller National Historical Park（`11959ff`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Big Bend National Park CI](https://github.com/jageros/travel/actions/runs/47735006565/job/146352876912) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/be404b06-ef48-4c99-9bce-8e4e0d81917d) · [Arches National Park CI](https://github.com/jageros/travel/actions/runs/47735696280/job/146355106716) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/50fd29f6-b7dc-45ae-baef-2463d166e855) · [Marsh-Billings-Rockefeller National Historical Park CI](https://github.com/jageros/travel/actions/runs/47736411832/job/146357385396) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/36e0abde-fe2e-4a61-88f0-a285c756b15a)
- 补稿 `f5227d8` 将 Mount Rainier National Park、New River Gorge National Park & Preserve、Shenandoah National Park 加入待发队列。核验 9 项 NPS 来源和 3 张 Commons 实景照片。队列现有 3 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47736785913/job/146358573878) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/cd9a29d7-912c-4ec4-93c9-da8854cd620d)
- 译文 `221fc95` 为 Arches National Park、Big Bend National Park、Marsh-Billings-Rockefeller National Historical Park、Muni 通票比较 上线 44 份译文。517 份译文的校验和 168 项测试通过，生产和预览分别核验 702、705 页。线上检查覆盖 48 个攻略地址、8 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 701 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/47737123855/job/146359669325) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/01618b83-ebdf-408b-acbe-0c83991668e6) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-07T02:31:09.259Z` 覆盖 160 项，150 项与基线一致，9 项不可用，1 项证据冲突。布朗诉教育委员会国家历史公园访客页的旧证据仍需更新。
- Codex 桌面端更新重启后，核对远端与本地 Big Bend 提交一致，等待对应 CI 和 Cloudflare 结束，验证正式页面后继续使用当天账本的剩余额度。
- Muni 通票的译文保留正文的两张表、票价公式和官方链接。互动票价计算器当前仅在英文页面提供。相关 BART 出行指南有来源阻塞，正文链接仍可访问英文版本。
- 12 月 5 日超时的 Haleakalā 与 Agate Fossil Beds 访客页本轮均恢复抓取，并通过基线核对。
- 补稿时跳过 Birmingham Civil Rights 的雕塑衍生权利疑点。Denali 和 Coltsville 的官方研究已可访问，本轮仍无通过景点匹配校验的 Commons JPEG。

## 2026-12-08 正文发布、补稿和译文

- 依次发布 Shenandoah National Park（`8c6f91a`）、Mount Rainier National Park（`599da1b`）、New River Gorge National Park & Preserve（`f2f24bd`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Shenandoah National Park CI](https://github.com/jageros/travel/actions/runs/47963895404/job/147132870813) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/dbe56100-4044-4cc3-b8a5-24e60a91d4f9) · [Mount Rainier National Park CI](https://github.com/jageros/travel/actions/runs/47966520415/job/147141605738) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/21a2205c-0f8d-4cb3-9c1f-84d1ed83c312) · [New River Gorge National Park & Preserve CI](https://github.com/jageros/travel/actions/runs/47968999623/job/147149976764) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/1b7c463c-d42f-4b3e-aa6f-18d1a459e9dc)
- 补稿 `d53a8ea` 将 Arkansas Post National Memorial 加入待发队列。核验 2 项 NPS 来源和 1 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47970609968/job/147155443330) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/5d69d147-e58f-4b4c-be56-67f4643c0bf4)
- 译文 `6f8a4d6` 为 Mount Rainier National Park、New River Gorge National Park & Preserve、Shenandoah National Park、旧金山滨水交通攻略 上线 44 份译文。561 份译文的校验和 168 项测试通过，生产和预览分别核验 749、750 页。线上检查覆盖 48 个攻略地址、8 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 748 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/47976475797/job/147174975550) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/9a9dbaff-e957-4cf7-8a5f-4651fb779034) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-08T02:04:31.718Z` 覆盖 169 项，154 项与基线一致，14 项不可用，1 项证据冲突。布朗诉教育委员会国家历史公园访客页的旧证据仍需更新。
- 旧金山滨水交通的译文保留六节正文、三张表和站名。正文仍沿用原文的英文站内链接，英文 Muni 通票攻略已有译文可切换。
- 新河峡谷首次推送在 SSH 443 握手问候阶段超时。确认远端仍在上一发布提交后，同一提交重试成功，未重复登记英文名额。
- 正式站复测遇到超时，重试取得页面、sitemap 和封面响应。已完整下载核验过的带哈希封面，本轮复测其 HTTP 状态和 JPEG 类型；其余配图按完整字节核验。
- 最后一轮全量抓取后的只读复测中，Balboa Park、Acadia 的概况和访客页、Hot Springs 概况匹配登记基线及证据，Acadia 亮点页仍超时。定向复测没有改写全量报告。
- Apostle Islands 和 Chiricahua 的入队复抓反复超时，实际补入一篇。Chattahoochee 原图在 TLS 阶段反复超时，Hawaiʻi Volcanoes 无可用官方正文，New Philadelphia 和 George Rogers Clark 研究请求超时。 [两份可重验提案](pending/2026-12-08/intake/README.md)

## 2026-12-09 正文发布、补稿和译文

- 依次发布 Arkansas Post National Memorial（`d760909`）、Apostle Islands National Lakeshore（`46f1170`）、Chiricahua National Park（`2dbf1c1`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Arkansas Post National Memorial CI](https://github.com/jageros/travel/actions/runs/48204363805/job/147964385313) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/6d3945c7-1a93-49d4-a012-a4864b52bdaf) · [Apostle Islands National Lakeshore CI](https://github.com/jageros/travel/actions/runs/48205955199/job/147969786064) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/d32dae69-fe7e-47a9-b755-e97f4d62e90a) · [Chiricahua National Park CI](https://github.com/jageros/travel/actions/runs/48206801015/job/147972626087) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/e6abfa6b-bc2f-4e7b-a481-35b6eb9eea13)
- 补稿 `5d97834` 将 Apostle Islands National Lakeshore、Chiricahua National Park、Great Sand Dunes National Park & Preserve 加入待发队列。核验 7 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/48204876809/job/147966123280) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ff483f1b-d376-4916-915d-94eac0c5182d)
- 译文 `a7cc897` 为 Apostle Islands National Lakeshore、Arkansas Post National Memorial、Chiricahua National Park 上线 33 份译文。594 份译文的校验和 168 项测试通过，生产和预览分别核验 785、786 页。线上检查覆盖 36 个攻略地址、6 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 784 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/48207255100/job/147974169429) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/c8579b4b-2279-4ab0-8181-6523a2e43b46) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-09T01:38:02.480Z` 覆盖 178 项，168 项与基线一致，9 项不可用，1 项证据冲突。布朗诉教育委员会国家历史公园访客页的旧证据仍需更新。
- 三篇新稿各发布 11 种译文。旧金山三篇原文仍有 BART、Clipper 来源不可用或事实过期。Golden Gate Bridge 原文仍待多语言模板补齐景点段落和官方引用。
- 12 月 8 日超时的 Apostle Islands 和 Chiricahua 均已重新抓取 NPS 证据和完整 Commons 原图，验证原图哈希和许可后入队，并经正常发布门禁上线。Great Sand Dunes 的官方来源与原图也通过校验，保留待发。Birmingham Civil Rights 的候选图仍有雕塑权利疑点，Denali 和 Coltsville 暂无符合身份校验的 Commons JPEG。

## 2026-12-10 正文发布、补稿和译文

- 依次发布 Great Sand Dunes National Park & Preserve（`d0e676e`）、Biscayne National Park（`fdabe1e`）、Chattahoochee River National Recreation Area（`7f3f999`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Great Sand Dunes National Park & Preserve CI](https://github.com/jageros/travel/actions/runs/48448188190/job/148817269755) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/f762f50d-ddf6-46f2-8c8f-0a18de67f637) · [Biscayne National Park CI](https://github.com/jageros/travel/actions/runs/48449618596/job/148822153756) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/0f473d40-dbee-448f-a6f0-c15cbff2b423) · [Chattahoochee River National Recreation Area CI](https://github.com/jageros/travel/actions/runs/48450511837/job/148825217586) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/07e2831b-aa4f-4fd8-960d-215fd3e895e8)
- 补稿 `6e73ec0` 将 Biscayne National Park、Chattahoochee River National Recreation Area、Hawaiʻi Volcanoes National Park 加入待发队列。核验 7 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/48448719514/job/148819093873) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/b34bd23f-eb30-413c-84d1-32c4e8c6ff83)
- 译文 `8885661` 为 Biscayne National Park、Chattahoochee River National Recreation Area、Great Sand Dunes National Park & Preserve 上线 33 份译文。627 份译文的校验和 168 项测试通过，生产和预览分别核验 821、822 页。线上检查覆盖 36 个攻略地址、6 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 820 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/48451083653/job/148827157006) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/2e8039ce-6b62-4714-9e3e-551c7f0b3176) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-10T01:39:33.141Z` 覆盖 185 项，175 项与基线一致，9 项不可用，1 项证据冲突。布朗诉教育委员会国家历史公园访客页的旧证据仍需更新。
- 三篇新稿各发布 11 种译文。旧金山三篇原文仍受 BART、Clipper 来源不可用或事实到期限制，Golden Gate Bridge 原文仍待本地化模板补齐景点段落及官方引用。
- 12 月 8 日曾因原图下载超时搁置的 Chattahoochee，本轮已重新下载 Commons 原图、核对哈希和许可并入队、上线。Hawaiʻi Volcanoes 的公园概况及访客资料恢复可用，实景照片通过核验，保留待发。Birmingham Civil Rights 的候选图仍有雕塑权利疑点，Denali 和 Coltsville 暂无符合景点匹配校验的 JPEG。

## 2026-12-11 正文发布、补稿和译文

- 依次发布 Hawaiʻi Volcanoes National Park（`743f869`）、Craters of the Moon National Monument & Preserve（`b5b3894`）、New Philadelphia National Historic Site（`796cf49`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Hawaiʻi Volcanoes National Park CI](https://github.com/jageros/travel/actions/runs/48697076500/job/149686920237) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/1180fbd2-87a3-4738-a454-230343c7225e) · [Craters of the Moon National Monument & Preserve CI](https://github.com/jageros/travel/actions/runs/48698655450/job/149692330228) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/2f1ab820-f249-409f-8031-ae164b7c998a) · [New Philadelphia National Historic Site CI](https://github.com/jageros/travel/actions/runs/48699638574/job/149695683807) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/08e2e0ca-f917-4662-b124-11edf80771d5)
- 补稿 `5f01824` 将 Craters of the Moon National Monument & Preserve、George Rogers Clark National Historical Park、New Philadelphia National Historic Site 加入待发队列。核验 9 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/48697739152/job/149689182811) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/03efb098-d782-406d-8ae7-99ddd8d42beb)
- 译文 `0c2bf33` 为 Craters of the Moon National Monument & Preserve、Hawaiʻi Volcanoes National Park、New Philadelphia National Historic Site、金门大桥无车指南 上线 44 份译文。671 份译文的校验和 170 项测试通过，生产和预览分别核验 868、869 页。线上检查覆盖 48 个攻略地址、8 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 867 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/48700792161/job/149699565135) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/75e57d9d-ad1d-476e-853f-2206118c7e8e) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-11T02:35:14.014Z` 覆盖 194 项，185 项与基线一致，9 项不可用，0 项证据冲突。已核对并登记布朗诉教育委员会国家历史公园访客页的新证据，来源基线匹配。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 金门大桥多语言修复经 [PR #67](https://github.com/jageros/travel/pull/67) 合并（`6a20df2`）。本地化正文覆盖四段景点亮点和无车规划，发布时核对全部五项官方来源；英文原文和历史指纹保持原样。 [代码 CI](https://github.com/jageros/travel/actions/runs/48700278644/job/149697828449) · [代码部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/c52f7563-f27c-4531-84f7-1d840dda6621)
- 本机最初缺少 GitHub 的 ED25519 主机记录，连接在认证前被严格检查拦下。对照 GitHub 公布的主机指纹后，给本次发布的 SSH 443 连接指定独立的主机校验文件，沿用现有身份并保持严格校验。重新核对远端基线后推送成功。 [GitHub 主机指纹](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints)
- 旧金山三篇交通原文的译文继续受 BART、Clipper 官方页面 HTTP 403 和过期事实限制。保留英语原文，待官方来源能重新核验后再补译。
- 候选继续遵守照片登记门禁。Birmingham 的图库素材含当代雕塑，底层作品复用许可待核。Denali 和 Coltsville 的实景照片未通过现有景点身份或许可检查。

## 2026-12-12 正文发布、补稿和译文

- 依次发布 George Rogers Clark National Historical Park（`354da34`）、Herbert Hoover National Historic Site（`e9b3645`）、Fort Larned National Historic Site（`f2af043`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [George Rogers Clark National Historical Park CI](https://github.com/jageros/travel/actions/runs/48912228339/job/150430249444) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/9f81ae70-dab2-494f-9d8e-7367b2325ec5) · [Herbert Hoover National Historic Site CI](https://github.com/jageros/travel/actions/runs/48913702437/job/150435255198) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/f47bd44b-8eb4-4bb6-885d-ee0efb8afb5c) · [Fort Larned National Historic Site CI](https://github.com/jageros/travel/actions/runs/48914565059/job/150438176790) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/3b2797ec-ffd2-4996-9e20-53f4ad73417d)
- 补稿 `511a08a` 将 Abraham Lincoln Birthplace National Historical Park、Fort Larned National Historic Site、Herbert Hoover National Historic Site 加入待发队列。核验 8 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/48912763146/job/150432065724) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/31b06052-71e2-467f-985d-c187b16436b6)
- 译文 `4e94589` 为 Fort Larned National Historic Site、George Rogers Clark National Historical Park、Herbert Hoover National Historic Site上线 33 份译文。内容校验覆盖 704 份译文，170 项测试通过。生产和预览分别核验 904、905 页。线上检查覆盖 36 个攻略地址、6 个响应式图片地址、12 个语言首页、canonical、双向 hreflang 和 903 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/48915059556/job/150439857321) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/11557e93-d6fa-4cfe-8d90-2ec132bfe7b3) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-12T01:39:41.195Z` 覆盖 202 项，193 项与基线一致，9 项不可用，0 项证据冲突。布朗诉教育委员会国家历史公园访客页现行证据继续匹配基线。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 旧金山三篇交通指南的译文继续等待 BART、Clipper 官方来源恢复及到期事实复核。
- Birmingham 的匹配图片含复用权利尚未确认的当代雕塑。Denali 和 Coltsville 未找到同时通过现有景点身份及许可校验的照片。

## 2026-12-13 正文发布、补稿和译文

- 依次发布 Abraham Lincoln Birthplace National Historical Park（`10f36bf`）、El Camino Real de los Tejas National Historic Trail（`6918849`）、Baltimore-Washington Parkway（`e830c82`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Abraham Lincoln Birthplace National Historical Park CI](https://github.com/jageros/travel/actions/runs/49050174389/job/150877104426) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/2b613224-9f99-4a34-ad49-1f566434f076) · [El Camino Real de los Tejas National Historic Trail CI](https://github.com/jageros/travel/actions/runs/49051174883/job/150880362218) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/44ef3e3b-57e2-419a-a96b-8532c57711f6) · [Baltimore-Washington Parkway CI](https://github.com/jageros/travel/actions/runs/49051840971/job/150882506958) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/7ed5d950-96cb-47e9-8449-6ddcf784f5be)
- 补稿 `40eb728` 将 Baltimore-Washington Parkway、El Camino Real de los Tejas National Historic Trail、Keweenaw National Historical Park 加入待发队列。核验 8 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/49050552261/job/150878347596) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/458f1df9-5dc0-492d-b161-0c184828e7ff)
- 译文 `3b0d275` 为 Abraham Lincoln Birthplace National Historical Park、Baltimore-Washington Parkway、El Camino Real de los Tejas National Historic Trail上线 33 份译文。内容校验覆盖 737 份译文，170 项测试通过。生产和预览分别核验 940、941 页。线上检查覆盖 36 个攻略地址、6 个响应式图片地址、12 个语言首页、canonical、双向 hreflang 和 939 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/49052255441/job/150883843124) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/e9b73c2f-e6c6-4205-91ad-d1dcfde4f344) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-13T01:31:43.119Z` 覆盖 210 项，201 项与基线一致，9 项不可用，0 项证据冲突。布朗诉教育委员会国家历史公园访客页现行证据继续匹配基线。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 旧金山三篇交通指南的译文继续等待 BART、Clipper 官方来源恢复及到期事实复核。
- Frances Perkins 暂无符合许可及景点身份校验的照片。Boston 唯一通过身份匹配的照片为旧游客中心，本轮保留待选，采用了顺位候选 Keweenaw。

## 2026-12-14 正文发布、补稿和译文

- 依次发布 Keweenaw National Historical Park（`0454e12`）、Boston National Historical Park（`0d56970`）、Grand Portage National Monument（`5362f38`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Keweenaw National Historical Park CI](https://github.com/jageros/travel/actions/runs/49190818273/job/151325276956) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/747ffc14-0871-4567-84dd-c4ab18b14b2c) · [Boston National Historical Park CI](https://github.com/jageros/travel/actions/runs/49192244828/job/151329919525) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ff1d0789-b0f6-42aa-8e0b-dbe96e88657f) · [Grand Portage National Monument CI](https://github.com/jageros/travel/actions/runs/49193549479/job/151334113716) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/563c6758-372d-41c4-b0c4-59f4f0530302)
- 补稿 `e119374` 将 Boston National Historical Park、Grand Portage National Monument、Medgar and Myrlie Evers Home National Monument 加入待发队列。核验 7 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/49191330298/job/151326982722) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/481d940e-b5c8-4964-9d05-678d1a15504d)
- 译文 `558091b` 为 Boston National Historical Park、Grand Portage National Monument、Keweenaw National Historical Park上线 33 份译文。内容校验覆盖 770 份译文，170 项测试通过。生产和预览分别核验 976、977 页。线上检查覆盖 36 个攻略地址、6 个响应式图片地址、12 个语言首页、canonical、双向 hreflang 和 975 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/49194079328/job/151335802681) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/adaf24d6-5e71-43ad-8aa5-2159aa26b5cd) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-14T01:37:05.403Z` 覆盖 217 项，208 项与基线一致，9 项不可用，0 项证据冲突。布朗诉教育委员会国家历史公园访客页现行证据继续匹配基线。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 旧金山三篇交通指南的译文继续等待 BART、Clipper 官方来源恢复及到期事实复核。
- 波士顿已找到拍到老北教堂及港湾一带的授权实景照片，替代旧游客中心候选。埃弗斯故居采用核验通过的实景原图及当前官方概况、访客页，可选亮点页的超时未影响已登记证据。Birmingham、Denali、Coltsville 和 Frances Perkins 继续等待满足景点身份及复用许可要求的照片。

## 2026-12-15 正文发布、补稿和译文

- 依次发布 Medgar and Myrlie Evers Home National Monument（`bb65ba7`）、George Washington Carver National Monument（`d574de7`）、Big Hole National Battlefield（`896ab45`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Medgar and Myrlie Evers Home National Monument CI](https://github.com/jageros/travel/actions/runs/49438237931/job/152180670896) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ab325e68-a861-40ef-a5a6-e3b808608b15) · [George Washington Carver National Monument CI](https://github.com/jageros/travel/actions/runs/49440231656/job/152187495973) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/98cf49ce-3b28-482e-b15c-0bb77c9f8253) · [Big Hole National Battlefield CI](https://github.com/jageros/travel/actions/runs/49441517536/job/152191878867) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/e9ea20fd-0047-4fbc-a319-765d98f9fb77)
- 补稿 `642e71a` 将 Big Hole National Battlefield、George Washington Carver National Monument、Homestead National Historical Park 加入待发队列。核验 8 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/49438952900/job/152183112404) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/a9d031be-3417-4a5c-9845-4a0eb470b2af)
- 译文 `a839cdc` 为 Big Hole National Battlefield、George Washington Carver National Monument、Medgar and Myrlie Evers Home National Monument上线 33 份译文。内容校验覆盖 803 份译文，170 项测试通过。生产和预览分别核验 1012、1013 页。线上检查覆盖 36 个攻略地址、6 个响应式图片地址、12 个语言首页、canonical、双向 hreflang 和 1011 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/49442232584/job/152194313221) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/32a0e869-cf68-4c52-b1dd-4694a07e1278) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-15T01:46:38.052Z` 覆盖 225 项，216 项与基线一致，9 项不可用，0 项证据冲突。布朗诉教育委员会国家历史公园访客页现行证据继续匹配基线。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 旧金山三篇交通指南的译文继续等待 BART、Clipper 官方来源恢复及到期事实复核。
- 开轮复验上一版 `5852cc2`（Cloudflare `674be8dd-e015-43f1-9032-6276b66ee4fd`）时，繁体中文首页及大波蒂奇一张正式配图先后遇到 curl 35 `LibreSSL SSL_connect: SSL_ERROR_SYSCALL`。按 15 秒、30 秒间隔对相同规范地址复测，北京时间 09:21:56 完成全部 12 个语言首页、最新文章及配图复验，sitemap 仍为 975 项。这两次错误发生在 TLS 连接阶段，未收到 HTTP 状态或 CDN 响应头。
- Birmingham 授权候选的当代雕塑仍缺独立复用确认。Denali、Coltsville 和 Frances Perkins 暂无同时通过景点身份及许可检查的照片。本轮改用已核验的顺位候选。

## 2026-12-16 正文发布、补稿和译文

- 发布 Homestead National Historical Park（`9fc094b`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49699919108/job/153094440283) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/54f4162e-e2b7-49f3-80f1-61da6bf9fc98)
- 发布 Morristown National Historical Park（`4407428`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49701986196/job/153101323194) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/49ad40cd-d942-4c84-8ca4-4a75b161b7f1)
- 发布 White Sands National Park（`1dfbfca`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49704329167/job/153109091655) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/749c6386-36d2-4998-ab73-d165dbe6aaac)
- 英文发布使用北京时间当天 3 个名额。
- 补稿 `ada6e85` 将 Cape Lookout National Seashore、Morristown National Historical Park、White Sands National Park 加入待发队列。核验 7 项 NPS 来源和 3 张授权实景照片。当前 1 篇待发稿的正式地址返回 404，且所有语言版本均未进入站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49700649078/job/153096862483) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/67c8e3e4-bc98-414c-9ab2-bad555165a47)
- 译文 `5139fb1` 上线 33 份，覆盖 Homestead National Historical Park、Morristown National Historical Park、White Sands National Park。内容校验覆盖 836 份译文，170 项测试通过。生产和预览分别核验 1048、1049 页。正式站核对 36 个攻略页面、6 个图片地址、12 个语言首页、规范链接和语言互链。站点地图共有 1047 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49705047228/job/153111492713) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/f1bbef6b-6ab1-44d8-bfe3-fbd89beee796) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-16T02:41:14.864Z` 覆盖 232 项，222 项与基线一致，10 项不可用，0 项证据冲突。
- 第三篇英文稿的来源监测记录 Golden Gate Bridge 官方公交页一次抓取失败。02:46 UTC 在同一官方地址复测，内容哈希与基线一致且登记证据齐全。三篇旧金山指南的译文仍因 BART、Clipper 和到期事实保持待核。
- 本轮重建了工作环境清理掉的临时验收脚本。初次复验误将 HTTPS 代理的 CONNECT 头当作图片响应头，修正后按原址复验上一提交 `345df89`，12 个语言首页和 12 个最新攻略地址均通过，站点地图为 1011 项。
- Birmingham 的当代雕塑照片，以及 Denali、Coltsville 和 Frances Perkins 的候选图继续等待景点身份和复用许可核验。African Burial Ground 的当代纪念设施图片缺少清晰的复用依据，沿用候选顺序补入 Cape Lookout。

## 2026-12-17 正文发布、补稿和译文

- 发布 Cape Lookout National Seashore（`b3fcedf`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49950049498/job/153959377118) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/a169c1eb-efa9-4f79-862f-bc88ff03505f)
- 发布 Fort Union Trading Post National Historic Site（`40cb969`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49952567035/job/153967829518) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/50a1135c-7cdb-492b-a089-5832c5c0e444)
- 发布 Charles Young Buffalo Soldiers National Monument（`cc6a7a7`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49953964928/job/153972462905) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/42fe8d3e-a5b2-4669-a53b-7e0de8769cfc)
- 英文发布使用北京时间当天 3 个名额。
- 补稿 `ff08ed6` 将 Charles Young Buffalo Soldiers National Monument、Fort Union Trading Post National Historic Site、John Day Fossil Beds National Monument 加入待发队列。核验 7 项 NPS 来源和 3 张授权实景照片。当前 1 篇待发稿的正式地址返回 404，且所有语言版本均未进入站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49950930244/job/153962382367) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/2ab84340-a57e-4034-8a6d-13d5a11002fd)
- 译文 `a663cac` 上线 33 份，覆盖 Cape Lookout National Seashore、Charles Young Buffalo Soldiers National Monument、Fort Union Trading Post National Historic Site。内容校验覆盖 869 份译文，170 项测试通过。生产和预览分别核验 1084、1085 页。正式站核对 36 个攻略页面、6 个图片地址、12 个语言首页、规范链接和语言互链。站点地图共有 1083 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/49954990918/job/153975859422) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/c7a0cf8f-a7c3-4a47-9059-41322420930c) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-17T01:45:55.478Z` 覆盖 239 项，230 项与基线一致，9 项不可用，0 项证据冲突。
- 三篇旧金山交通攻略译文仍待核。BART、Clipper 的登记来源继续返回 HTTP 403，关联动态事实已到期。
- 伯明翰的两张教堂候选照核验了许可和原图，现有 Commons 元数据缺少纪念地身份匹配。德纳里的近似候选仍受景点名称匹配、许可、尺寸或大小限制。俄克拉荷马市国家纪念地的纪念椅候选照未核清设施的复用许可。
- 约翰戴化石床初稿在隔离入队时低于 350 词，补充羊岩参观内容后通过入队校验。该稿配图为经过裁切预览的彩丘实景。 [彩丘封面](https://commons.wikimedia.org/wiki/File:Painted_Hills_at_John_Day_Fossil_Beds_in_Oregon_2.jpg)

## 2026-12-18 正文发布、补稿和译文

- 发布 John Day Fossil Beds National Monument（`4393595`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50201138638/job/154822495136) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/95ae8239-0baf-4cf6-9552-35989739717c)
- 发布 Oklahoma City National Memorial（`49fd44a`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50202982433/job/154828566501) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/d19a2dee-a76f-4454-a397-d9cb8be799fc)
- 发布 Touro Synagogue National Historic Site（`6d71f12`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50204086135/job/154832205389) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/4f31a70e-28c3-4be5-b617-df0760c2d5d7)
- 英文发布使用北京时间当天 3 个名额。
- 补稿 `30ca986` 将 Charles Pinckney National Historic Site、Oklahoma City National Memorial、Touro Synagogue National Historic Site 加入待发队列。核验 8 项 NPS 来源和 3 张授权实景照片。当前 1 篇待发稿的正式地址返回 404，且所有语言版本均未进入站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50201816016/job/154824739074) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/1aeefbcf-f9f8-4c44-88e6-ac8b867af59c)
- 译文 `64d6553` 上线 33 份，覆盖 John Day Fossil Beds National Monument、Oklahoma City National Memorial、Touro Synagogue National Historic Site。内容校验覆盖 902 份译文，170 项测试通过。生产和预览分别核验 1120、1121 页。正式站核对 36 个攻略页面、6 个图片地址、12 个语言首页、规范链接和语言互链。站点地图共有 1119 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50204727838/job/154834299810) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/fe145ee8-fb71-4acb-a0a3-1185d0e6ec9c) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-18T01:43:42.381Z` 覆盖 247 项，238 项与基线一致，9 项不可用，0 项证据冲突。
- 俄克拉荷马市国家纪念地初稿的完整历史日期触发正文校验，改用 1995 年后通过。补稿选用经核验的博物馆外观照片。 [博物馆封面](https://commons.wikimedia.org/wiki/File:Oklahoma_City_National_Memorial_Museum.jpg)
- Coltsville 的军械厂圆顶实景虽通过原图和许可检查，现有 Commons 元数据的地点名称仍未匹配。Frances Perkins 和 Carlisle 的候选 JPEG 未通过照片门禁，Carlisle 官方访客资料还列出现役营区的访问限制。
- 旧金山仍有 3 篇交通攻略译文等待官方来源和事实复核。BART 登记来源返回 HTTP 403。Clipper 登记来源返回 HTTP 403。相关动态事实已到期。

## 2026-12-19 正文发布、补稿和译文

- 发布 Charles Pinckney National Historic Site（`d245220`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50425226242/job/155585026145) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/b610fdfc-08e2-4ef2-a16a-1ba159e60e0e)
- 发布 Birmingham Civil Rights National Monument（`83c20f0`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50427360406/job/155592099256) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/f86e56fc-1f91-420f-af19-11e595a2e8e1)
- 发布 Wind Cave National Park（`89361f0`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50428247465/job/155595037670) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/8b1648b4-91d1-4808-8486-611f880bb113)
- 英文发布使用北京时间当天 3 个名额。
- 补稿 `4ec4ccf` 将 Andrew Johnson National Historic Site、Birmingham Civil Rights National Monument、Wind Cave National Park 加入待发队列。核验 7 项 NPS 来源和 3 张授权实景照片。当前 1 篇待发稿的正式地址返回 404，且所有语言版本均未进入站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50426413116/job/155588970592) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/a5e9fb8c-74c7-4aaf-a832-a44bc89bcf4a)
- 译文 `89e39b4` 上线 33 份，覆盖 Birmingham Civil Rights National Monument、Charles Pinckney National Historic Site、Wind Cave National Park。内容校验覆盖 935 份译文，170 项测试通过。生产和预览分别核验 1156、1157 页。正式站核对 36 个攻略页面、6 个图片地址、12 个语言首页、规范链接和语言互链。站点地图共有 1155 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50428943135/job/155597288011) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/f5daf1a2-fc76-466d-94fd-2007f99f0105) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-19T01:51:58.510Z` 覆盖 254 项，245 项与基线一致，9 项不可用，0 项证据冲突。
- 伯明翰候选本轮确认了 Kelly Ingram Park 授权实景照片与纪念地访客资料的对应关系。候选恢复后按发现顺序入队。 [封面来源](https://commons.wikimedia.org/wiki/File:Kelly_Ingram_Park,_Birmingham,_Alabama.jpg)
- 核验了 Guadalupe Mountains 的官方来源和 El Capitan 照片，保留为后续候选。 [封面来源](https://commons.wikimedia.org/wiki/File:El_Cap_GUMO.jpg)
- 本轮通过 GitHub 公开接口读取准确提交的最新 CI 和 Cloudflare 构建记录，并复验生产站。
- 旧金山仍有 3 篇交通攻略译文等待来源和事实复核。本轮来源记录为 bart-sfo Official source returned HTTP 403，clipper-contactless Official source returned HTTP 403。相关动态事实已到期。
- 首次提交交接记录前的自动审查仍看到运行中的 CI 状态，操作在执行前停止。重新读取远端译文提交及两项成功检查后，复查了正式站。

## 2026-12-20 正文发布、补稿和译文

- 发布 Andrew Johnson National Historic Site（`7bb55ad`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50593403622/job/156112042544) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/67b6f2a0-ce99-4a0d-b847-c0759152426c)
- 发布 Horseshoe Bend National Military Park（`f944139`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50595259461/job/156117772921) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/e9f3e643-58fe-4b33-abbf-fa08e89df0e3)
- 发布 Guadalupe Mountains National Park（`a809159`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50596505198/job/156121660377) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/85f32ce3-b668-4637-a6b6-ae376689a98b)
- 英文发布使用北京时间当天 3 个名额。
- 补稿 `ba37391` 将 Bryce Canyon National Park、Guadalupe Mountains National Park、Horseshoe Bend National Military Park 加入待发队列。核验 7 项 NPS 来源和 3 张授权实景照片。当前 1 篇待发稿的正式地址返回 404，且所有语言版本均未进入站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50594074206/job/156114102578) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/27be36e4-8adb-47ba-8a34-c2200c526a39)
- 译文 `83fc813` 上线 33 份，覆盖 Andrew Johnson National Historic Site、Guadalupe Mountains National Park、Horseshoe Bend National Military Park。内容校验覆盖 968 份译文，170 项测试通过。生产和预览分别核验 1192、1193 页。正式站核对 36 个攻略页面、6 个图片地址、12 个语言首页、规范链接和语言互链。站点地图共有 1191 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50597075360/job/156123427360) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ce4186a9-1007-4ee8-abcd-244660ea894c) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-20T07:23:28.215Z` 覆盖 261 项，251 项与基线一致，10 项不可用，0 项证据冲突。
- 上一轮提交的 GitHub 公开检查接口初次出现 TLS 握手中断，复测同一地址后取得两项成功记录，正式站复验通过。
- 马蹄湾在本轮候选排序中靠前。核验 NPS 访客资料和游客中心实景照片后入队。Appomattox 已通过隔离入队校验，留作后续候选。 [马蹄湾封面](https://commons.wikimedia.org/wiki/File:Visitors_center,_Horseshoe_Bend_NMP.jpg)
- 德纳里候选本轮复查了四张照片，均未通过可复用 JPEG 校验。
- 旧金山仍有 3 篇交通攻略译文等待来源和事实复核。本轮来源记录为 bart-sfo Official source returned HTTP 403，clipper-contactless Official source returned HTTP 403。相关动态事实已到期。
- Balboa Park 官方概况在全量抓取中短暂连接失败。北京时间 15:44 对同一地址复查，页面与基线一致，证据齐全。

## 2026-12-21 正文发布、补稿和译文

- 发布 Bryce Canyon National Park（`ed881fd`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50725818497/job/156528282913) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/0a53b869-0374-4518-8f6e-5bebc1e07fd0)
- 发布 Appomattox Court House National Historical Park（`a3f2980`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50727830623/job/156534620498) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/5ecfd2d9-16d7-46cf-8f51-c95bc7f4677f)
- 发布 North Cascades National Park（`787e835`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50728985867/job/156538258257) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/461f5e22-29b5-4cee-806a-fc67e70126cf)
- 英文发布使用北京时间当天 3 个名额。
- 补稿 `c86d0f9` 将 Appomattox Court House National Historical Park、North Cascades National Park、Ice Age National Scenic Trail 加入待发队列。核验 7 项 NPS 来源和 3 张授权实景照片。Ice Age National Scenic Trail仍待发，正式地址返回 404，语言版本均未进入站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50726603773/job/156530778067) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ff58a689-2b65-4333-abe2-dd70b7b3b3c5)
- 译文 `3b03678` 上线 33 份。内容校验覆盖 1001 份译文，170 项测试通过。正式站核验 36 个攻略页面、6 个配图地址、12 个语言首页、规范链接和语言互链。站点地图共有 1227 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50729695328/job/156540499974) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/dff47413-9b71-4705-b7d8-f1242baacd03) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-21T04:30:40.080Z` 覆盖 268 项，258 项与基线一致，10 项不可用，0 项证据冲突。
- 阿波马托克斯原行动指引连续超时，已改用 NPS 官方无障碍指南。Bluestone 候选图未能确认所摄地属于国家风景河范围，按顺位选用冰河世纪国家风景步道。 [NPS 无障碍指南](https://www.nps.gov/apco/planyourvisit/accessibility.htm)
- 德纳里复查的照片仍未通过景点身份或可复用 JPEG 校验。
- George Rogers Clark 国家历史公园的官方访客页在全量抓取中超时，北京时间 12:33 和 12:35 复查同一入口均超时，来源继续待核。 [NPS 访客入口](https://www.nps.gov/gero/planyourvisit/index.htm)
- 旧金山 3 篇交通攻略译文继续等待官方来源和事实复核。BART 和 Clipper 登记来源仍返回 403，相关动态事实已到期。

## 2026-12-22 正文发布、补稿和译文

- 发布 Ice Age National Scenic Trail（`4f145f4`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50944418574/job/157268232170) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/528101fe-a9ab-4403-ba11-7d60d37b8f54)
- 发布 Grand Teton National Park（`8b60822`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50946996340/job/157276813045) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ef75b0c1-ca7e-418d-8168-a3bf3bf8f428)
- 发布 Little River Canyon National Preserve: Waterfalls and rim overlooks（`f2851a8`）。逐篇核验正式页、配图、规范链接、首页和站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50948442608/job/157281609090) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/833e4486-6f51-405f-948c-1e51ddb57a85)
- 英文发布使用北京时间当天 3 个名额。
- 补稿 `f382dda` 将 Grand Teton National Park、Little River Canyon National Preserve: Waterfalls and rim overlooks、Petrified Forest National Park 加入待发队列。核验 8 项 NPS 来源和 3 张授权实景照片。Petrified Forest National Park 仍待发，正式地址返回 404，语言版本均未进入站点地图。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50945410380/job/157271507797) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ced1e742-de2f-4997-8c40-a75713d4e11e)
- 译文 `b3e2810` 上线 33 份。内容校验覆盖 1034 份译文，170 项测试通过。正式站核验 36 个攻略页面、6 个配图地址、12 个语言首页、规范链接和语言互链。站点地图共有 1263 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50949195546/job/157284090805) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/1e685974-515c-4e97-9d25-af37c33146c9) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-22T01:54:55.796Z` 覆盖 276 项，270 项与基线一致，6 项不可用，0 项证据冲突。
- 德纳里候选的 实景候选未通过 Commons 可复用 JPEG 元数据门禁。Bluestone 的 Pipestem 实景标为美国本地版 CC BY-SA 3.0，未通过现有许可登记和景点身份匹配。同景点 Commons 分类的 39 个条目也没有满足既定许可和尺寸的照片。 [德纳里候选](https://commons.wikimedia.org/wiki/File:Wonder_Lake_(5302649060).jpg) · [Bluestone 候选](https://commons.wikimedia.org/wiki/File:Bluestone_River_Pipestem.jpg)
- 修复乔治·罗杰斯·克拉克国家历史公园的入馆引用（`2ba1d99`）。原 NPS 访客入口返回 200，但两次直连均缺少登记证据。重新核实游客中心页和纪念堂页，将英文正文及 11 种译文指向仍明确给出入馆核对要求的官方游客中心页。12 个生产语言页面和 sitemap 已核对。首发账本原样保留，正文指纹由 `afd54183a4c315a7bcf19559eddb1bb116ebc183a7871f5fa0908f941b571c1b` 更新为 `a1c06639d6863e92922942636584746e9eee30d1607e004d315beb1831cc4750`。 [GitHub CI](https://github.com/jageros/travel/actions/runs/50950260945/job/157287610129) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/c5ece7a8-3807-453f-9b25-68d3f27c4437) · [NPS 游客中心](https://www.nps.gov/gero/planyourvisit/visitorcenters.htm)
- 纪念堂修复的正式站验收两次遇到客户端 HTTP/2 framing 错误。GitHub 和 Cloudflare 检查均成功，使用同一正式 URL 复测后，12 个正文页、新引用、配图、首页和 sitemap 检查通过。
- Adams 国家历史公园官方活动页在全量抓取中超时，随后从同一官方地址复抓成功，两项登记证据均匹配。 [NPS 活动页](https://www.nps.gov/adam/planyourvisit/things2do.htm)
- 3 项 Clipper 官方来源已恢复，并与现有基线匹配。
- 旧金山 3 篇交通攻略译文仍受 BART 官方来源和过期事实阻塞。稿件依赖的受阻来源为 `bart-sfo`。

## 2026-12-27 正文发布、补稿和译文

- 发布 Petrified Forest National Park（`20b0e41`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52112105635/job/161137303032) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/9fbdd925-0c62-498a-9666-b85779f67d49)
- 发布 Buffalo National River（`7325061`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52115571876/job/161148270401) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/267e7901-c3b1-4078-b22d-b829216ec775)
- 发布 Mesa Verde National Park: Cliff Palace views and how to plan a tour（`b478351`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52122126196/job/161169182204) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/8e080d54-c0f5-4324-a9fc-33855ea0ca2e)
- 英文发布占用北京时间当天 3 个名额。
- 补稿 `4241004` 将 Buffalo National River、Mesa Verde National Park: Cliff Palace views and how to plan a tour、Dry Tortugas National Park 加入队列，并登记 3 张授权实景照片。剩余待发 Dry Tortugas National Park，已核对其各语言正式地址返回 404，且未进入 sitemap。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52113331232/job/161141141732) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/9bac94f8-f417-4d6d-a726-5b17030fbebc)
- 2026-12-28 提交译文 `a7e7b4f` 并上线 33 份。校验覆盖 1067 份译文，170 项测试通过。生产站核验 36 个攻略页面、6 个配图地址、12 个语言首页、canonical 和语言互链。Sitemap 共有 1299 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52216434014/job/161472007063) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ba9a2f36-3b3a-4922-b3e5-305ee15838bc) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- BART vs Muni vs Clipper: what each name means for your trip 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Official source held: sfmta-fares (unavailable)`、`Official source held: sfmta-adult-single (unavailable)`、`Official source held: clipper-contactless (unavailable)`。
- San Francisco without a car: plan the journeys before the sights 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Expired fact: bart-sfo-station`、`Official source held: sfmta-fares (unavailable)`。
- SFO to Fisherman's Wharf with luggage: compare the whole transfer 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Expired fact: bart-sfo-station`、`Official source held: clipper-contactless (unavailable)`。
- 全量来源报告 `2026-12-27T14:14:19.952Z` 覆盖 284 项，269 项与基线一致，15 项不可用，0 项证据冲突。
- 本轮以机器核实的北京时间 12 月 27 日计算配额。远端与上次已完成部署一致，账本无待恢复发布。
- 石化森林和布法罗发布后的 GitHub 公开检查接口达到限额，分别等待北京时间 21:05:46 和 22:05:46 重置后核对已完成的 GitHub 与 Cloudflare 检查。梅萨维德的检查也因限流和连接错误跨日，依据 12 月 28 日接口恢复后的检查和生产复验记录验收。
- 复查排序靠前的六个候选。Denali 和 Bluestone 的备选实景仍欠缺符合现有规则的许可或地点元数据，Coltsville、Frances Perkins、African Burial Ground、Carlisle 的候选仍有尺寸、景点身份或底层作品复用限制，顺延采用已核验的三处景点。 [Denali 实景候选](https://commons.wikimedia.org/wiki/File:Denali_National_Park_near_Savage_River.jpg) · [Bluestone 实景分类](https://commons.wikimedia.org/wiki/Category:Bluestone_National_Scenic_River)
- NPS 比斯坎访客页间歇只返回页壳。14:07 UTC 起的全量复查重新取得与原基线匹配的完整证据，保留原来源链接和既有译文。 [NPS 比斯坎访客入口](https://www.nps.gov/bisc/planyourvisit/index.htm)
- 14:21 UTC 对全量报告中出现传输错误的 6 个官方入口逐项重试，均重新取得登记证据。生产快照保留全量报告的原始结果。

## 2026-12-28 正文发布、补稿和译文

- 发布 Dry Tortugas National Park（`2ad12e9`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52219625385/job/161482236809) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/6c40bf6d-3a63-4326-baff-dfa53aa859b6)
- 发布 Cumberland Island National Seashore（`ed4df39`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52290522162/job/161712685958) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/033009aa-eb50-4fde-baa1-504b330e19b4)
- 发布 Hagerman Fossil Beds National Monument（`221e947`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52295683745/job/161729783139) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/faf2484d-d983-4735-90ec-ab873ba0bd66)
- 英文发布占用北京时间当天 3 个名额。
- 补稿 `5e58c4b` 将 Cumberland Island National Seashore、Hagerman Fossil Beds National Monument、Pullman National Historical Park: A Chicago walk through labor history 加入队列，并登记 3 张授权实景照片。剩余待发 Pullman National Historical Park: A Chicago walk through labor history，已核对其各语言正式地址返回 404，且未进入 sitemap。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52239554961/job/161545670470) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/dcdcb927-fe5f-4518-8fd4-96d68e1c9fa1)
- 2026-12-28 提交译文 `a2ea01e` 并上线 33 份。校验覆盖 1100 份译文，170 项测试通过。生产站核验 36 个攻略页面、6 个配图地址、12 个语言首页、canonical 和语言互链。Sitemap 共有 1335 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52296585305/job/161732792542) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/07dd7f6d-e60d-46b8-a3f7-0d6e0c722666) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- BART vs Muni vs Clipper: what each name means for your trip 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Official source held: clipper-contactless (unavailable)`。
- San Francisco without a car: plan the journeys before the sights 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Expired fact: bart-sfo-station`。
- SFO to Fisherman's Wharf with luggage: compare the whole transfer 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Expired fact: bart-sfo-station`、`Official source held: clipper-contactless (unavailable)`。
- 全量来源报告 `2026-12-28T12:26:49.901Z` 覆盖 292 项，278 项与基线一致，13 项不可用，1 项正文发生变化，1 项证据冲突。
- 以北京时间 12 月 28 日账本计算英文配额。远端基线与上次已验收的生产提交一致。
- 干龟岛的 GitHub 公开检查接口达到限额，随后查询连接出现 TLS 错误。14:24 北京时间恢复查询后，核实同一提交的 GitHub CI、Cloudflare 构建 ID 与正式页面。干龟岛的正文、图片和 sitemap 在查询受阻期间已独立复验。
- 排序靠前的六个候选最近核验仍缺符合现有规则的封面。Denali 与 Bluestone 的备选实景存在地点匹配或许可问题，Coltsville、Frances Perkins、African Burial Ground、Carlisle 存在尺寸、身份或复用依据不足。本轮采用后续三处通过官方和授权照片核验的景点。 [Denali 实景候选](https://commons.wikimedia.org/wiki/File:Denali_National_Park_near_Savage_River.jpg) · [Bluestone 实景分类](https://commons.wikimedia.org/wiki/Category:Bluestone_National_Scenic_River)
- Hagerman 的 NPS 开放时间直达页返回 HTTP 500，正文采用已读取的 NPS 公告与状况入口。 [NPS 公告与状况](https://www.nps.gov/hafo/planyourvisit/conditions.htm)
- 补稿的 GitHub 公开检查读取遇到限流与 TLS 连接错误。后续取得同一提交的成功 GitHub 检查与 Cloudflare 构建，再复验三篇待发稿的各语言路径。
- 坎伯兰岛上线初期的生产复验先遇到 sitemap 缺项，随后一张封面请求返回带 CF-Cache-Status HIT 的 HTTP 404。以相同 URL 间隔重试后，sitemap、正文、两张配图和首页均通过校验。
- 比斯坎的访客页早期再次返回缺正文的页面。随后的两次全量检查重新取得与原基线相同的正文和证据。 [NPS 比斯坎访客入口](https://www.nps.gov/bisc/planyourvisit/index.htm)
- 最后一轮全量抓取中，El Camino Real de los Tejas 访客链接返回内嵌 CMSB 503 错误页，触发证据保护。12:32 UTC 两次复查原链接均取得匹配基线和原证据的正文。另有 4 个 NPS 登记来源从 HTTP 500 恢复，逐项复查均取得匹配基线的正文。全量报告保留当时的抓取结果。 [NPS 访客入口](https://www.nps.gov/elte/planyourvisit/index.htm)
- 译文部署期间的公开检查接口再次限流。正式站先完成独立复验，21:21 北京时间重置后核实同一提交的 GitHub CI 和 Cloudflare 构建并再次复验。

## 2026-12-30 正文发布、补稿和译文

- 发布 Pullman National Historical Park: A Chicago walk through labor history（`7e46626`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52654580504/job/162947810368) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/57311a70-171c-4ced-87b8-ee3bb8c7413f)
- 发布 Lincoln Boyhood National Memorial: The farm and Trail of Twelve Stones（`4862314`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52661421526/job/162970431691) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/3ab0ed9a-b500-4009-a652-54a4b343389f)
- 发布 Fort Scott National Historic Site（`0e6f7a5`）。正式正文、配图、canonical、首页和 sitemap 已逐篇验收。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52668908356/job/162995096512) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/6cf9a0b8-8a0c-407f-83b6-46cf755a5cee)
- 英文发布占用北京时间当天 3 个名额。
- 补稿 `726ed22` 将 Lincoln Boyhood National Memorial: The farm and Trail of Twelve Stones、Fort Scott National Historic Site、Jean Lafitte National Historical Park and Preserve 加入队列，并登记 3 张授权实景照片。剩余待发 Jean Lafitte National Historical Park and Preserve，已核对其各语言正式地址返回 404，且未进入 sitemap。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52659306453/job/162963334558) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/2e167792-40b0-43f9-8264-4c14fb1dbc85)
- 2026-12-30 提交译文 `58cbcfd` 并上线 33 份。校验覆盖 1133 份译文，170 项测试通过。生产站核验 36 个攻略页面、6 个配图地址、12 个语言首页、canonical 和语言互链。Sitemap 共有 1371 个地址。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52675635165/job/163017136703) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/a91ae0d1-4685-472e-973e-c1e36eb212b6) · [站点地图](https://www.cedartrips.com/sitemap.xml)
- BART vs Muni vs Clipper: what each name means for your trip 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Official source held: clipper-contactless (unavailable)`、`Expired fact: clipper-separate-riders`。
- San Francisco without a car: plan the journeys before the sights 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Expired fact: bart-sfo-station`。
- SFO to Fisherman's Wharf with luggage: compare the whole transfer 的译文等待来源或事实复核。受阻项目为 `Official source held: bart-sfo (unavailable)`、`Expired fact: bart-sfo-station`、`Official source held: clipper-contactless (unavailable)`、`Expired fact: clipper-separate-riders`。
- 修复风洞国家公园的导览来源（`a2bbc76`）。NPS 原访客入口多次仅返回页壳，改用说明相同入洞要求的官方导览页。英文及 11 种译文通过来源校验和正式站检查。首发账本原样保留，原文指纹由 `604dbfe601ed1832dadec2dbdcc743920afe8c8f7f6900c28f974f5b396fe16e` 更新为 `466eaaf0d6068267ad32f834f413bec7f025b2ac8d070ecde10c8ca06371e520`。 [GitHub CI](https://github.com/jageros/travel/actions/runs/52676752835/job/163020818211) · [Cloudflare 部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/d9a7b23d-f2ce-402f-be03-928ea9f8724a) · [NPS 导览页](https://www.nps.gov/wica/planyourvisit/guidedtours.htm)
- 全量来源报告 `2026-12-30T03:11:55.210Z` 覆盖 300 项，288 项与基线一致，11 项不可用，1 项正文发生变化，1 项证据冲突。
- 远端基线与上次已验收的生产提交一致。本轮按北京时间 12 月 30 日账本计算英文配额。
- 普尔曼上轮官方概况返回 HTTP 500，01:22 UTC 定向复查三项登记来源，正文哈希与基线一致，逐项证据齐全。 [NPS 概况](https://www.nps.gov/pull/index.htm)
- 较高顺位的 Denali、Coltsville、Frances Perkins、African Burial Ground、Carlisle 和 Bluestone 仍受已记录的照片尺寸、身份或许可问题阻塞。Ala Kahakai 的确切 Commons 路段照为 375×180 像素且标注公有领域。Camp Nelson 定向核验四张实景，许可标识为公有领域或单独署名声明，未满足现有入队门禁。 [Ala Kahakai 路段照片](https://commons.wikimedia.org/wiki/File:ALKA_trailsection.jpg)
- Camp Nelson 未通过本轮照片核验后按州覆盖顺位选入 Jean Lafitte。Jean Lafitte 的访客入口曾返回 HTTP 500，重试取得登记证据后通过入队。本稿提示核对 Barataria 施工期间的开放线路。 [NPS Barataria 指南](https://www.nps.gov/jela/planyourvisit/barataria-preserve.htm)
- 01:27 UTC 定向复查恢复 5 个官方入口的基线与原有证据。Brown v. Board 原访客页三次仍返回仅含导航的正文，NPS 问答页可用于后续复核。 [NPS 问答页](https://www.nps.gov/brvb/faqs.htm)
- GitHub 公开接口读取普尔曼检查时限流。正式站先独立复验，09:58 北京时间重置后核实对应提交的 GitHub CI 与 Cloudflare 构建。
- 林肯童年纪念地和斯科特堡的正式页、配图、首页与 sitemap 在 GitHub 公开检查接口限流时先独立核对。接口分别在北京时间 10:59 和 11:59 恢复后，核实两篇对应提交的 GitHub CI 与 Cloudflare 成功记录。
