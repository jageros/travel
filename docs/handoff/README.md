# Cedar Trips 当前交接

整理日期：**2026-12-30，Asia/Shanghai**。本页记录首页改动、定时任务结果和历史快照。下次必须重新核对远端、运行记录和部署。先读根目录 [AGENTS.md](../../AGENTS.md)，再按本页接续。项目决策见 [推进历史](history.md)，执行优先级见 [后续计划](roadmap.md)。

### 2026-12-30 定时任务结果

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

### 2026-12-28 定时任务结果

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

### 2026-12-27 定时任务结果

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

### 2026-12-22 定时任务结果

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

### 2026-12-21 定时任务结果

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

### 2026-12-20 定时任务结果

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

### 2026-12-19 定时任务结果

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

### 2026-12-18 定时任务结果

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

### 2026-12-17 定时任务结果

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

### 2026-12-16 定时任务结果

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

### 2026-12-15 定时任务结果

- 依次发布 Medgar and Myrlie Evers Home National Monument（`bb65ba7`）、George Washington Carver National Monument（`d574de7`）、Big Hole National Battlefield（`896ab45`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Medgar and Myrlie Evers Home National Monument CI](https://github.com/jageros/travel/actions/runs/49438237931/job/152180670896) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ab325e68-a861-40ef-a5a6-e3b808608b15) · [George Washington Carver National Monument CI](https://github.com/jageros/travel/actions/runs/49440231656/job/152187495973) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/98cf49ce-3b28-482e-b15c-0bb77c9f8253) · [Big Hole National Battlefield CI](https://github.com/jageros/travel/actions/runs/49441517536/job/152191878867) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/e9ea20fd-0047-4fbc-a319-765d98f9fb77)
- 补稿 `642e71a` 将 Big Hole National Battlefield、George Washington Carver National Monument、Homestead National Historical Park 加入待发队列。核验 8 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/49438952900/job/152183112404) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/a9d031be-3417-4a5c-9845-4a0eb470b2af)
- 译文 `a839cdc` 为 Big Hole National Battlefield、George Washington Carver National Monument、Medgar and Myrlie Evers Home National Monument上线 33 份译文。内容校验覆盖 803 份译文，170 项测试通过。生产和预览分别核验 1012、1013 页。线上检查覆盖 36 个攻略地址、6 个响应式图片地址、12 个语言首页、canonical、双向 hreflang 和 1011 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/49442232584/job/152194313221) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/32a0e869-cf68-4c52-b1dd-4694a07e1278) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-15T01:46:38.052Z` 覆盖 225 项，216 项与基线一致，9 项不可用，0 项证据冲突。布朗诉教育委员会国家历史公园访客页现行证据继续匹配基线。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 旧金山三篇交通指南的译文继续等待 BART、Clipper 官方来源恢复及到期事实复核。
- 开轮复验上一版 `5852cc2`（Cloudflare `674be8dd-e015-43f1-9032-6276b66ee4fd`）时，繁体中文首页及大波蒂奇一张正式配图先后遇到 curl 35 `LibreSSL SSL_connect: SSL_ERROR_SYSCALL`。按 15 秒、30 秒间隔对相同规范地址复测，北京时间 09:21:56 完成全部 12 个语言首页、最新文章及配图复验，sitemap 仍为 975 项。这两次错误发生在 TLS 连接阶段，未收到 HTTP 状态或 CDN 响应头。
- Birmingham 授权候选的当代雕塑仍缺独立复用确认。Denali、Coltsville 和 Frances Perkins 暂无同时通过景点身份及许可检查的照片。本轮改用已核验的顺位候选。

### 2026-12-14 定时任务结果

- 依次发布 Keweenaw National Historical Park（`0454e12`）、Boston National Historical Park（`0d56970`）、Grand Portage National Monument（`5362f38`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Keweenaw National Historical Park CI](https://github.com/jageros/travel/actions/runs/49190818273/job/151325276956) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/747ffc14-0871-4567-84dd-c4ab18b14b2c) · [Boston National Historical Park CI](https://github.com/jageros/travel/actions/runs/49192244828/job/151329919525) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ff1d0789-b0f6-42aa-8e0b-dbe96e88657f) · [Grand Portage National Monument CI](https://github.com/jageros/travel/actions/runs/49193549479/job/151334113716) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/563c6758-372d-41c4-b0c4-59f4f0530302)
- 补稿 `e119374` 将 Boston National Historical Park、Grand Portage National Monument、Medgar and Myrlie Evers Home National Monument 加入待发队列。核验 7 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/49191330298/job/151326982722) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/481d940e-b5c8-4964-9d05-678d1a15504d)
- 译文 `558091b` 为 Boston National Historical Park、Grand Portage National Monument、Keweenaw National Historical Park上线 33 份译文。内容校验覆盖 770 份译文，170 项测试通过。生产和预览分别核验 976、977 页。线上检查覆盖 36 个攻略地址、6 个响应式图片地址、12 个语言首页、canonical、双向 hreflang 和 975 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/49194079328/job/151335802681) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/adaf24d6-5e71-43ad-8aa5-2159aa26b5cd) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-14T01:37:05.403Z` 覆盖 217 项，208 项与基线一致，9 项不可用，0 项证据冲突。布朗诉教育委员会国家历史公园访客页现行证据继续匹配基线。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 旧金山三篇交通指南的译文继续等待 BART、Clipper 官方来源恢复及到期事实复核。
- 波士顿已找到拍到老北教堂及港湾一带的授权实景照片，替代旧游客中心候选。埃弗斯故居采用核验通过的实景原图及当前官方概况、访客页，可选亮点页的超时未影响已登记证据。Birmingham、Denali、Coltsville 和 Frances Perkins 继续等待满足景点身份及复用许可要求的照片。

### 2026-12-13 定时任务结果

- 依次发布 Abraham Lincoln Birthplace National Historical Park（`10f36bf`）、El Camino Real de los Tejas National Historic Trail（`6918849`）、Baltimore-Washington Parkway（`e830c82`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Abraham Lincoln Birthplace National Historical Park CI](https://github.com/jageros/travel/actions/runs/49050174389/job/150877104426) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/2b613224-9f99-4a34-ad49-1f566434f076) · [El Camino Real de los Tejas National Historic Trail CI](https://github.com/jageros/travel/actions/runs/49051174883/job/150880362218) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/44ef3e3b-57e2-419a-a96b-8532c57711f6) · [Baltimore-Washington Parkway CI](https://github.com/jageros/travel/actions/runs/49051840971/job/150882506958) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/7ed5d950-96cb-47e9-8449-6ddcf784f5be)
- 补稿 `40eb728` 将 Baltimore-Washington Parkway、El Camino Real de los Tejas National Historic Trail、Keweenaw National Historical Park 加入待发队列。核验 8 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/49050552261/job/150878347596) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/458f1df9-5dc0-492d-b161-0c184828e7ff)
- 译文 `3b0d275` 为 Abraham Lincoln Birthplace National Historical Park、Baltimore-Washington Parkway、El Camino Real de los Tejas National Historic Trail上线 33 份译文。内容校验覆盖 737 份译文，170 项测试通过。生产和预览分别核验 940、941 页。线上检查覆盖 36 个攻略地址、6 个响应式图片地址、12 个语言首页、canonical、双向 hreflang 和 939 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/49052255441/job/150883843124) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/e9b73c2f-e6c6-4205-91ad-d1dcfde4f344) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-13T01:31:43.119Z` 覆盖 210 项，201 项与基线一致，9 项不可用，0 项证据冲突。布朗诉教育委员会国家历史公园访客页现行证据继续匹配基线。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 旧金山三篇交通指南的译文继续等待 BART、Clipper 官方来源恢复及到期事实复核。
- Frances Perkins 暂无符合许可及景点身份校验的照片。Boston 唯一通过身份匹配的照片为旧游客中心，本轮保留待选，采用了顺位候选 Keweenaw。

### 2026-12-12 定时任务结果

- 依次发布 George Rogers Clark National Historical Park（`354da34`）、Herbert Hoover National Historic Site（`e9b3645`）、Fort Larned National Historic Site（`f2af043`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [George Rogers Clark National Historical Park CI](https://github.com/jageros/travel/actions/runs/48912228339/job/150430249444) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/9f81ae70-dab2-494f-9d8e-7367b2325ec5) · [Herbert Hoover National Historic Site CI](https://github.com/jageros/travel/actions/runs/48913702437/job/150435255198) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/f47bd44b-8eb4-4bb6-885d-ee0efb8afb5c) · [Fort Larned National Historic Site CI](https://github.com/jageros/travel/actions/runs/48914565059/job/150438176790) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/3b2797ec-ffd2-4996-9e20-53f4ad73417d)
- 补稿 `511a08a` 将 Abraham Lincoln Birthplace National Historical Park、Fort Larned National Historic Site、Herbert Hoover National Historic Site 加入待发队列。核验 8 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/48912763146/job/150432065724) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/31b06052-71e2-467f-985d-c187b16436b6)
- 译文 `4e94589` 为 Fort Larned National Historic Site、George Rogers Clark National Historical Park、Herbert Hoover National Historic Site上线 33 份译文。内容校验覆盖 704 份译文，170 项测试通过。生产和预览分别核验 904、905 页。线上检查覆盖 36 个攻略地址、6 个响应式图片地址、12 个语言首页、canonical、双向 hreflang 和 903 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/48915059556/job/150439857321) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/11557e93-d6fa-4cfe-8d90-2ec132bfe7b3) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-12T01:39:41.195Z` 覆盖 202 项，193 项与基线一致，9 项不可用，0 项证据冲突。布朗诉教育委员会国家历史公园访客页现行证据继续匹配基线。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 旧金山三篇交通指南的译文继续等待 BART、Clipper 官方来源恢复及到期事实复核。
- Birmingham 的匹配图片含复用权利尚未确认的当代雕塑。Denali 和 Coltsville 未找到同时通过现有景点身份及许可校验的照片。

### 2026-12-11 定时任务结果

- 依次发布 Hawaiʻi Volcanoes National Park（`743f869`）、Craters of the Moon National Monument & Preserve（`b5b3894`）、New Philadelphia National Historic Site（`796cf49`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Hawaiʻi Volcanoes National Park CI](https://github.com/jageros/travel/actions/runs/48697076500/job/149686920237) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/1180fbd2-87a3-4738-a454-230343c7225e) · [Craters of the Moon National Monument & Preserve CI](https://github.com/jageros/travel/actions/runs/48698655450/job/149692330228) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/2f1ab820-f249-409f-8031-ae164b7c998a) · [New Philadelphia National Historic Site CI](https://github.com/jageros/travel/actions/runs/48699638574/job/149695683807) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/08e2e0ca-f917-4662-b124-11edf80771d5)
- 补稿 `5f01824` 将 Craters of the Moon National Monument & Preserve、George Rogers Clark National Historical Park、New Philadelphia National Historic Site 加入待发队列。核验 9 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/48697739152/job/149689182811) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/03efb098-d782-406d-8ae7-99ddd8d42beb)
- 译文 `0c2bf33` 为 Craters of the Moon National Monument & Preserve、Hawaiʻi Volcanoes National Park、New Philadelphia National Historic Site、金门大桥无车指南 上线 44 份译文。671 份译文的校验和 170 项测试通过，生产和预览分别核验 868、869 页。线上检查覆盖 48 个攻略地址、8 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 867 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/48700792161/job/149699565135) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/75e57d9d-ad1d-476e-853f-2206118c7e8e) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-11T02:35:14.014Z` 覆盖 194 项，185 项与基线一致，9 项不可用，0 项证据冲突。已核对并登记布朗诉教育委员会国家历史公园访客页的新证据，来源基线匹配。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)
- 金门大桥多语言修复经 [PR #67](https://github.com/jageros/travel/pull/67) 合并（`6a20df2`）。本地化正文覆盖四段景点亮点和无车规划，发布时核对全部五项官方来源；英文原文和历史指纹保持原样。 [代码 CI](https://github.com/jageros/travel/actions/runs/48700278644/job/149697828449) · [代码部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/c52f7563-f27c-4531-84f7-1d840dda6621)
- 本机最初缺少 GitHub 的 ED25519 主机记录，连接在认证前被严格检查拦下。对照 GitHub 公布的主机指纹后，给本次发布的 SSH 443 连接指定独立的主机校验文件，沿用现有身份并保持严格校验。重新核对远端基线后推送成功。 [GitHub 主机指纹](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints)
- 旧金山三篇交通原文的译文继续受 BART、Clipper 官方页面 HTTP 403 和过期事实限制。保留英语原文，待官方来源能重新核验后再补译。
- 候选继续遵守照片登记门禁。Birmingham 的图库素材含当代雕塑，底层作品复用许可待核。Denali 和 Coltsville 的实景照片未通过现有景点身份或许可检查。

### 2026-12-10 定时任务结果

- 依次发布 Great Sand Dunes National Park & Preserve（`d0e676e`）、Biscayne National Park（`fdabe1e`）、Chattahoochee River National Recreation Area（`7f3f999`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Great Sand Dunes National Park & Preserve CI](https://github.com/jageros/travel/actions/runs/48448188190/job/148817269755) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/f762f50d-ddf6-46f2-8c8f-0a18de67f637) · [Biscayne National Park CI](https://github.com/jageros/travel/actions/runs/48449618596/job/148822153756) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/0f473d40-dbee-448f-a6f0-c15cbff2b423) · [Chattahoochee River National Recreation Area CI](https://github.com/jageros/travel/actions/runs/48450511837/job/148825217586) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/07e2831b-aa4f-4fd8-960d-215fd3e895e8)
- 补稿 `6e73ec0` 将 Biscayne National Park、Chattahoochee River National Recreation Area、Hawaiʻi Volcanoes National Park 加入待发队列。核验 7 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/48448719514/job/148819093873) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/b34bd23f-eb30-413c-84d1-32c4e8c6ff83)
- 译文 `8885661` 为 Biscayne National Park、Chattahoochee River National Recreation Area、Great Sand Dunes National Park & Preserve 上线 33 份译文。627 份译文的校验和 168 项测试通过，生产和预览分别核验 821、822 页。线上检查覆盖 36 个攻略地址、6 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 820 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/48451083653/job/148827157006) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/2e8039ce-6b62-4714-9e3e-551c7f0b3176) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-10T01:39:33.141Z` 覆盖 185 项，175 项与基线一致，9 项不可用，1 项证据冲突。布朗诉教育委员会国家历史公园访客页的旧证据仍需更新。
- 三篇新稿各发布 11 种译文。旧金山三篇原文仍受 BART、Clipper 来源不可用或事实到期限制，Golden Gate Bridge 原文仍待本地化模板补齐景点段落及官方引用。
- 12 月 8 日曾因原图下载超时搁置的 Chattahoochee，本轮已重新下载 Commons 原图、核对哈希和许可并入队、上线。Hawaiʻi Volcanoes 的公园概况及访客资料恢复可用，实景照片通过核验，保留待发。Birmingham Civil Rights 的候选图仍有雕塑权利疑点，Denali 和 Coltsville 暂无符合景点匹配校验的 JPEG。

### 2026-12-09 定时任务结果

- 依次发布 Arkansas Post National Memorial（`d760909`）、Apostle Islands National Lakeshore（`46f1170`）、Chiricahua National Park（`2dbf1c1`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Arkansas Post National Memorial CI](https://github.com/jageros/travel/actions/runs/48204363805/job/147964385313) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/6d3945c7-1a93-49d4-a012-a4864b52bdaf) · [Apostle Islands National Lakeshore CI](https://github.com/jageros/travel/actions/runs/48205955199/job/147969786064) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/d32dae69-fe7e-47a9-b755-e97f4d62e90a) · [Chiricahua National Park CI](https://github.com/jageros/travel/actions/runs/48206801015/job/147972626087) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/e6abfa6b-bc2f-4e7b-a481-35b6eb9eea13)
- 补稿 `5d97834` 将 Apostle Islands National Lakeshore、Chiricahua National Park、Great Sand Dunes National Park & Preserve 加入待发队列。核验 7 项 NPS 来源和 3 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/48204876809/job/147966123280) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/ff483f1b-d376-4916-915d-94eac0c5182d)
- 译文 `a7cc897` 为 Apostle Islands National Lakeshore、Arkansas Post National Memorial、Chiricahua National Park 上线 33 份译文。594 份译文的校验和 168 项测试通过，生产和预览分别核验 785、786 页。线上检查覆盖 36 个攻略地址、6 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 784 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/48207255100/job/147974169429) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/c8579b4b-2279-4ab0-8181-6523a2e43b46) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-09T01:38:02.480Z` 覆盖 178 项，168 项与基线一致，9 项不可用，1 项证据冲突。布朗诉教育委员会国家历史公园访客页的旧证据仍需更新。
- 三篇新稿各发布 11 种译文。旧金山三篇原文仍有 BART、Clipper 来源不可用或事实过期。Golden Gate Bridge 原文仍待多语言模板补齐景点段落和官方引用。
- 12 月 8 日超时的 Apostle Islands 和 Chiricahua 均已重新抓取 NPS 证据和完整 Commons 原图，验证原图哈希和许可后入队，并经正常发布门禁上线。Great Sand Dunes 的官方来源与原图也通过校验，保留待发。Birmingham Civil Rights 的候选图仍有雕塑权利疑点，Denali 和 Coltsville 暂无符合身份校验的 Commons JPEG。

### 2026-12-08 定时任务结果

- 依次发布 Shenandoah National Park（`8c6f91a`）、Mount Rainier National Park（`599da1b`）、New River Gorge National Park & Preserve（`f2f24bd`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Shenandoah National Park CI](https://github.com/jageros/travel/actions/runs/47963895404/job/147132870813) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/dbe56100-4044-4cc3-b8a5-24e60a91d4f9) · [Mount Rainier National Park CI](https://github.com/jageros/travel/actions/runs/47966520415/job/147141605738) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/21a2205c-0f8d-4cb3-9c1f-84d1ed83c312) · [New River Gorge National Park & Preserve CI](https://github.com/jageros/travel/actions/runs/47968999623/job/147149976764) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/1b7c463c-d42f-4b3e-aa6f-18d1a459e9dc)
- 补稿 `d53a8ea` 将 Arkansas Post National Memorial 加入待发队列。核验 2 项 NPS 来源和 1 张 Commons 实景照片。队列现有 1 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47970609968/job/147155443330) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/5d69d147-e58f-4b4c-be56-67f4643c0bf4)
- 译文 `6f8a4d6` 为 Mount Rainier National Park、New River Gorge National Park & Preserve、Shenandoah National Park、旧金山滨水交通攻略 上线 44 份译文。561 份译文的校验和 168 项测试通过，生产和预览分别核验 749、750 页。线上检查覆盖 48 个攻略地址、8 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 748 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/47976475797/job/147174975550) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/9a9dbaff-e957-4cf7-8a5f-4651fb779034) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-08T02:04:31.718Z` 覆盖 169 项，154 项与基线一致，14 项不可用，1 项证据冲突。布朗诉教育委员会国家历史公园访客页的旧证据仍需更新。
- 旧金山滨水交通的译文保留六节正文、三张表和站名。正文仍沿用原文的英文站内链接，英文 Muni 通票攻略已有译文可切换。
- 新河峡谷首次推送在 SSH 443 握手问候阶段超时。确认远端仍在上一发布提交后，同一提交重试成功，未重复登记英文名额。
- 正式站复测遇到超时，重试取得页面、sitemap 和封面响应。已完整下载核验过的带哈希封面，本轮复测其 HTTP 状态和 JPEG 类型；其余配图按完整字节核验。
- 最后一轮全量抓取后的只读复测中，Balboa Park、Acadia 的概况和访客页、Hot Springs 概况匹配登记基线及证据，Acadia 亮点页仍超时。定向复测没有改写全量报告。
- Apostle Islands 和 Chiricahua 的入队复抓反复超时，实际补入一篇。Chattahoochee 原图在 TLS 阶段反复超时，Hawaiʻi Volcanoes 无可用官方正文，New Philadelphia 和 George Rogers Clark 研究请求超时。 [两份可重验提案](pending/2026-12-08/intake/README.md)

### 2026-12-07 定时任务结果

- 依次发布 Big Bend National Park（`e400f8f`）、Arches National Park（`e5c27a3`）、Marsh-Billings-Rockefeller National Historical Park（`11959ff`），北京时间当天使用 3 个英文名额。逐篇核验 GitHub CI、Cloudflare、正式页、图片、canonical、首页和 sitemap。 [Big Bend National Park CI](https://github.com/jageros/travel/actions/runs/47735006565/job/146352876912) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/be404b06-ef48-4c99-9bce-8e4e0d81917d) · [Arches National Park CI](https://github.com/jageros/travel/actions/runs/47735696280/job/146355106716) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/50fd29f6-b7dc-45ae-baef-2463d166e855) · [Marsh-Billings-Rockefeller National Historical Park CI](https://github.com/jageros/travel/actions/runs/47736411832/job/146357385396) · [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/36e0abde-fe2e-4a61-88f0-a285c756b15a)
- 补稿 `f5227d8` 将 Mount Rainier National Park、New River Gorge National Park & Preserve、Shenandoah National Park 加入待发队列。核验 9 项 NPS 来源和 3 张 Commons 实景照片。队列现有 3 篇。正式待发地址返回 404，各语言待发地址均排除在 sitemap 之外。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47736785913/job/146358573878) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/cd9a29d7-912c-4ec4-93c9-da8854cd620d)
- 译文 `221fc95` 为 Arches National Park、Big Bend National Park、Marsh-Billings-Rockefeller National Historical Park、Muni 通票比较 上线 44 份译文。517 份译文的校验和 168 项测试通过，生产和预览分别核验 702、705 页。线上检查覆盖 48 个攻略地址、8 张响应式图片、12 个语言首页、canonical、双向 hreflang 和 701 个 sitemap 地址。 [译文 CI](https://github.com/jageros/travel/actions/runs/47737123855/job/146359669325) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/01618b83-ebdf-408b-acbe-0c83991668e6) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 全量来源报告 `2026-12-07T02:31:09.259Z` 覆盖 160 项，150 项与基线一致，9 项不可用，1 项证据冲突。布朗诉教育委员会国家历史公园访客页的旧证据仍需更新。
- Codex 桌面端更新重启后，核对远端与本地 Big Bend 提交一致，等待对应 CI 和 Cloudflare 结束，验证正式页面后继续使用当天账本的剩余额度。
- Muni 通票的译文保留正文的两张表、票价公式和官方链接。互动票价计算器当前仅在英文页面提供。相关 BART 出行指南有来源阻塞，正文链接仍可访问英文版本。
- 12 月 5 日超时的 Haleakalā 与 Agate Fossil Beds 访客页本轮均恢复抓取，并通过基线核对。
- 补稿时跳过 Birmingham Civil Rights 的雕塑衍生权利疑点。Denali 和 Coltsville 的官方研究已可访问，本轮仍无通过景点匹配校验的 Commons JPEG。

### 2026-12-05 定时任务结果

- 依次发布 Congaree National Park（`e591dbb`）、Badlands National Park（`daff4e0`）、Great Smoky Mountains National Park（`4a5df77`），用完北京时间当天三个英文名额。逐篇核对 GitHub CI、Cloudflare、正式页、配图、canonical、英文首页和 sitemap。 [Congaree National Park CI](https://github.com/jageros/travel/actions/runs/47460980292/job/145486171330) / [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/a39739da-22f1-46a3-a575-827fb42d02bc) · [Badlands National Park CI](https://github.com/jageros/travel/actions/runs/47461536733/job/145488020601) / [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/1091f2f4-6724-4980-8686-c71e67d46bb2) · [Great Smoky Mountains National Park CI](https://github.com/jageros/travel/actions/runs/47462157663/job/145490066342) / [部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/6f953709-c563-4270-85cc-136fb215880e)
- 补稿 `b63f4a3` 将 Arches National Park、Big Bend National Park、Marsh-Billings-Rockefeller National Historical Park 加入待发队列。核验 8 项 NPS 来源和 3 张 Commons 实景照片，队列现有 3 篇。待发地址返回 404，sitemap 排除各语言待发地址。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47462570832/job/145491425800) · [补稿部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/07482bb0-18f0-4311-920e-41e5bbeca37f)
- 译文 `861950d` 为 Badlands National Park、Congaree National Park、Great Smoky Mountains National Park、Theodore Roosevelt National Park 上线 44 份译文，473 份译文校验和 168 项测试通过。生产与预览分别核验 655、658 页。正式检查覆盖 48 个攻略地址、双向 hreflang、8 个 JPEG、12 个语言首页和 654 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/47462938554/job/145492626787) · [译文部署](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/111d8e07-55c2-4d65-9be8-40936c353386) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 此前暂存的 Theodore Roosevelt National Park 的 11 份译文已实际部署。最后一次全量来源报告 `2026-12-05T01:31:14.324Z` 覆盖 152 项，140 项匹配基线，11 项不可用，1 项证据冲突。
- Haleakalā 与 Agate Fossil Beds 的访客页在全量抓取和两次定向复测中均超时，保留现有来源阻塞。
- 补稿时跳过 Birmingham Civil Rights 的雕塑衍生权利疑点、Denali 的照片匹配缺口和 Coltsville 官方研究入口的两次超时。
- 已复核布朗诉教育委员会国家历史公园访客页。本次官方简介列出开放时间、方向和无障碍信息，联系信息仍位于页面页脚。旧证据片段已消失，后续按内容更新流程重审事实措辞及受影响译文。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)

### 2026-12-04 定时任务结果

- 依次发布 Great Egg Harbor River（`0ef3ee0`）、Allegheny Portage Railroad National Historic Site（`74873cc`）、Roger Williams National Memorial（`6f07a99`），用完北京时间当天三个英文名额。逐篇核对 GitHub CI、Cloudflare、正式页、配图、canonical、英文首页和 sitemap。 [Great Egg Harbor River CI](https://github.com/jageros/travel/actions/runs/47255581759/job/144781908048) · [Allegheny Portage Railroad National Historic Site CI](https://github.com/jageros/travel/actions/runs/47256299868/job/144784317163) · [Roger Williams National Memorial CI](https://github.com/jageros/travel/actions/runs/47256997678/job/144786679282)
- 补稿 `11cf9e5` 将 Badlands National Park、Congaree National Park、Great Smoky Mountains National Park 加入待发队列。核验 9 项 NPS 来源和 3 张 Commons 实景照片，队列现有 3 篇。待发地址返回 404，sitemap 排除各语言待发地址。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47257475575/job/144788315584)
- 译文 `ba55a59` 为 Allegheny Portage Railroad National Historic Site、Great Egg Harbor River、Roger Williams National Memorial、Saint-Gaudens National Historical Park 上线 44 份译文，429 份译文校验和 168 项测试通过。生产与预览分别核验 608、611 页。正式检查覆盖 48 个攻略地址、双向 hreflang、8 个 JPEG、12 个语言首页和 607 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/47257885243/job/144789704970) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- Theodore Roosevelt National Park 的 11 份已准备译文保留在本地接续分支，等待下轮额度。最后一次全量来源报告 `2026-12-04T03:06:47.270Z` 覆盖 143 项，133 项匹配基线，9 项不可用，1 项证据冲突。

### 2026-12-03 部署恢复与定时任务结果

- 恢复提交 `d603a0c` 包含事故文档。原内容构建与恢复提交的 789 个生产文件逐字节相同。GitHub 和 Cloudflare 均通过，Theodore Roosevelt 正式页、封面、canonical、英文首页和 sitemap 已核验，原账本登记保留。 [恢复构建](https://github.com/jageros/travel/runs/143928326186) · [正式攻略](https://www.cedartrips.com/destinations/theodore-roosevelt-national-park/)
- 依次发布 Cuyahoga Valley（`769d7d8`）、Chickasaw（`3f01269`）、Crater Lake（`b32d471`），用完北京时间当天三个英文名额。逐篇核对目标提交的 GitHub、Cloudflare、正式页、配图、canonical、英文首页和 sitemap。 [Cuyahoga Valley CI](https://github.com/jageros/travel/actions/runs/47011343117/job/143929709249) · [Chickasaw CI](https://github.com/jageros/travel/actions/runs/47011927046/job/143931707135) · [Crater Lake CI](https://github.com/jageros/travel/actions/runs/47012794970/job/143934657353)
- 补稿 `a90170f` 将 Allegheny Portage Railroad National Historic Site、Great Egg Harbor River、Roger Williams National Memorial 加入待发队列。核验 8 项 NPS 来源及 3 张 Commons 实景照片，补入本轮上限三篇，队列现有 3 篇。新增待发地址返回 404，sitemap 排除各语言待发地址。 [补稿 CI](https://github.com/jageros/travel/actions/runs/47013246865/job/143936192706)
- 译文 `63cfb8b` 为 Chickasaw、Crater Lake、Cuyahoga Valley、Cape Hatteras 上线 44 份译文，385 份译文校验和 168 项测试通过，生产与预览分别核验 561、564 页。正式检查覆盖 48 个攻略地址、双向 hreflang、8 个本地 JPEG、12 个语言首页和 560 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/47013663820/job/143937614133) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- Saint-Gaudens National Historical Park、Theodore Roosevelt National Park 的 22 份已准备译文仍在本地交接分支，等待剩余额度和新鲜来源。最后一次全量来源报告 `2026-12-03T01:33:31.052Z` 覆盖 135 项，125 项匹配基线，9 项不可用，1 项证据冲突。

### 2026-12-03 构建触发故障排查

- Cloudflare 公告确认，12 月 2 日北京时间 10:20–10:30 的内部故障阻止了 Pages 和 Workers Builds 的 webhook 触发。Theodore Roosevelt 提交 `e0ab467` 的 Cloudflare 检查套件在 10:19:58 创建，随后无构建记录。这与故障窗口和症状吻合。公告未确认单次投递。 [Cloudflare 事故记录](https://www.cloudflarestatus.com/incidents/8jwcgfoyvpej)
- 12 月 3 日复核时，GitHub CI 已通过，Cloudflare 套件 `126554368918` 仍排队且含零项检查。仪表盘已连接 `jageros/travel` 的 `main`，构建开启，监视路径含 `*`，无部署挂钩。GitHub 仓库没有自管 webhook 可重放。正式站最新仍为 Cape Hatteras，Theodore Roosevelt URL 返回 404，sitemap 有 512 项。 [目标检查](https://github.com/jageros/travel/commit/e0ab46760575eee4315d4789b757e09ea860b70c/checks) · [Sitemap](https://www.cedartrips.com/sitemap.xml)
- 将故障证据与接续记录交付至 `main`，并使用正常的 Git 集成验证下一次构建。编辑、来源、代码、部署配置和账本维持原提交版本。后续发布、补稿和译文等待正式部署及线上验收。

### 2026-12-02 定时任务及部署等待

- Saint-Gaudens（`6ef2ca8`）与 Cape Hatteras（`d4621bb`）完成 GitHub、Cloudflare 和正式站验收。Cape Hatteras 的页面及图片短暂出现 404，使用原地址复测后均恢复。 [Saint-Gaudens](https://www.cedartrips.com/destinations/saint-gaudens-national-historical-park/) · [Cape Hatteras](https://www.cedartrips.com/destinations/cape-hatteras-national-seashore/)
- Theodore Roosevelt（`e0ab467`）使用原 Git 身份通过 GitHub 官方 SSH 443 入口送达 `main`，本地 168 项测试、生产 514 页、预览 517 页及 GitHub CI 通过。账本已计入当日第三个英文名额。 [发布 CI](https://github.com/jageros/travel/actions/runs/46794217076/job/143164149690)
- 北京时间 10:40:44（`2026-12-02T02:40:44.482Z`），GitHub 的 Cloudflare 检查套件 `126554368918` 排队已超过 20 分钟，仍无 Cloudflare check run 或构建 ID。Cloudflare 仪表盘的最新部署仍为 Cape Hatteras，Theodore Roosevelt 正式地址返回 404，sitemap 有 512 个唯一地址。GitHub 页面只提供 GitHub Actions 的重跑，Cloudflare 历史中暂无对应构建可重跑。 [目标检查](https://github.com/jageros/travel/commit/e0ab46760575eee4315d4789b757e09ea860b70c/checks) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 33 份译文、3 篇补稿及 1 篇备用稿已保存在候选目录。隔离副本中 33 份译文和 3 篇补稿通过流水线，168 项测试和生产 547 页、预览 553 页静态检查通过。正式补稿及译文尚待原提交通过部署和正式页验收。
- 本轮全量来源抓取在 `2026-12-02T01:26:11.708Z` 完成。135 项中 119 项匹配基线、15 项不可用，1 项 Brown v. Board 访客页证据冲突。六项新连接失败随后定向复测，均匹配基线。定时任务已加入线上短暂 404 与 Git 连接中断的恢复步骤。
- 11 月 30 日 Gateway Arch 原失败构建的仪表盘日志现已可读。日志结束于初始化成功，未记录克隆、安装、构建或部署步骤，详细故障原因未披露。 [原构建](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/41b700be-d575-4389-877a-99aa04d84294)

经校验的候选文件保存在本地接续分支 `codex/editorial-hold-2026-12-02`（`590a780`）。

### 2026-12-01 部署恢复与定时任务快照

- 11 月 30 日的 Gateway Arch 提交 `116784e` 经 GitHub 对同一提交重跑，Cloudflare 检查通过。正式攻略、两张 JPEG、canonical、英文首页和 476 个 sitemap URL 均已核验，沿用原账本登记。原提交的本地 Cloudflare 构建和 Wrangler 试部署通过，最初失败的具体环节仍需云端构建日志确认。 [重跑记录](https://github.com/jageros/travel/runs/142361791323) · [正式攻略](https://www.cedartrips.com/destinations/gateway-arch-national-park/)
- 按北京时间账本发布 Carlsbad Caverns（`48c42ea`），计入 12 月 1 日一个英文名额。通过对应 CI、Cloudflare、正式攻略、两张 JPEG、canonical、sitemap 和英文首页验收。 [发布 CI](https://github.com/jageros/travel/actions/runs/46565494991/job/142363247168) · [正式攻略](https://www.cedartrips.com/destinations/carlsbad-caverns-national-park/)
- 补稿 `85401e8` 追加 Cuyahoga Valley、Chickasaw 和 Crater Lake，核验九项官方来源和三张 Commons 授权实景图，队列从三篇恢复到六篇。三个待发路径均返回 404，sitemap 排除其各语言地址，发布账本逐项一致。 [补稿 CI](https://github.com/jageros/travel/actions/runs/46566149125/job/142365476599)
- 译文 `b5d521a` 发布 Brices Cross Roads、Gateway Arch 和 Carlsbad Caverns 的 33 份译文。341 份译文校验与 168 项测试通过，生产与预览分别核验 511、517 页。在线检查覆盖 36 个攻略地址、双向 hreflang、6 个本地 JPEG、12 个语言首页及 510 个唯一 sitemap URL。各语言首页首屏指向 Carlsbad Caverns。 [译文 CI](https://github.com/jageros/travel/actions/runs/46566494549/job/142366658788) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 现有定时任务保持北京时间每日 09:15。每轮首先恢复未完成的部署，按目标提交及最新检查记录追踪状态；临时或日志暂不可达的失败按限额重跑，并记录检查点。复现的代码故障按受保护 PR 修复。 [恢复流程](../automation.md#recover-an-interrupted-deployment)
- 最新全量来源报告捕获于 `2026-12-01T03:00:00.950Z`，126 项中 116 项匹配基线，9 项 BART/Clipper 来源返回 403，布朗诉教育委员会国家历史公园的既有证据冲突继续保留。补稿单独核验并登记九项 NPS 来源。

### 2026-11-30 定时任务快照

- Brices Cross Roads National Battlefield Site（`5cdcfac`）上线。对应 GitHub 和 Cloudflare 检查通过，正式攻略、两张 JPEG、canonical、首页及 475 个唯一 sitemap URL 均已核验。 [正式攻略](https://www.cedartrips.com/destinations/brices-cross-roads-national-battlefield-site/)
- Gateway Arch（`116784e4212f2f0424835efa494872eb9140048c`）在 `main` 账本记录发布，计入当天第二个英文名额。本地生产与预览构建和 GitHub `verify` 通过，Cloudflare 构建失败，正式地址返回 404。构建详情访问超时，失败根因待确认。 [失败检查](https://github.com/jageros/travel/runs/141587745672) · [Cloudflare 构建](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/41b700be-d575-4389-877a-99aa04d84294)
- 待发队列有四篇。Carlsbad Caverns 保持 `review`，本轮新增入队和上线译文均为零。Cuyahoga Valley、Chickasaw 和 Crater Lake 的候选资料、证据和照片通过预核验，恢复后按最新队列缺口重新验收入队。
- 最近一次全量来源核验在 `2026-11-30T02:11:29.991Z`，126 项中 116 项匹配基线。9 个 BART/Clipper 来源仍为 403，布朗诉教育委员会国家历史公园的既有证据冲突继续保留。

### 2026-11-29 定时任务快照

- 依次发布冰川国家公园（`d102b0a`）、玛瑙化石床国家纪念地（`1b65d99`）和大盆地国家公园（`2dc1d41`），用完当天三个英文名额。逐篇核对对应提交的 GitHub、Cloudflare 和正式攻略、配图、canonical、sitemap 及英文首页。 [冰川](https://www.cedartrips.com/destinations/glacier-national-park/) · [玛瑙化石床](https://www.cedartrips.com/destinations/agate-fossil-beds-national-monument/) · [大盆地](https://www.cedartrips.com/destinations/great-basin-national-park/)
- `5919306` 补入新罕布什尔州 Saint-Gaudens、北卡罗来纳州 Cape Hatteras 和北达科他州 Theodore Roosevelt。九项 NPS 来源和三张 Commons 实景照片通过核验，队列从三篇恢复到六篇。三个待发地址返回 404，sitemap 未收录。 [补稿 CI](https://github.com/jageros/travel/actions/runs/46211191642/job/141185049148)
- `d06b997` 为当天三篇新增英文稿发布 33 份译文。308 份译文与 168 项测试通过，生产 475 页与预览 481 页完成静态核验。正式站通过 36 个文章地址、双向 hreflang、六个本地 JPEG 和 474 个唯一 sitemap URL 的检查，12 种语言首页均已切换为大盆地国家公园。 [译文 CI](https://github.com/jageros/travel/actions/runs/46211376325/job/141185649376) · [简体中文首页](https://www.cedartrips.com/zh-hans/)
- `2026-11-29T01:22:08.641Z` 的全量报告包含 117 项来源，107 项匹配基线，9 项 BART/Clipper 返回 403。布朗诉教育委员会国家历史公园访客页改写了概况入口的文案，一项已登记证据未找到。保留原基线和待核验记录。 [NPS 访客页](https://www.nps.gov/brvb/planyourvisit/index.htm)

### 2026-11-28 定时任务快照

- 先后发布安提坦国家战场遗址（`16e1032`）、皇家岛国家公园（`90d0032`）和航海家国家公园（`1281298`），用完当天三个英文名额。逐篇核对对应提交的 GitHub、Cloudflare、正式页、配图、canonical、sitemap 和英文首页首屏。 [安提坦](https://www.cedartrips.com/destinations/antietam-national-battlefield/) · [皇家岛](https://www.cedartrips.com/destinations/isle-royale-national-park/) · [航海家](https://www.cedartrips.com/destinations/voyageurs-national-park/)
- `454543b` 补入密西西比州 Brices Cross Roads、密苏里州 Gateway Arch 和新墨西哥州 Carlsbad Caverns，队列从三篇恢复到六篇。七项 NPS 来源和三张 Commons 实景照片通过核验，三个待发页在正式站返回 404，sitemap 无对应条目。 [补稿 CI](https://github.com/jageros/travel/actions/runs/46093762663/job/140820369065)
- `1032bdb` 为当天三篇英文稿发布 33 份译文，现有 275 份译文通过校验。168 项测试通过，生产与预览分别核验 439、445 页。正式站查验 36 个文章 URL、双向 hreflang、六个本地 JPEG 和 438 个唯一 sitemap URL，12 种语言的首页首屏均已切换为航海家国家公园。 [译文 CI](https://github.com/jageros/travel/actions/runs/46094001084/job/140821103850) · [简体中文首页](https://www.cedartrips.com/zh-hans/)
- 最新全量抓取时间为 `2026-11-28T01:29:05.766Z`。110 项来源中 101 项匹配基线，证据冲突为零，六个 BART 和三个 Clipper 来源仍返回 403。后续补稿另行核验并追加七项 NPS 来源。

### 2026-11-27 首页最新景点

- 首页首屏按发布账本时间展示最新已发布且有本地封面的景点，显示标题、简介、配图与攻略入口。下方按同一顺序展示其余最多八篇景点。各语言首页使用已有合格译文的最新景点。
- 本地 168 项测试全部通过。生产 403 页与预览 409 页静态核验通过。浏览器检查了英文桌面与手机首屏，以及阿拉伯语在 393px 下的标题、配图与攻略链接。以当前账本构建时，首屏为亚当斯国家历史公园。

### 2026-11-27 定时任务快照

- 逐篇发布猛犸洞国家公园（`c04ab01`）、Cane River Creole 国家历史公园（`1fcc877`）和亚当斯国家历史公园（`a553806`），用完当天三个英文名额。各提交均通过 GitHub、Cloudflare 以及正式页面、配图、canonical 和 sitemap 核验。 [猛犸洞](https://www.cedartrips.com/destinations/mammoth-cave-national-park/) · [Cane River Creole](https://www.cedartrips.com/destinations/cane-river-creole-national-historical-park/) · [亚当斯](https://www.cedartrips.com/destinations/adams-national-historical-park/)
- `84d7574` 补入蒙大拿州 Glacier、内布拉斯加州 Agate Fossil Beds 和内华达州 Great Basin。已核对每篇的 NPS 证据和 Commons 实景照片，队列从三篇恢复到六篇，三个待发页在正式站返回 404，sitemap 未列入。 [补稿 CI](https://github.com/jageros/travel/actions/runs/45923192299/job/140258463268)
- `407aadb` 为三篇新稿发布 33 份译文。242 份译文校验、168 项测试、生产 403 页和预览 409 页静态核验通过。正式站核验 36 个文章 URL 的标题、语言标记、canonical、双向 hreflang、六个本地 JPEG 和 402 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45923454174/job/140259285026) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 最近一次全量抓取为 `2026-11-27T01:28:05.594Z`。101 项来源中 92 项匹配基线，证据冲突为零。三个 Clipper 来源的抓取再次返回 403，六个 BART 来源也返回 403。补稿另核验并登记九项 NPS 来源。

### 2026-11-26 定时任务快照

- 逐篇发布 Andersonville 国家历史遗址（`b26a22a`）、City of Rocks 国家保护区（`2a34f5c`）和布朗诉教育委员会国家历史公园（`b9f8b18`），用完当天三个英文名额。逐篇核对对应提交的 GitHub、Cloudflare、正式页面、配图、canonical 和 sitemap。 [Andersonville](https://www.cedartrips.com/destinations/andersonville-national-historic-site/) · [City of Rocks](https://www.cedartrips.com/destinations/city-of-rocks-national-reserve/) · [布朗诉教育委员会](https://www.cedartrips.com/destinations/brown-v-board-of-education-national-historical-park/)
- `178f323` 补入马里兰州 Antietam、密歇根州 Isle Royale 和明尼苏达州 Voyageurs 三篇待发稿。逐篇核对 NPS 证据和 Commons 实景照片，待发队列从三篇补到六篇。三个待发路由在线上返回 404，sitemap 未列入。 [补稿 CI](https://github.com/jageros/travel/actions/runs/45736501681/job/139630921273)
- `c85fba0` 为当天三篇原文发布 33 份译文。209 份译文校验、168 项测试和生产 367 页、预览 373 页静态核验通过。正式站核验 36 个文章 URL 的标题、语言标记、canonical、双向 hreflang，以及六个本地 JPEG 和 366 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45737051849/job/139632707073) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 最后一次全量抓取为 `2026-11-26T01:25:47.899Z`。92 项来源中 86 项匹配基线，证据冲突为零。三个此前不可用的 Clipper 来源恢复并匹配基线。六个 BART 来源仍不可用，其中五项返回 403，一项连接抓取失败。补稿另核验并登记九项 NPS 来源。

### 2026-11-25 定时任务快照

- 逐篇发布印第安纳沙丘国家公园（`2233da6`）、林肯故居国家历史遗址（`21a3380`）和 Effigy Mounds 国家纪念地（`9e65caf`），用完当天三个英文名额。逐篇核对对应提交的 GitHub、Cloudflare、正式页面、配图、canonical 和 sitemap。 [印第安纳沙丘](https://www.cedartrips.com/destinations/indiana-dunes-national-park/) · [林肯故居](https://www.cedartrips.com/destinations/lincoln-home-national-historic-site/) · [Effigy Mounds](https://www.cedartrips.com/destinations/effigy-mounds-national-monument/)
- `744f897` 补入肯塔基州 Mammoth Cave、路易斯安那州 Cane River Creole 和马萨诸塞州 Adams 三篇待发稿。队列从三篇恢复到六篇，三个待发路由在线上返回 404，sitemap 未列入。Antietam 入队抓取重试仍失败，采用同轮已核验的 Adams 提案。 [补稿 CI](https://github.com/jageros/travel/actions/runs/45527819922/job/138915421803)
- `8cbc8c4` 为当天三篇原文发布 33 份译文。176 份译文校验、168 项测试和生产 331 页、预览 337 页静态核验通过。线上核验 36 个文章 URL 的标题、语言标记、canonical 和双向 hreflang、六个本地 JPEG 和 330 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45528107207/job/138916374032) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 最后一次全量抓取为 `2026-11-25T01:37:09.458Z`。83 项来源中 74 项匹配基线，9 项 BART/Clipper 仍返回 403，证据冲突为零。补稿另核验并登记九项 NPS 来源。

### 2026-11-24 定时任务快照

- 依次发布温泉国家公园（`ea7af61`）、甘尼森黑峡谷国家公园（`dd3731f`）和哈莱阿卡拉国家公园（`401e33f`），用完当天三个英文名额。逐篇核对了对应提交的 GitHub、Cloudflare、正式 URL、配图、canonical 与 sitemap。 [温泉国家公园](https://www.cedartrips.com/destinations/hot-springs-national-park/) · [甘尼森黑峡谷](https://www.cedartrips.com/destinations/black-canyon-of-the-gunnison-national-park/) · [哈莱阿卡拉](https://www.cedartrips.com/destinations/haleakala-national-park/)
- `dcde7cc` 将佐治亚州 Andersonville、爱达荷州 City of Rocks 和堪萨斯州 Brown v. Board of Education 三篇稿件补入队列，恢复至六篇。逐篇核对了 NPS 来源、证据和 Commons 实景照片的许可。三个待发路由正式站均返回 404，sitemap 未列入。 [补稿 CI](https://github.com/jageros/travel/actions/runs/45305446436/job/138148065908)
- `0a6c861` 为当天新发攻略独立发布 33 份译文，计划中的 Acadia 已有全套译文。143 份译文校验、168 项测试、生产 295 页与预览 301 页静态检查通过。正式站核验了 36 个文章 URL 的标题、语言标记、canonical 和双向 hreflang，并核对六个本地 JPEG 与 294 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45305765865/job/138149107645) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 最后一次全量抓取为 `2026-11-24T01:25:14.220Z`。74 项来源中 65 项匹配基线，9 项 BART/Clipper 仍返回 403，证据冲突为零。补稿另核验并登记九项 NPS 来源。

### 2026-11-23 定时任务快照

- 当天逐篇发布巴尔博亚公园（`31467d6`）、旧金山 F 线海滨无台阶出行指南（`dc82b41`）和阿卡迪亚国家公园（`3ee28dd`），用完三个英文名额。每篇提交均通过 GitHub、Cloudflare 与正式页核验。 [巴尔博亚公园](https://www.cedartrips.com/destinations/balboa-park/) · [F 线指南](https://www.cedartrips.com/guides/sf-waterfront-step-free-transit-planning/) · [阿卡迪亚](https://www.cedartrips.com/destinations/acadia-national-park/)
- `7a4fa08` 补入爱荷华州 Effigy Mounds 和伊利诺伊州 Lincoln Home 两篇待发稿，队列从四篇恢复至六篇。正式站两条待发路由均返回 404，sitemap 无对应条目。City of Rocks 的入队抓取失败，本轮使用已核验的其他候选。 [补稿 CI](https://github.com/jageros/travel/actions/runs/45099111263/job/137445585748)
- `ded7480` 独立发布三篇原文的 33 份译文。110 份译文校验、168 项测试和生产 259 页、预览 265 页静态核验通过。线上核验 36 个文章 URL 的标题、canonical、语言标记及双向 hreflang，并验证五个本地 JPEG 和 258 个唯一 sitemap URL。 [译文 CI](https://github.com/jageros/travel/actions/runs/45099371377/job/137446408917) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 英文发布的来源报告捕获于 `2026-11-23T02:09:42.544Z`。70 项来源有 61 项匹配基线，9 项 BART/Clipper 仍返回 403，零证据冲突。补稿另核验并登记四项 NPS 来源。11 月 22 日中断的巴尔博亚本地改动已留存备查，11 月 23 日在重新核验来源后才首次送达远端。

### 2026-11-21 定时任务快照

- 北京时间当天的三个英文名额已用完。自由女神像（`3286fed`）、国家广场（`1d29cd1`）和肯尼迪航天中心（`4319744`）逐篇发布。三个提交均通过 GitHub 验证、Cloudflare 生产构建和正式页面、配图、canonical、sitemap 检查。
- `48076f6` 补入科罗拉多州甘尼森黑峡谷、夏威夷州哈莱阿卡拉和印第安纳州印第安纳沙丘三篇 `review` 稿件。三张 Commons 实景图均核对了主体、署名、许可与原图哈希。待发队列恢复至六篇，新待发路由在正式站返回 404，sitemap 未列入。
- `46a60d0` 为三篇新英文稿发布 33 份译文。168 项测试、77 份译文校验通过，生产和预览分别核对 223、229 个 HTML 页面。GitHub 与 Cloudflare 同一 SHA 检查通过。正式站逐条核对三篇原文及其 33 份译文的 HTTP 200、canonical、语言标记和双向 hreflang，sitemap 共 222 个唯一 URL。[CI](https://github.com/jageros/travel/actions/runs/44850146138/job/136679311051) · [sitemap](https://www.cedartrips.com/sitemap.xml)
- 最后一次全量抓取报告时间为 `2026-11-21T01:21:12.075Z`。61 条已查来源中，52 条匹配基线、九条 BART/Clipper 来源仍返回 403，零证据冲突。补稿随后追加九条官方来源，已单独抓取核验，下一轮全量检查会重新获取。

### 2026-11-21 语言按钮

- 根据用户反馈，语言切换按钮仅显示当前语言名和下拉箭头，移除了「文」图标及其圆形样式。

### 2026-11-20 定时任务快照

- main 已同步到 `0076aa0`。本轮景点队列仍有 6 篇可用 `review` 稿件，没有新的候选需要补稿。
- 翻译计划选择四篇英文原文，前三篇景点译文保持完整，旧金山 cable car 与 F-line 文章的 11 种语言译文已通过来源报告、sourceDigest、补充指纹和质量门禁并发布。
- 本地验证通过 168 项测试、译文校验 44/44、生产构建 187 页和预览构建 193 页。提交对应的 GitHub verify 和 Cloudflare production build 均成功。
- 正式站西班牙语和阿拉伯语旧金山交通译文返回 200，canonical 和语言标记正确。sitemap 返回 186 个唯一 URL，其中该文章有 12 个语言版本。
- 多语言 UI 修正已合并到 `main` 的 `1fb93c7`。语言切换改为右上角原生下拉菜单，修正了菜单继承主导航样式造成的间距问题，并本地化固定文案、事实复核提示、图片署名、Cookie 控件和未翻译的内部链接。三条正式站抽查页面均只保留当前语言下拉，旧的平铺语言栏已移除。

### 2026-11-19 多语言改造快照

- 首批语言注册表包含英语默认页和西班牙语、法语、德语、巴西葡萄牙语、简体中文、繁体中文、日语、韩语、意大利语、阿拉伯语、印地语。英文 URL 保持不变，其他语言使用 `/{locale}/` 前缀。
- 已加入独立译文集合、原文和补充景点数据指纹、11 种语言的公共静态路由、文章路由、语言切换、`lang`/`dir`、canonical、Open Graph、双向 `hreflang`、`x-default` 和带 XHTML alternates 的 sitemap。缺失或过期译文不生成生产路由。
- 首批三篇景点各有 11 份受控译文，共 33 份。当前本地运行已通过不超过 24 小时的官方来源报告、逐项 unchanged 哈希和事实冲突门禁并提升为 `published`。合并后的 CI、Cloudflare 构建和生产 HTTP 验收仍是正式上线条件。
- `scripts/translation-pipeline.mjs` 每轮最多处理四篇英文原文，保存和发布独立于英文账本与每日一至三篇配额。现有 `cedar-trips` 定时任务已接入补稿后翻译计划、来源门禁、独立构建和竞态检查。
- 本轮验证通过 `npm run check`、168 项测试、译文校验 33/33、生产静态构建 176 页和预览静态构建 182 页。合并提交 `94572b4` 的 GitHub `verify` 与 Cloudflare production build 均成功。正式站的西班牙语 Grand Canyon、阿拉伯语 Yosemite、简体中文 Yellowstone 页面返回 200，语言标记、canonical、hreflang 和本地 JPEG 均已核对；sitemap 返回 175 个唯一 URL，其中 Grand Canyon 有 12 个语言版本。

## 当前代码工作区

- 自动补稿以六篇可用景点待发稿为目标，现有日常任务每次最多补三篇。按 NPS 州索引优先补覆盖较少的州，核验官方资料、逐项证据与真实 Commons 照片，随后单独提交 `review` 稿件和配套登记。补稿、定时任务和正式发布的验收彼此独立。 [运行手册](../automation.md#automatic-destination-queue-refill)
- 11 月 19 日实抓 NPS 与 Commons，通过补稿入口录入缅因州 Acadia 和阿肯色州 Hot Springs，将储备从四篇补到六篇。两篇保持 `review`，发布账本未改。照片及许可分别为 [Z3lvs 的 Acadia 海岸实景](https://commons.wikimedia.org/wiki/File:Granite_sea_cliffs_and_surf_along_Ocean_Path,_Acadia_National_Park,_Maine.jpg)和 [daveynin 的 Fordyce Bathhouse 实景](https://commons.wikimedia.org/wiki/File:Fordyce_Bathhouse_overview_and_Visitor_Center_(26393743389).jpg)。
- 每个北京时间自然日最多发布三篇，定时任务继续在北京时间 09:15 运行，有合格稿件时逐篇推进一至三篇。11 月 19 日过渡当天上限为四篇，额外名额用于当日要求的单篇发布。发布结果以账本、远端提交与生产验收为准。
- 优胜美地使用 11 月 19 日一次性过渡名额，已随 `4085f71` 发布。正式页面、配图与 sitemap 已核对。 [正式页面](https://www.cedartrips.com/destinations/yosemite/)
- 已发布 Grand Canyon（`403ab1c`）与 Yellowstone（`108e8fd`）。黄石单篇自动发布通过四项 NPS 来源检查、GitHub CI 和 Cloudflare 生产构建。线上黄石页、封面、分享图、响应式图、目录与 sitemap 返回 200。黄石在 sitemap 中出现一次，当时其余五篇草稿返回 404。
- 地区和类别筛选采用贴在控件下方的主题菜单。Chrome 复核了 26 个预览页面、320 至 1440px 六种宽度，以及筛选的鼠标、触控、键盘、减弱动态效果和无 JavaScript 状态。全站走查也修正了窄屏搜索溢出、重置焦点、导航点击区域与面包屑换行。
- 本轮景点改版从 `main` 的 `f3f6718` 开始。首次由当前会话自动发布的旧金山文章记录在 `d80a156`，该提交及历史备查证据仍见下文。
- 景点改版将 `/destinations/` 设为首页主入口，增加地区与类别筛选；七篇新景点稿备在内容目录，已有的 Golden Gate Bridge 页面在原路径加入景点亮点。首批名单见 [后续计划](roadmap.md)。
- 首批八个景点都有已核实许可的真实封面，新增七张本地照片来自 Wikimedia Commons 和 Pexels。来源登记新增 27 个官方页面，隔离实测均通过，九个既有 BART/Clipper 403 继续标记为 unavailable。
- 在隔离副本用当前 Search Console JSON 和实时来源运行发布选择，选中 Grand Canyon 并通过限定 slug 的发布门禁，验证账本指纹与实际稿件一致。本条记录是隔离验收；正式发布以 `automation/editorial.json`、远端提交及对应 HTTP 检查为准。
- 本地景点改版验证通过，内容 14 篇，Astro 零诊断，142 项测试，生产输出 19 页、预览输出 26 页。Chrome 核对了桌面与 393px 布局、八张封面裁切和署名，以及地区与类别的组合筛选、空结果与重置。
- 当前 Codex 会话的 `cedar-trips` 定时任务在本地 `main` 上抓取登记的官方来源，按已导入的 Search Console 机会给 `ready` 主题排序，在当日剩余配额内逐篇复用已验证稿件或使用当前会话模型生成 Markdown。通过构建验证后直接提交 `main`。`automation/editorial.json` 已设为 `requiredManualApprovals: 0` 和 `fullyAutomatic: true`。
- changed 来源只有在抓取成功、所有登记 evidence 片段仍存在且来源没有人工事实时自动推进 baseline 和证据日期。缺失 evidence、人工事实、不可用来源、过期事实、重复或质量失败会留在队列中，等待下一次自动运行。
- 首次旧金山自动发布快照，内容校验 7 篇，Astro 60 个文件零诊断，138 项测试，生产构建 18 页。提交 `d80a156` 的 [GitHub 验证](https://github.com/jageros/travel/actions/runs/44446625851)和生产构建成功，首页、sitemap、文章页返回 200，未知路径返回 404。
- 首次旧金山自动发布的来源报告捕获于 `2026-11-19T02:34:04.369Z`。当时 20 个来源基线匹配，9 个 BART/Clipper 来源返回 403，证据冲突为零。搜索数据仍是历史导入。

接续时先核对当前远端 SHA、账本与实际部署。部署与内容提交分别验收。

## 历史快照：2026-11-05

| 项目 | 已核对事实与时间 |
| --- | --- |
| 远端 main | 11 月 5 日通过 GitHub 连接器读取为 `7db90ca2d220a3497dac0d966e29c4bce528ac10`，即 11 月 4 日合并的来源状态 PR [#37](https://github.com/jageros/travel/pull/37) |
| 本地起点 | 整理前当前 worktree 为 detached `2b5cec0`。远端比它多 7 个来源监测提交，只改 `sources.json`、`source-health.json`、`review-queue.json`；不能用这个本地起点判断最新健康状态 |
| 本地分支整理 | 同日按用户要求审计 20 个本地分支：18 个非 main 分支已是 main 的祖先，唯一未合入的交接提交 `e5ee3a4` 已快进并入本地 main；随后用 `git branch -d` 删除全部 19 个已合并本地分支，只保留 main。未同步或删除远端分支，未触发部署；本地最新 SHA 以 `git log -1` 为准 |
| 正式内容 | 最新远端账本仍有 **6 篇发布记录、5 次人工批准**；正文和原批准未在上述 7 个提交中变化 |
| 来源 | 最新报告捕获于 `2026-11-04T07:28:34.307Z`（北京时间 15:28:34）：29 来源，19 unchanged、10 changed、0 conflict；登记 35 条事实 |
| 工作流 | 11 月 4 日 [来源监测 run 41792468825](https://github.com/jageros/travel/actions/runs/41792468825) success；PR #37 head `e791ea5` 的三个检查运行均 success |
| Cloudflare | `7db90ca` 的 `Workers Builds: cedar-trips` check success，指向 [build 3103a2e7](https://dash.cloudflare.com/34d77ab5bdb83622d58fe9ff1ac1b695/workers/services/view/cedar-trips/production/builds/3103a2e7-7281-4278-be5c-b363d735e201)。本次未进仪表盘复核活动版本/100% 分流，也未重做生产 HTTP 验收 |
| PR | 本次读取 open PR 列表为空；下面的候选稿尚无远端 PR |
| 广告/扩稿 | 广告关闭；无付费模型调用或付费扩稿配置；本次只整理文档和交接材料 |

来源报告满 24 小时的时间为 **11 月 5 日 15:28:34 北京时间**；超过后不能继续沿用其新鲜度。即使尚在 24 小时内，changed 来源也不能发布。事实的 `expiresAt` 与抓取新鲜度是两个独立条件。

当前 10 个 changed ID：`bart-sfo`、`sfmta-fares`、`sfmta-f-line`、`sfmta-travel-updates`、`sfmta-trip-planner`、`bart-advisories`、`bart-paying-fare`、`bart-tap-and-ride`、`bart-schedules`、`bart-official-app`。这是观测变化，不是已经确认票价或服务发生变化；本次没有接受任何新基线。

两条 Sausalito 人工事实 `sausalito-bus-return-manual`、`sausalito-ferry-daytype-manual` 仍于 **10 月 24 日**到期，不能用稳定的静态页面 shell 自动续期。`review-queue.json` 中 10 月 28 日 06:50Z 的 waterfront 人工审批错误是实际发布前的历史项，不代表后来自动发布失败，也不能补造审核人。

### 已发布页面

| 路径 | 实际发布时间（北京时间） | 批准方式 |
| --- | --- | --- |
| `/guides/san-francisco-without-a-car/` | 10 月 20 日 20:18:20.750 | jageros 精确版本 |
| `/guides/bart-vs-muni-clipper/` | 同上 | jageros 精确版本 |
| `/guides/sfo-to-fishermans-wharf-with-luggage/` | 同上 | jageros 精确版本 |
| `/guides/is-muni-pass-worth-it/` | 10 月 28 日 16:54:28.653 | jageros 精确版本 |
| `/destinations/golden-gate-bridge-without-a-car/` | 同上 | jageros 精确版本 |
| `/guides/sf-waterfront-transit-itinerary/` | 同上 | 首五篇实际发布后依规则自动发布；`manualApproval=false` |

按本次读取的账本，最近三篇的七天窗口已于 **11 月 4 日 16:54:28.653**结束；若之后没有新发布，可用额度为三篇。执行时必须重新读取账本和当前时间，不能据本表直接发布。

## 可接续的实际成果

### 未进入生产内容的候选稿

[pending/](pending/README.md) 保存了 11 月 2 日完成、原先只在 ignored ZIP 中的两项完整文本，换电脑 clone 后仍可取得：

1. `sf-cable-car-vs-historic-streetcar` review 稿：区分 cable car 与 F-line historic streetcar，提供选车和核对上车点的方法。复用已登记 `muni-streetcar` 真实照片；不是新一篇通票算价文章。
2. 真实 Search Console 导出的 10 条查询词候选 JSON。保留原观测日期，不重建原始 CSV，不自动产生文章。

原稿 `articleDigest` 为 `98e258c6b66870fc3c09d657a7076d4162975cb4c32fa830436d44268410c72d`。**这些文件在 docs 下只是交接文本，不是已批准或已发布文章，不参加本站路由、sitemap 或自动发布。**

11 月 2 日曾在 `61f196f` 内容基线上完成本地内容检查（7 篇）、Astro 检查（61 文件，零诊断）、135/135 测试、生产/预览构建及静态验证。生产排除候选稿，预览包含它并强制 noindex、无 GA/广告、空 sitemap。**这不等于当前 main、远程 CI 或真实 Cloudflare 候选预览已通过。** 特别是 11 月 4 日 `sfmta-f-line` 新变为 changed，该稿再次提交前必须处理其来源变化；不得沿用 11 月 2 日的核验结论发布。

### 搜索和阅读数据：最新已实际读取的窗口

以下均来自 **11 月 2 日的真实后台/下载导出**，本次未刷新；不能标成 11 月 5 日的数据。

| 来源/实际数据窗口 | 观测 | 解释限制 |
| --- | --- | --- |
| Search Console，10 月 19–30 日可用日行 | 属性 151 展示、0 点击、CTR 0%、平均排名 17.9 | UI 选择过去三个月，末尾未可用日期不能记零；不是稳定排名或流量增长结论 |
| 同报表，10 月 24–30 日 | 111 展示、0 点击 | 与其他窗口比较必须对齐日期和口径 |
| 页面表，SFO/行李攻略 | 124 展示、0 点击、平均排名 15.75 | 页面聚合与属性聚合不同，不能强行加总对齐 |
| 公开披露的查询词行 | 10 行，共 16 展示、0 点击 | 隐私过滤后并非全部搜索；完整候选值见 pending JSON |
| GA4，10 月 26 日–11 月 1 日 | 1 session、1 active user，全部 Direct；3 page_view、20 events，其中 12 reading_depth；internal_navigation、view_search_results 均为 0 | 无 Organic Search 行可分析自然搜索落地/继续阅读；可能包含站主/验收访问，12 个事件不等于 12 位读者 |

11 月 2 日个别 URL 检查显示 Muni 比较与 Golden Gate 指南已收录；当时汇总索引报告只更新至 10 月 23 日，不能当成当日全站收录数。10 月 26 日导出截止 10 月 23 日为 40 展示，与后来的 151 展示是长度不同的累计窗口，不能称为周增长率。

原始导出、运行日志与截图继续留在 ignored `artifacts/`，不保证换电脑存在。没有实际账单或广告平台收入文件；不把 GA4 的 $0 字段当成 AdSense 收入，也不计算 RPM、净收益或“总成本为零”。

## 新电脑的接续顺序

1. 从 `jageros/travel` 获取包含这组交接文件的分支/提交；**仅保存到原机但尚未推送的提交，不会随另一台电脑 clone 出现**。不要依赖原机工作区绝对路径。
2. 读 `AGENTS.md`、本页、history、roadmap。查看 `git status --short --branch` 和 `git log -5 --oneline`；有本地改动先保留。在已获准的 Git 访问条件下 fetch，检查最新 `origin/main`，不覆盖用户改动、不强推 main。
3. 使用 Node 24（`.nvmrc`），运行 `npm ci`。本地 `.env` 可从 `.env.example` 建立；不要从原聊天复制密钥。
4. 重新连接所需工具/后台。已有标识：Search Console Domain property **cedartrips.com**；GA4 property **559805493**、measurement ID **G-QDDLYW7WRF**；Cloudflare Worker **cedar-trips**。登录和权限不会随 Git 转移。
5. 读取本次 main 的账本、sources、health、queue、文章、照片登记与 scheduled task 状态，重算当日配额和待发队列。发布使用登记的官方来源和已导入的真实 Search Console 数据。补稿按已允许的 NPS 主机与 Commons 照片核验流程追加资料。docs 下的历史候选稿仍仅供接续参考。
6. 代码和 workflow 变更走普通受保护 PR。内容和来源状态由 Codex scheduled task 在生产验证和 main 竞态检查通过后直接提交 `main`。提交成功仍需单独核对 Cloudflare 部署、生产 SHA、HTTP 和 sitemap。

本地只读查看待审稿指纹：

```sh
node scripts/content-pipeline.mjs --list-review
```

与当前 CI 一致的代码/内容验证：

```sh
DEPLOYMENT_ENV=production SITE_INDEXING_ENABLED=true npm run verify
DEPLOYMENT_ENV=preview CONTENT_REVIEW_PREVIEW=true SITE_INDEXING_ENABLED=true npm run build
DEPLOYMENT_ENV=preview CONTENT_REVIEW_PREVIEW=true SITE_INDEXING_ENABLED=true npm run verify:build
CONTENT_REVIEW_PREVIEW=true npm run dev
```

预览默认 `127.0.0.1:4321`，端口占用时以命令输出为准。刻意给预览传 `SITE_INDEXING_ENABLED=true` 仍必须保持 noindex、无 GA/广告。纯交接文档变更不需要伪造或重跑整套文章验证；应检查链接和 payload 完整性。

**有副作用的命令**包括 `npm run sources:check`、无参数 `node scripts/content-pipeline.mjs` 和 `node scripts/destination-intake.mjs --enqueue`。前两条会联网更新来源、健康、队列或报告。入队命令会追加通过核验的来源、照片、选题和待发稿。照片预览只写入 ignored 报告。运行定时任务前必须确认当前工作区和账本状态。

每日北京时间 09:15 的 Codex scheduled task 会执行完整自动流程。保持电脑和 Codex 桌面应用运行，避免与其他任务重复。自动化细节见 [automation.md](../automation.md)。

导入新的实际查询词可用 `node scripts/import-gsc.mjs path/to/Queries.csv`，它会改写 `automation/gsc-opportunities.json`。保留真实日期与来源，不为缺失数据造 CSV。

## 访问与部署接续

- 11 月 5 日本次正常尝试：GitHub 连接器读取成功，为此交接创建 `codex/project-handoff-2026-11-05` 分支仍返回 `403 Resource not accessible by integration`，未创建远端分支/PR。11 月 3 日最后一次浏览器尝试在访问 github.com 前被 origin gate 拒绝，本次没有再次尝试。用户截图已显示 Browse/Download 始终允许，不能断言用户未授权。新电脑访问是否恢复必须重新验证；当前本地保存不等于已同步 GitHub。
- 不把 public/private、个人浏览器已登录、连接器写权限混为一谈。明确拒绝后不以 SSH 凭证、raw CDP、其他浏览器或新 token 绕过。不扩大权限，保留普通 PR 交付。
- 既有专用 Editorial GitHub App 仅装到此仓库；`EDITORIAL_APP_PRIVATE_KEY` 只在 Actions Secret。新电脑无需取出私钥。Cloudflare 构建凭证也不导出、不写入交接。
- Cloudflare Build：`npm ci && npm run build:cloudflare`；生产命令 `npx wrangler deploy`；预览命令 `npx wrangler preview`；Node 24，Wrangler 由锁文件固定。build wrapper 根据 `WORKERS_CI_BRANCH` 隔离生产/预览。
- 正式 www，裸域 308 同路径/参数；DNS 保留 Google TXT 与无关记录。`workers.dev`/Version URLs 关闭，分支预览用 `previews.cedartrips.com`。Vercel 已删除，不再建立 Vercel 项目或恢复旧域名旅游站。
- 生产验收：已发布页 200/静态正文/内链/真实照片许可，未发布和未知路径 404，sitemap 只正式页面，canonical/OG/JSON-LD 指向 www；预览 noindex、无 GA/广告、空 sitemap。GA 同意后的验收事件与真实增长分开。
- 回退保留最新来源、批准和发布状态；若旧静态版本含过期事实，使用目标代码和最新状态重新构建，不能直接恢复旧账本。

聊天中已有每周一 **10:30 Asia/Shanghai** 的 `cedar-trips` 复盘；首五篇一次性验收 `cedar-trips-2` 于 10 月 28 日完成后删除。它们属于 Codex 账号/应用，**不是 GitHub workflow，也不随 clone 自动创建**。新机器先查现有自动化，避免重复。复盘无新可行动信号时安静，完成改进、失败/风险、明确搜索信号或需用户决定时才通知。

## 如何更新交接

完成实质变更后更新本页的核验日期与范围，向 history 追加真实结果，调整 roadmap 的下一步；给出 PR/head、检查、部署和数据日期。失败保留失败，外部等待保留等待。`docs/*-2026-*.md` 是历史快照，后来的事实写入新记录，不篡改旧验收。新的接续会话不能从计划推断工作已经发生。
