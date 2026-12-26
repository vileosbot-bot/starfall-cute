# 星陨萌宠版 · 视觉三审与全链路萌化设计终版（VISUAL-REVIEW）

> **审阅角色**：反重力视觉三审工人（分支 `cute-J` · 五轮全链路零泄漏收口终版）
> **审阅对象**：`dist/portraits.js`、`dist/style.css`、`dist/hud.css`、`dist/index.html`、`dist/coop-game.html`、`dist/app.js`、`dist/render.js`、`dist/render3d.js`、`dist/models3d.js`、`dist/vfx.js`（基于当前基线）
> **主题目标**：**星陨萌宠版** —— 5 位英雄替换为 **大耳狗 / 小元宝 / 美乐蒂 / 小黄鸭 / 库洛米**
> **约束红线**：不改动任何游戏数值、不改动布局尺寸与触控热区（`>=44px`）、不破坏现有样式与布局自动化测试契约。

---

## 一、基线文件萌化诊断

通读四份基线文件后，当前视觉语言整体属于**“史诗冷夜星陨 · 古风重甲 MOBA”**，与“星陨萌宠版”的软萌奇幻调性存在 5 类核心冲突：

| 文件 | 现状问题（冷硬史诗基线） | 萌化方向（星陨萌宠版） |
| --- | --- | --- |
| `dist/style.css` | 底色为冷黑海军蓝 `#060a16` / `#0c1630`；边框与主按钮偏古铜黄 `#ecd18d` / `#bf8636`；卡片与弹窗圆角偏硬（`4px`–`10px`），阴影为纯黑 `#0005` / `#000b`。 | **本次已直接落地**：底色与毛玻璃转为**星夜薰衣草莓紫**（`#14102a` → `#2a1f4e`），边框与高光转为**草莓糖霜粉 + 奶油布丁金**（`#ffb8d9` / `#ffe09e`），圆角柔化至 `12px`–`20px`，阴影统一为柔光莓紫调。 |
| `dist/hud.css` | 标题 `.game-title`、选人舞台 `.stage-plate h3`、加载页 `#match-loading h2` 强行指定衬线宋体（`Songti SC / SimSun`）；战斗 HUD 技能按钮与比分牌仍以深青黑底 + 古铜金边为主；标题页背景为尖锐黑色山峰 + 尖顶方尖碑 `.obelisk`。 | 替换为圆润无衬线/圆体字栈；保留高透清晰度（不遮挡 3D 战场）的前提下，将冷青黑半透明底微调为暖靛紫半透明底 + 奶金/糖粉描边；标题页装饰改为圆润云朵山丘 + 糖果星芒。 |
| `dist/portraits.js` | `PORTRAIT_CAST` 与 `bodyTank`–`bodyAssassin` 均为写实古风兵甲（樊哙怒发大盾、程咬金玄铁斧、王昭君出塞琵琶、李广鹖尾角弓、荆轲漆管匕首）；头像外框偏锋利矩形；五维雷达图与战绩 MVP 徽章为冷钢蓝 + 暗金。 | 全面切换为 5 位萌宠大头 Q 版矢量立绘，严格遵守 **320×420 裁切安全区**（确保长耳/帽尖/呆毛在各处头像框内完整露出）；相框与背景粒子改为星星、泡泡、爱心与奶油蕾丝双线框。 |
| `dist/index.html` | 标题/副标题文案（“星陨战纪”“坠星召来历代英杰”）、Favicon 尖锐四角星、商店钱袋图标“金”字、普攻剑图标偏写实冷兵器。 | 副标题与加载文案萌化（如“坠星召来萌宠伙伴 · 5v5 软萌对决”）；Favicon 改为圆角星夜底 + 胖嘟嘟圆角四角星；商店袋与普攻图标圆润化（毛绒星杖/肉垫拍拍）。 |

---

## 二、全局萌系配色体系（星陨糖霜夜空 · Pastel Starlight）

为了与 `#stars` 星空画布、`hud.css` 的浅色文字层级以及 3D 战场明度保持高对比（WCAG AA `>=4.5:1`），萌化不采用刺眼纯白背景，而是采用 **“梦幻薰衣草莓紫星夜 + 草莓奶油糖霜 + 云朵天空蓝”** 的暗夜粉彩体系：

### 2.1 全局 UI 色板（Tokens）

| 语义角色 | CSS 变量 / 用途 | 推荐色值（Hex / RGBA） | 对比与用途说明 |
| --- | --- | --- | --- |
| 星夜底色 | `--void` | `#14102a` | 柔和深薰衣草夜空，替代冷黑 `#060a16` |
| 主面板底 | `--panel` | `#21193d` | 暖紫靛基底，衬托 5 只高明度萌宠剪影 |
| 奶油毛玻璃 | `--r117-glass` | `linear-gradient(155deg, rgba(38,27,72,.82), rgba(20,14,42,.88))` | 选人详情、设置、结算主容器 |
| 轻盈毛玻璃 | `--r117-glass-soft` | `linear-gradient(150deg, rgba(45,32,82,.72), rgba(23,16,46,.80))` | 英雄卡片、难度条、切换箭头 |
| 奶霜主文字 | `--text` | `#fff7fc` | 略带草莓奶霜暖意的白，对比度 `>14:1` |
| 薰衣草辅字 | `--muted` | `#b8aed6` | 说明文案与副标题，对比度 `>=6.8:1` |
| 奶油布丁金 | `--gold` | `#ffe09e` | 标题、MVP、金币、星级强调 |
| 草莓蜜桃粉 | `--gold2` / `--pink` / `--line` | `#f09bb8` / `#ffb8d9` / `#ffb8d966` | 面板描边、次级高光、选中呼吸光晕 |
| 蜜桃 / 香芋 / 抹茶辅色 | `--peach` / `--lavender` / `--mint` | `#ffd2a6` / `#c7b2f5` / `#9ef2c8` | 技能标签、被动球体、已装备徽章等粉彩点缀 |
| 云朵天空蓝 | `--cyan` | `#9ee8ff` | 焦距外框 `:focus-visible`、技能冷却/消耗元信息、雷达对比我方色 |
| 主按钮渐变 | `.primary` | `linear-gradient(#fff3c9 0%, #ffc794 46%, #ff8fb8 100%)`；字色 `#472133` | 蜜桃奶油渐变，深梅紫文字保证按钮强可读性 |
| 次按钮渐变 | `.secondary` | `linear-gradient(165deg, #3e2f6b, #1f173d 72%)`；边 `#f7b7d2aa`；字 `#ffe8f3` | 轻奢软萌甜点紫 |
| 柔光阴影 | `--r117-shadow` | `0 16px 42px rgba(18, 8, 38, .52)` | 禁用死黑 `#000`，用深莓紫阴影保持通透感 |
| 萌系圆体字栈 | `--cute-round-font` | `"PingFang SC","Hiragino Maru Gothic ProN","Yuanti SC","STYuanti","YouYuan","Microsoft YaHei UI","Noto Sans CJK SC",system-ui,sans-serif` | 统一驱动选人名牌、加载页标题、实时战况与结算横幅（保留标题页 `.game-title` 衬线护栏） |

### 2.2 对局阵营与功能语义色（`hud.css` / `portraits.js` 协同）

| 语义 | 基线色值 | 萌化建议色值 | 说明 |
| --- | --- | --- | --- |
| 蓝方（我方） | `#6db7ff` / `#74c4ff` | `#89d4ff`（边框 `#79cfff`，底晕 `rgba(116,196,255,.14)`） | 大耳狗云朵汽水蓝，战场分辨度不降 |
| 红方（敌方） | `#ff7a70` / `#ff8f8f` | `#ffa2b4`（强警示 `#ff7b96`，底晕 `rgba(255,142,172,.14)`） | 草莓珊瑚粉红，兼具敌我高区分度与萌感 |
| 玩家本人高亮 | `#b7f36b` | `#b9f68a`（边框 `#ffe39b`） | 抹茶糖果绿 + 奶油金 |
| 技能 1 / 2 / 大招 / 被动 | `#93efff` / `#a4ffce` / `#ffe39a` / `#e1c3ff` | `#9eeeff`（薄荷汽水）/ `#a8ffd4`（青提冻）/ `#ffe09e`（布丁金）/ `#e8c6ff`（香芋奶） | 延续四色区分，仅提高明度与粉彩柔和度 |
| 血条（满/中/残） | 绿 / 黄 / 红 | `#8cf29a→#46c468` / `#ffe07d→#f5a84b` / `#ff9cb2→#e84d6b` | 保持 MOBA 瞬时可读性 |

---

## 三、字体与排版萌化规范（Typography）

纯浏览器离线运行不应依赖外部 CDN 字体，应通过**跨平台系统圆体优先级栈 + 轻量柔和描边**实现零加载延迟的萌系排版：

1. **主标题 / 角色大名 / 胜负横幅（替换 `hud.css` 中的 `Songti SC / SimSun` 衬线体）**：
   ```css
   font-family: "PingFang SC", "Hiragino Maru Gothic ProN", "Yuanti SC", "STYuanti", "YouYuan", "Microsoft YaHei UI", "Noto Sans CJK SC", system-ui, sans-serif;
   ```
   - 标题 `.game-title` 与 `.stage-plate h3`：使用 `font-weight: 900`，`letter-spacing` 保持 `0.075em`–`0.14em`；文字描边采用柔和草莓奶霜 `-webkit-text-stroke: 1px #ffd6ea99`，多层圆润立体投影 `drop-shadow(0 3px #b85e88) drop-shadow(0 7px #4d2248)`，去掉生硬古风黑硬阴影。
2. **正文 / 技能说明 / 按钮标签**：
   ```css
   font-family: "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, sans-serif;
   ```
   - 行高保持 `1.55`–`1.65`，正文主色 `#e2d8f4`～`#fff7fc`，避免低对比灰字。
3. **数字与倒计时（KDA / 补刀 / 经济 / 冷却 / 雷达分值）**：
   - 必须保留 `font-variant-numeric: tabular-nums;`，防止冷却与对局计时跳动；冷却数字描边用深莓紫 `rgba(26, 12, 48, .92)` 替代纯黑，清晰且不脏。

---

## 四、选人界面（`#selection`）完整萌系视觉方案（二轮深化）

> 遵循现有三栏网格（`roster | stage / go | detail`）与竖屏四段流布局，**所有交互控件严格保持 `>=44×44px` 触控热区**（符合 `tests/select-result-settings-style.test.mjs`、`tests/r302-gaps.test.mjs` 与 `tests/visual.test.mjs` 契约）。

### 4.1 样式层叠架构与零冲突覆盖策略

选人界面实际由三层样式共同作用（按加载/注入顺序）：
1. **`dist/style.css`**：基础布局、全域 Token 与 `r117` ID 作用域毛玻璃规则（`#selection ...`，权重 `1,x,x`）；
2. **`dist/hud.css`**（在 `index.html` 中位于 `style.css` 之后）：以类选择器（权重 `0,1,0`–`0,3,0`）定义了古风冷硬默认样式，包含**暗血红技能球**（`.detail-skills .detail-skill`：`#8a2a22 → #3a1210`）、**棕褐悬停箭头**（`.stage-arrow:hover`：`#352c16dd`）、**宋体金铜名牌**（`.stage-plate h3`）、**直角定位标签**（`.stage-role` `4px` / `.card-role` `3px`）；
3. **`dist/portraits.js` 运行时注入 `<style>`**（配合 `dist/render.js` 的 `observeHeroRadar`）：接管五维雷达图动画（`[data-radar-enter]`）与敌我对比面板（`#hero-detail .radar-compare`，权重 `1,1,0`）。

**二轮架构落地策略**：在 `dist/style.css` 的 `r117` 区块中，统一采用 `#selection ...`（权重 `1,2,0`+）与 `#selection #hero-detail ...`（权重 `2,1,0`+）选择器精准压过 `hud.css` 与雷达对比的冷硬色值——**无需修改 `hud.css` / `portraits.js` 即可让选人界面全链路呈现统一萌系糖霜视觉**，避免并行分支合并冲突。

### 4.2 5 位萌宠动态主题色联动矩阵（`--hero` 驱动全域氛围）

`dist/app.js:452` 在切换英雄时动态写入 `#selection` 的 `--hero` 与 `--hero-ink`（经 `contrastInk(h.color)` 按感知亮度 `>140` 判定自动切换深色字 `#0b1224` 或浅色字 `#f8f4e8`）。选人界面 5 处元素全部与 `--hero` 联动，形成“一宠一氛围”的沉浸换装体验：

| 槽位 | 萌宠角色 | `--hero` 主色 | `contrastInk` 亮度 / `.stage-role` 字色 | 背景星云光斑 / 舞台底晕 | 选中卡条 & 马卡龙技能球基调 |
| --- | --- | --- | --- | --- | --- |
| `tank` | **大耳狗** | `#9ee4ff` | `215 > 140` → 深墨 `#0b1224`（强对比） | 天蓝云朵汽水光雾 | 云朵天蓝糖边 + 晴空蓝紫球体 |
| `fighter` | **小元宝** | `#ffd46b` | `213 > 140` → 深墨 `#0b1224`（强对比） | 暖金招财奶油星雾 | 奶油布丁金糖边 + 蜜金莓紫球体 |
| `mage` | **美乐蒂** | `#ff9ec7` | `191 > 140` → 深墨 `#0b1224`（强对比） | 草莓奶昔樱粉星雾 | 草莓糖霜粉糖边 + 樱粉莓紫球体 |
| `marksman` | **小黄鸭** | `#ffe156` | `217 > 140` → 深墨 `#0b1224`（强对比） | 柠檬鹅黄泡泡暖雾 | 鹅黄奶糖色边 + 柠黄薰衣草球体 |
| `assassin` | **库洛米** | `#b98cff` | `168 > 140` → 深墨 `#0b1224`（强对比） | 香芋恶魔紫粉星雾 | 香芋紫糖边 + 浆果深紫高光球体 |

> **联动规范**：5 个高明度马卡龙主色亮度均落在 `168–217` 区间，全部稳定触发深色反差字，确保 `.stage-role` 徽章在任意角色下对比度均 `>= 8.5:1`；背景星云使用 `color-mix(in srgb, var(--hero) 18%, rgba(116,74,168,.42))` 将高明度主色柔和压入星夜紫基底，防止喧宾夺主。

### 4.3 四大功能区视觉与交互细则

#### (1) 顶栏（`.selection-header`）与背景氛围（`#selection.selection`）
- **背景星云（4 层径向叠光）**：中央舞台背后随 `--hero` 变色的星云主光斑 + 左上草莓粉雾 `rgba(255,158,199,.18)` + 右上天蓝星雾 `rgba(158,232,255,.12)` + 底部深薰衣草星夜基底（`rgba(36,24,68,.84) → rgba(18,12,38,.92)`），与底层的 `#stars` 动态星空画布柔和融合。
- **标题与导航按钮**：`h2` 用奶油布丁金 `#ffe4a6` 配柔粉光晕 `0 2px 12px rgba(255,158,199,.38)`；返回与设置 `.icon-button` 保持 `44×44px`、`border-radius: 14px`，hover 时亮起草莓奶霜边框 `#ffd4e8`。
- **联机房间徽章（`#coop-room-badge`）与快捷键提示（`.keyboard-hint`）**：胶囊圆角 `999px`、轻透毛玻璃底 + 奶金字 `#ffe0a3`；`kbd` 采用 `6px` 圆角莓紫键帽。

#### (2) 左侧萌宠花名册（`#roster`）四态定义
| 交互态 | 边框与背景 | 光影与标记 |
| --- | --- | --- |
| **常态** | `1px solid rgba(255,198,226,.34)` + `--r117-glass-soft` 轻透薰衣草毛玻璃，`border-radius: 16px`（竖屏 `12px`） | `0 5px 16px rgba(18,8,38,.34)` + 顶部奶霜内高光 |
| **Hover 悬停** | 边框升亮至 `rgba(255,208,232,.66)`，背景混入 `14%` 该角色 `--hero` 主题色 | 柔和角色色外发光 `color-mix(..., 22%, transparent)`，取消生硬全局 `brightness` 过曝 |
| **Selected 选中** | 边框 `color-mix(in srgb, var(--hero) 74%, #fff0f7)`，背景混入 `28%` `--hero` | 左侧 `inset 4px 0 var(--hero)` 糖果色指示条 + `0 0 0 1px rgba(255,212,234,.90)` 双层柔光 |
| **联机锁定 `:disabled`** | 未选中卡保持半透降饱和（`opacity: .5; grayscale(.65)`）；**已选中卡**强制 `opacity: 1; filter: none` 保持清晰确认感 | 与 `app.js:398` `setCoopHeroLock` 行为一致 |

- **头像窗（`.card-portrait`）**：`border-radius: 12px`，`box-shadow: 0 0 0 1.5px #ffd0e555`，底部渐变柔光遮罩 `rgba(20, 10, 42, .52)`，确保大耳狗、美乐蒂等浅色萌宠不发黑发灰。
- **行内定位贴纸（`.card-role`）**：`border-radius: 999px`、底色混入 `16%` `--hero` 与深莓紫玻璃，**不修改 padding 与字号**，保证 `960×540` 单行不折行、竖屏与矮横屏自动隐藏（遵守 `visual.test.mjs:276` 契约）。

#### (3) 中央展示舞台（`.hero-stage`）与 3D 底座萌化蓝图
- **舞台光效（`.hero-stage:before`）**：双层柔光 —— 底座脚环光斑 `color-mix(in srgb, var(--hero) 34%, transparent)` + 角色中段柔和粉彩光晕 `color-mix(in srgb, var(--hero) 14%, rgba(255,184,217,.10))`，同时兼容 WebGL2 透明画布 `#hero-stage-canvas` 与 2D 降级立绘 `#hero-art`。
- **顶部糖霜名牌（`.stage-plate`）**：
  - 角色名 `#stage-name`（`h3`）：二轮已在 `style.css` 通过 `#selection .stage-plate h3` 直接落地**圆润无衬线/圆体字栈** + 奶油布丁到草莓粉三段渐变 `linear-gradient(#fffdf5, #ffe3a8 56%, #ffadd2)` + 莓紫柔影 `drop-shadow(0 2px 6px rgba(48,18,64,.55))`；
  - 定位胶囊 `#stage-role`（`.stage-role`）：胶囊圆角 `999px` + 顶部冰糖高光 `inset 0 1px rgba(255,255,255,.45)` + 角色色柔晕；
  - 称号副标 `#stage-title`（`small`）：淡薰衣草白 `#dfd2f5`，单行省略防溢出。
- **左右切换箭头（`.stage-arrow`）**：保持 `44×56px`、`border-radius: 14px`，常规态奶金文字 `#ffe3ab` + 轻透毛玻璃；**二轮修复 `hud.css` 遗留的棕褐 hover**，升级为莓紫渐变 `rgba(78,52,126,.88) → rgba(34,22,66,.92)` + `#ffd4e8` 糖霜边框 + 草莓粉光圈 `0 0 18px rgba(255,184,217,.52)`。
- **3D 选人展台底座（`dist/render3d.js` · `HeroStage` 协同改造蓝图）**：
  > 供 3D 渲染分支合入时参考，**仅替换底座材质色值，不改圆柱/星形半径与 `computeStageCamera` 相机框选参数**：
  - 外底盘圆柱与外环（原深海蓝 `#1b2442` / `#28355e`）→ **星夜薰衣草紫 `#281d4d` / `#3a2a6b`**；
  - 镶边环与 12 颗环周光点（原古铜金 `#d9ae54`）→ **奶油布丁金 `#ffe09e`** 与 **糖霜粉 `#ffb8d9`** 交替点缀；
  - 中心双层五角星（原 `#d9ae54` / `#fff0b8`）→ 外星草莓奶金 `#ffd4b8` + 内星奶霜白 `#fff8e6`；
  - `this.innerRing` 继续由 `this.accent`（对应 5 只萌宠的 `HERO_COLOR[id]`）动态驱动，与底座 CSS 脚环光斑无缝融合；
  - 脚下柔和椭圆影 `this.footShadow` 的 `dark` 建议由纯黑 `[0,0,0,.45]` 调整为深莓紫 `[0.12, 0.05, 0.24, 0.36]`，让白色系萌宠（大耳狗/美乐蒂）脚底更干净通透。

#### (4) 右侧萌宠详情面板（`#hero-detail`）
- **结构顺序**（受 `r302-gaps.test.mjs:60` 严格校验，不可调换 DOM 顺序）：
  `detail-eyebrow` → `hero-description` → `selection-role-brief` → `detail-h(技能)` → `detail-skills` → `skill-description` → `selection-hero-tip` → `detail-h(能力)` → `ability(radar + stat-grid)` → `selection-note`。
- **眉标与分组标题**：`.detail-eyebrow b` 奶白金 `#fff2d6`；`.role-tag` 胶囊 `999px`；`.detail-stars` 布丁金 `#ffe09e`；`.detail-h` 奶金字 `#ffe3a8` 配左侧 `3px` **草莓粉竖条 `#ff9ec7`**（替代 `hud.css` 暗铜黄）。
- **马卡龙技能球组（`.detail-skills`）**：
  - **主动技能 Q / E / R**（`44×44px` 圆形）：二轮彻底替换 `hud.css` 的暗血红 `#8a2a22 → #3a1210`，改为**随当前萌宠 `--hero` 调色的马卡龙渐变球**（`radial-gradient(circle at 36% 28%, color-mix(in srgb, var(--hero) 34%, #49327a), #1f1540 76%)`），边框随 `--hero` 与草莓粉混合；选中态呈现双层奶白金 + 草莓粉外环；
  - **被动技能球（`.passive`）**：香芋紫马卡龙球（`#5e489e → #24194a`，边框 `#c7b2f5`），底部键帽胶囊配淡香芋字 `#efe4ff`；
  - **迷你召唤师技能槽（`.mini`，闪现 / 疗伤）**：保持 `28×28px`，统一深莓紫底 + 糖霜粉边；
  - **底部悬浮键帽（`kbd`）**：深莓紫底 `rgba(24,16,48,.92)` + 糖粉边 + 奶霜字 `#fff0d4`。
- **技能说明卡（`.skill-description`）**：`border-radius: 14px`，技能定位标签 `.skill-tags i` 改为糖霜粉胶囊 `999px`（`rgba(255,184,217,.16)` 底 + `#ffe8c6` 字），槽位副标 `h4 em` 为云朵汽水蓝 `#9ee8ff`，冷却/消耗/距离 `.skill-meta` 保持高对比天蓝 `#a6ecff`，底部被动提示 `.passive-line` 转为柔樱粉 `#f5bdd8`。
- **实战建议条（`.selection-hero-tip` · 契约保护）**：`tests/r302-gaps.test.mjs:76-78` 显式校验 `padding: 7px 9px` 与 `background: rgba(8,16,30,.30)`，因此仅将左侧引导线设为草莓粉 `rgba(255,184,217,.65)` 与 `8px` 圆角，**严禁改动背景色值与内边距**。
- **五维能力雷达图（`dist/render.js:1551` + `dist/portraits.js:478`）与 8 项基础属性表**：
  - 实际运行架构：`dist/app.js:417` 渲染初始 4 维占位 SVG，随后 `dist/render.js` 的 `observeHeroRadar` 立即将其升级为 **5 维正五边形雷达**（`生存 / 输出 / 控制 / 机动 / 上手`，满分 10 分，定义于 `dist/portraits.js:403`），`dist/portraits.js` 同时挂载入场动效 `[data-radar-enter]` 与敌我对比下拉 `.radar-compare`；
  - **二轮已通过 `#selection #hero-detail .radar ...` 直接美化**：三层五边形网格与射线转为柔薰衣草紫 `rgba(194,166,238,.38/.28)`，坐标轴文字转为淡紫奶白 `#dcd0f5`，单英雄多边形随当前萌宠 `--hero` 柔光填色；开启敌我对比（`.radar-comparison`）时我方切换云朵天蓝 `#9ee8ff`、敌方虚线多边形 `[data-radar-foe]` 切换草莓珊瑚粉 `#ffa2b8`，对比下拉框 `select` 同步转为莓紫毛玻璃 + `8px` 圆角；
  - **8 项基础属性表（`.stat-grid`）**：虚线分隔改为柔草莓粉 `rgba(255,192,222,.26)`，数值保持 `tabular-nums` 与高对比奶白 `#fff7fc`。

#### (5) 底部出战区（`.selection-go`）
- **难度栏（`.difficulty-row`）**：`border-radius: 16px` 轻透毛玻璃，标签 `#ffe0a3`，三段分段器 `.difficulty-seg`（`简单 / 普通 / 困难`）圆角 `12px`，按钮固定 `44px` 高；未选 Hover 泛起极淡草莓雾 `rgba(255,184,217,.14)`，选中态为奶油粉金渐变 `linear-gradient(#fff0c2, #ffb3d1)` + 深梅紫文字 `#471d35`（对比度 `> 9.2:1`）。
- **联机难度回显（`#coop-difficulty`）**：与难度栏共享莓紫玻璃 + 糖粉边 + 奶金加粗字。
- **开始对战主按钮（`#enter-match.primary`）**：保持 `min-height: 48px`（矮横屏 `44px`）与既有切角轮廓，悬停时提升奶霜内高光与草莓粉柔晕 `0 8px 26px rgba(255,143,184,.50)`。

### 4.4 三大响应式断点视觉与安全约束矩阵

| 视口形态 | 媒体查询条件 | 网格布局 | 视觉精简规则 | 强约束红线 |
| --- | --- | --- | --- | --- |
| **桌面宽屏** | `>1050px` 横屏 | 三栏：`roster(185–270px) \| stage(1fr) / go \| detail(280–424px)` | 全量展示：`.card-role`、`.difficulty-stars`、键盘提示、3D 舞台与五维雷达 | 左中右严格有序；全按钮 `>=44×44px` |
| **紧凑 / 矮横屏** | `<=1050px` 或 `max-height:530px` | 三栏压缩：`roster(158–182px) \| stage \| detail(288–298px)` | `<=1050px` 隐藏副标与键盘提示；`<=530px` 高隐藏 `.card-role`、`.detail-h`、`.passive-line`、`.difficulty-row small` | 卡片单行无裁剪；难度与开始按钮绝不低于 `44px` |
| **移动竖屏** | `orientation:portrait` | 四段纵向流：`roster(84px) → stage(196px~26dvh) → go → detail` | 花名册转为顶部 5 等分横排头像贴纸卡（`12px` 圆角），隐藏称号与路线仅留头像+角色名；滚动条改为柔和薰衣草紫 `#9e82c8` | `roster` 行高锁定 `84px` 防止遮挡 `stage-plate`；难度栏与开始按钮全宽纵排 |

### 4.5 选人界面无障碍对比度与自动化测试护栏

1. **WCAG AA 对比度核验（萌系糖霜夜空体系）**：
   - 主文字 `#fff7fc` / 主面板 `#21193d`：`> 14.5:1`（AAA）
   - 辅文字 `#cfc2e8` / `#d4c6ec` / `#21193d`：`> 8.6:1`（AAA）
   - 主按钮深梅紫 `#472133` / 奶油蜜桃底 `#ffc794`：`~ 9.1:1`（AAA）
   - 难度激活态 `#471d35` / 粉金底 `#ffd4c8`：`~ 9.6:1`（AAA）
   - 定位胶囊深墨 `#0b1224` / 5 位萌宠主色（`#9ee4ff`~`#b98cff`）：`8.5:1 ~ 13.8:1`（AAA）
2. **自动化测试硬性护栏（不可在纯样式精修分支破坏）**：
   - `tests/select-result-settings-style.test.mjs`：花括号平衡、`r117` 区块禁止出现 `<44px` 的 `min-height`、全部选人/设置/结算控件 `>=44×44px`、`backdrop-filter: blur(...)` 必须保留。
   - `tests/r302-gaps.test.mjs`：`#selection .selection-hero-tip` 必须保持 `padding:7px 9px` 与 `background:rgba(8,16,30,.30)`，且不得加 `position`/`z-index`/`overflow:hidden`。
   - `tests/portraits-radar.test.mjs`：不得破坏 `portraits.js` 注入样式中的 `[data-radar-foe]`、`[data-radar-enter]` 与 `prefers-reduced-motion` 契约。
   - `tests/visual.test.mjs`：第 52 行对标题页 `.game-title` 断言 `fontFamily` 匹配 `/Serif|Song|SimSun/i`（**仅标题页 `.game-title` 须待集成测试基线同步更新后再切圆体**；选人页 `.stage-plate h3` 不受此限制，已在二轮直接落地圆体字栈）。

---

## 五、5 位萌宠角色头像与视觉锚点方案（`dist/portraits.js`）

### 5.1 角色槽位映射与色板总表

按 `HEROES` / `PORTRAIT_CAST` 顺位与萌宠气质一比一对应（若其他分支使用不同槽位映射，下列色板与视觉锚点可按角色名直接复用）：

| 槽位 `heroId` | 原英雄 → 萌宠角色 | 定位 | 建议称号 | `HEROES.color` (`--hero`) | `PORTRAIT_CAST` 6 色板 (`color` / `dark` / `light` / `skin` / `accent`) |
| --- | --- | --- | --- | --- | --- |
| `tank` | 樊哙 → **大耳狗** | 坦克 | 软云守护者 | `#9ee4ff` | `#8cd9ff` / `#28406e` / `#ffffff` / `#fffcfe` / `#ffacc8` |
| `fighter` | 程咬金 → **小元宝** | 战士 | 招财小福星 | `#ffd46b` | `#ffbe42` / `#5c2832` / `#fff6d6` / `#ffe49e` / `#ff6b6b` |
| `mage` | 王昭君 → **美乐蒂** | 法师 | 草莓甜心法 | `#ff9ec7` | `#ff85b8` / `#592246` / `#fff6fa` / `#fffaf7` / `#ffe066` |
| `marksman` | 李广 → **小黄鸭** | 射手 | 泡泡神射手 | `#ffe156` | `#ffd43b` / `#2c445c` / `#fffbe0` / `#ffe45e` / `#ff8c3a` |
| `assassin` | 荆轲 → **库洛米** | 刺客 | 俏皮小恶魔 | `#b98cff` | `#9c6dff` / `#26183b` / `#f7eefc` / `#fffafe` / `#ff7eb6` |

### 5.2 SVG `320×420` 通用构图与裁切安全区规范

全站共有 6 处头像复用 `portraitSVG` / `portraitURL`：
- 选人列表 `.card-portrait img`：`height: 145%; top: -6%; object-fit: cover`（可见区约 `y: 20 ~ 310`）
- 战中底部 `.hc-portrait img` / 击杀横幅 `.kb-face img` / 击杀播报 `.feed-face img`：`height: 140%; object-fit: cover; object-position: top`（可见区约 `y: 0 ~ 300`）
- 队友头像 `.ts-mate img`：`1:1 object-fit: cover; object-position: top`（可见区约 `y: 0 ~ 320`）

因此 **5 位萌宠必须统一采用 Q 版 1:1.3 头身比**：
- **核心脸部中心**：固定在 `(cx: 160, cy: 158)`，脸宽 `118`–`136`，脸高 `92`–`106`；
- **标志性耳朵/头饰安全区**：严格控制在 `x: 34 ~ 286, y: 26 ~ 148`，确保任何 1:1 顶部裁切都不切断耳朵尖、呆毛或骷髅帽；
- **手持萌系道具区**：集中在 `y: 220 ~ 365`，在选人半身像和加载卡片中完整展示，小圆头像中自然退为衣领衬托；
- **统一样式笔触**：圆润深巧克力棕/梅紫描边（`#5c3d52` 或 `#4a3548`，`stroke-width: 3.5`–`4.5`，`stroke-linecap="round" stroke-linejoin="round"`），严禁纯黑 `#000` 硬线。

### 5.3 每个角色的专属视觉锚点

1. **大耳狗（`tank` · 软云守护者）**
   - **剪影锚点**：一对超长下垂且向外轻飘的**洁白软垂耳**（跨度 `x: 24 ~ 296`，耳尖圆润微卷，内侧淡天蓝阴影 `#dff4ff`）+ 蓬松白色大圆脸。
   - **五官锚点**：大而圆的天空蓝椭圆眼瞳（`#4aa8f0`，右上角配双高光白点）、微弯“ω”猫咪小嘴、眼下对称樱花粉椭圆腮红（`#ffacc8`，透明度 `0.72`）。
   - **服饰与道具锚点**：淡蓝丝带蝴蝶结项圈；左手抱**软绵绵云朵奶油盾**（白蓝渐变 + 中心金色四芒糖星，替代原黑漆大盾）；右手握**肉桂卷云朵小法剑**；背景漂浮 3 朵浅蓝小云与淡金糖星。
   - **剪影辨识**：横向最宽的“双大垂耳 + 云朵盾”轮廓，一眼识别前排守护感。

2. **小元宝（`fighter` · 招财小福星）**
   - **剪影锚点**：标志性**两头翘起、中间圆鼓的金元宝轮廓帽/头部本体**（顶部中央隆起亮金圆包 `#ffe680`，两侧元宝翅向上圆弧翘起 `x: 56 ~ 264, y: 58 ~ 146`），带柔和奶油高光月牙。
   - **五官锚点**：喜气弯弯豆豆眉 + 亮晶晶黑棕圆眼 + 豪爽开心露齿笑（软萌版 `U` 形粉舌笑口）+ 珊瑚橘红大圆腮红（`#ff8b7b`）。
   - **服饰与道具锚点**：喜庆朱红圆领小披风（`#e85258`，滚雪白毛边 + 中国结流苏）；胸前配**双枚立体小金元宝/铜钱圆扣**；斜扛**超大号软萌金元宝胖锤/金福斧**（锤面暖橘高光 `#ffbe42`，配红穗流苏）。
   - **剪影辨识**：敦实金红暖色调 + 标志性元宝双翘轮廓，与战士旋风冲锋完美呼应。

3. **美乐蒂（`mage` · 草莓甜心法）**
   - **剪影锚点**：标志性**草莓粉兔耳连帽头巾**（`#ff85b8` 阴影 `#e65c96`，左耳直立 `y: 28`、右耳俏皮向前/向右折弯形成不对称萌点），帽檐紧贴圆润奶油白小脸。
   - **头饰锚点**：右耳根部别一朵**五瓣嫩白小花（鹅黄花心 `#ffe066`）**或蓬松蕾丝蝴蝶结（一眼定锚的核心标志）。
   - **五官锚点**：间距偏宽的竖椭圆黑棕豆豆眼（带星形小高光）、居中嫩黄小椭圆鼻（`#ffd24c`）、恬静微笑小嘴与柔和蜜桃腮红。
   - **服饰与道具锚点**：雪白蓬蓬蕾丝领巾 + 草莓粉连衣裙；怀抱**草莓糖霜星光小竖琴/魔法琵琶**（木色换为粉白奶油糖霜 + 爱心音孔 + 漂浮粉蓝音符）。
   - **剪影辨识**：一立一弯不对称粉兔耳 + 白色小花，在全队 5 人中甜美辨识度最高。

4. **小黄鸭（`marksman` · 泡泡神射手）**
   - **剪影锚点**：高饱和明亮鹅黄大圆头（`#ffe156` → `#ffc42e`），头顶正中 **3 根微翘呆毛**（`y: 34 ~ 62`）+ 斜戴一顶**迷你天蓝水手帽/薄荷探险帽**（带小星星徽章，增强远射清爽感）。
   - **五官锚点**：标志性**立体扁圆橙橘鸭嘴**（`#ff8c3a`，上唇微翘带奶油高光，微张吐气萌态）、圆溜溜亮黑眼 + 颊侧橙粉小圆晕。
   - **服饰与道具锚点**：斜背红白条纹小水手领巾 + 右肩**泡泡水木桶箭筒**（露出带彩色羽毛/小星星尾羽的泡泡箭）；右手持**彩虹糖霜弹弓/泡泡反曲小弓**（弓弦带透亮青蓝肥皂泡）。
   - **剪影辨识**：明快鹅黄 + 橙红扁嘴 + 蓝白水手帽，与蓝/粉/紫队友色彩零撞车。

5. **库洛米（`assassin` · 俏皮小恶魔）**
   - **剪影锚点**：标志性**炭紫黑小丑双尖耳帽**（`#2d213d` 轮廓 + 薰衣草紫反光 `#5b3e82`，双尖耳向两侧高扬 `y: 26`，耳尖各缀一颗**草莓粉圆球 `#ff7eb6`**），帽檐呈柔和锯齿小丑边。
   - **额头锚点**：帽檐正中央一枚**樱花粉小骷髅徽章**（`#ff88be`，圆润Q版造型，自带表情感，不可省略）。
   - **五官锚点**：雪白小脸、微挑俏皮的“小恶魔”黑豆眼 + 长睫毛、坏笑猫嘴（嘴角微扬）+ 淡紫粉腮红。
   - **服饰与道具锚点**：薰衣草紫哥特荷叶领结（居中缀粉红圆球）+ 暗莓紫蓬蓬短斗篷 + 背后探出一条**黑色小恶魔箭头短尾**；双手反握**双色糖果星陨短刃**（左手黑莓糖刃、右手发光浅紫粉星芒刃）。
   - **剪影辨识**：暗紫黑尖耳帽 + 双粉球 + 额头粉骷髅，完美承接刺客神秘凌厉感同时保持反差萌。

### 5.4 相框、背景与技能图标萌化建议（`dist/portraits.js`）
- **`portraitSVG` 背景与相框**：
  - 将 `stars()` 升级为混合 `✦` 四芒糖星 + 柔光圆点泡泡（配色随角色 `accent` 联动，如大耳狗天蓝泡泡、美乐蒂粉爱心点、小元宝金元宝光点）。
  - 外框 `data-part="portrait-frame"` 圆角 `rx` 从 `10 / 7 / 4` 柔化为 `18 / 14 / 10`，内层虚线改为奶油虚线缝纫边（`stroke-dasharray="4 4"`），营造“萌宠收集卡”质感。
  - 底部渐隐遮罩 `fade` 由 `#080e1b` 改为 `#1a1236`，与 `style.css` 新版莓紫玻璃无缝衔接。
- **`ICONS` 技能与装备线稿图标**：
  - `iconSVG` 的 `stroke-width` 从 `1.7` 提升至 `2.1`，并保留 `stroke-linecap="round" stroke-linejoin="round"`，让小尺寸图标更饱满可爱；后续可把 `sword/axe/bow/dagger` 替换为星杖、元宝锤、泡泡弓、小恶魔短刃的萌化矢量路径。

---

## 六、标题页与对局 HUD（`dist/index.html` / `dist/hud.css`）协同清单

以下改动建议留给负责 `hud.css` / `index.html` 的合入环节统一收口（本次未改动这两个文件，以免与其他并行分支产生合并冲突）：

1. **标题页（`dist/index.html` + `dist/hud.css`）**
   - 标题可呼应主题调整为「星陨萌宠」或主标题「星陨战纪」配萌宠副标「萌宠星愿 · 5v5 软萌对决」；
   - `.home-mountains` 锯齿深蓝山峰改为波浪云海 + 糖霜小山丘（`#281d4d` / `#1f163f` / `#16102e`），`.obelisk` 尖碑改为圆顶星愿水晶灯塔或飘浮云朵气球；
   - `.home-meteor` 流星尾巴改为粉金渐变（`#fff8dc → #ff9ec799 → transparent`）；
   - `.game-title` 移除 `hud.css` 第 5 行的衬线体覆盖，改为第三节定义的圆体字栈。
2. **战斗 HUD（`dist/hud.css`）**
   - 统一把深海蓝底 `rgba(10, 16, 32, ...)` 与古铜金边 `rgba(226, 182, 78, ...)` 替换为暖靛紫底 `rgba(26, 18, 52, ...)` 与奶油粉金边 `rgba(255, 198, 226, .52)`，保持原有透明度（`0.40`–`0.64`）以确保视野通透；
   - 小地图 `.minimap` 圆角由 `10px` 增至 `14px`，顶部比分牌 `.scorebar::before` 保留梯形 `clip-path`（避免触碰 `r290-gaps.test.mjs` 契约）仅柔化渐变色为天空蓝 ↔ 草莓粉红；
   - 底部英雄卡 `.hero-card-hud` 圆角由 `10px` 增至 `16px`，头像 `.hc-portrait` 圆角由 `8px` 增至 `12px`；
   - 右下角极坐标技能轮盘 `.sk-face` 保持圆形与定位公式不动，描边换为奶油金 `#ffe09e`，普攻键中心图标后续可替换为星光肉垫/魔法星芒。
3. **加载页（`#match-loading`）**
   - 卡片 `border-radius` 从 `.62em` 增至 `1em`，玩家高亮光晕改为草莓奶油金 `#ffe09e` + `#ff9ec766`，`#loading-track::before` 进度条改为天空蓝 → 草莓粉 → 奶油金彩虹渐进条。

---

## 七、`dist/style.css` 五轮直接落地改动记录

严格遵循 **“只改颜色 / 圆角 / 阴影 / 局部圆体字栈，不改布局尺寸与任何游戏数值”** 原则，已完成五轮全链路萌系配色精修：

### 7.1 第一轮（commit `088e230`）：全局基础配色转型
1. **全局色彩 Token（`:root`）**：`--void: #14102a`、`--panel: #21193d`、`--gold: #ffe09e`、`--gold2: #f09bb8`、`--cyan: #9ee8ff`、`--muted: #b8aed6`、`--line: #ffb8d966`、`--text: #fff7fc`。
2. **基础按钮与容器**：`.panel` 圆角 `10px→18px`、草莓粉描边与柔紫阴影；`.primary` 升级为草莓奶油布丁渐变（`#fff3c9 → #ffc794 → #ff8fb8` + `#472133` 深梅字色）；`.secondary` / `.icon-button` / `kbd` 统一转为梦幻莓紫与柔圆角（`12px` / `6px`）。
3. **标题页（`.home*`）**：`.game-title` 转为奶霜草莓星光渐变 + 莓紫立体柔影，`@keyframes logoGlow` 转为粉金呼吸辉光，`.english-title` / `.home-caption` 同步粉彩化（保留 `hud.css` 对 `.game-title` 的 Serif 字体规则，确保不破坏 `visual.test.mjs:52`）。
4. **选人界面与统一毛玻璃（`#selection` & `r117` 区块）**：`--r117-glass*` 转为薰衣草莓紫毛玻璃 + 糖霜粉描边，卡片/详情/难度栏/弹窗柔化圆角；保留 `#selection .selection-hero-tip` 的 `background: rgba(8,16,30,.30)` 与所有 `>=44px` 尺寸规则。
5. **设置、帮助、商店、战绩、结算、Toast 与联机重连条**：同步薰衣草莓紫底、草莓粉金边、糖果蓝/珊瑚粉阵营色与 `12px`–`20px` 柔圆角。

### 7.2 第二轮（commit `c934576`）：消除残留冷色 & 选人界面全链路覆盖 `hud.css`
1. **新增萌系语义色变量与按钮微交互**：`:root` 补充 `--pink` / `--peach` / `--lavender` / `--mint`；为 `.primary:hover`、`.secondary:hover`、`.icon-button:hover` 增加柔和糖霜粉发光反馈；商店 `.item-card.owned:after` 升级为抹茶薄荷胶囊 `999px`。
2. **彻底清零全文件残留冷海军蓝 / 古铜色**：
   - 清理第一轮遗漏的竖屏商店分隔线（`#8fa2c22b` → `#ffb8d933`）、竖屏选人滚动条（`#435470` → `#9e82c8` 胶囊）、竖屏结算行分隔线与标签色（`rgba(146,183,234,.22)` / `#a7bdda` → `rgba(255,198,226,.22)` / `#c9bbe4`）；
   - 精修 `GAP-163` 缺蓝水滴与提示条（`#0b1c32f5` → `#241848f2` + 云朵天蓝描边）及 `GAP-175` 自动购装/快速购买胶囊（莓紫渐变 + 奶金粉渐变高亮）；
   - 同步精修 `style.css` 第 6 行基础战斗 HUD 回退样式（`.announcement`、`.channel`、`.kda`、`.gold-chip`、`.minimap-wrap`、`.player-panel`、`.round-skill`、`.tutorial`、`.respawn`），确保全文件零残留冷黑深蓝底与古铜边。
3. **选人界面（`#selection`）高权重精准覆盖 `hud.css` 与雷达对比样式**：
   - **背景与舞台**：`#selection.selection` 接入 `--hero` 动态星云主光斑 + 草莓粉/天蓝双侧星雾；`#selection .hero-stage:before` 叠加双层粉彩光晕；`#selection .stage-plate h3` 直接落地圆体字栈 + 奶金草莓三段渐变；`#selection .stage-role` / `.card-role` 升级为 `999px` 糖果贴纸胶囊；修复 `#selection .stage-arrow:hover` 原先被 `hud.css` 覆写为棕褐色的视觉割裂；
   - **花名册与难度分段器**：补充 `#selection .hero-card:hover` 与 `#selection .difficulty-seg button:hover` 柔和粉彩悬停态，选中卡片边框与 `--hero` 混合提亮；
   - **技能球与说明卡**：彻底消除 `hud.css` 残留的暗血红技能球（`#8a2a22 → #3a1210`），升级为随 `--hero` 调色的马卡龙球体 + 香芋紫被动球 + 深莓紫糖霜键帽；`.detail-h` 竖条换装草莓粉 `#ff9ec7`，`.skill-tags i` 换装草莓奶油胶囊，`.passive-line` 换装柔樱粉 `#f5bdd8`；
   - **五维雷达与敌我对比面板**：通过 `#selection #hero-detail .radar ...` 精准覆盖 `render.js` 内联属性与 `portraits.js` 对比面板，网格/射线/标签全面薰衣草柔化，多边形随 `--hero` 联动，对比态清晰区分云朵天蓝 `#9ee8ff` 与草莓珊瑚粉 `#ffa2b8`，对比下拉框同步莓紫圆角毛玻璃。

### 7.3 第三轮（本轮定稿）：全站层叠冲突清零（标题页装饰 / 加载页 / 6 大弹窗 / 技能槽色标）
审计 `dist/hud.css`（全量 2064 行）与 `dist/app.js` 注入样式后，发现前两轮因 `hud.css` 后加载且使用了高权重规则（如 `#overlay #modal:is(.scoreboard-modal,.result-modal)`、`#overlay #modal.save-modal`、`#match-loading`），导致标题页山丘/方尖碑/复选框、对局加载页、结算页、实时战况、读档弹窗、帮助图示与商店进度条在实际渲染时仍回退为冷黑海军蓝与暗古铜。本轮在 `dist/style.css` 新增 `--cute-round-font` 变量与 `/* r117-cute3 */` 高权重收口区块：
1. **标题页（`#app #home ...`）**：
   - 将 `.home-decor:after` 底部寒夜雾色（`#0a1732`）与 `.home-mountains` 三层 SVG 山脉 `fill`（`#10203f / #0b1730 / #070f22`）直接重染为星夜薰衣草紫阶（`#2c1f52 / #201640 / #16102e`），**无需修改 `index.html`**；
   - 将 `.home-meteor` 流星与 `.obelisk` 尖碑水晶由纯黑古铜柔化为星夜莓紫柱体 + 粉金菱晶辉光（保持 `.obelisk` 数量为 2，不触发 `visual.test.mjs` 回归）；
   - 将 `.tutorial-toggle input#tutorial-toggle` 复选框由冷海军蓝/暗棕底升级为莓紫玻璃 + 草莓奶金渐变勾选态。
2. **选人页技能槽语义色（`#app #selection .detail-skills button[data-detail-skill]`）**：
   - 校准 `hud.css` 末尾 `r305` 的技能槽色标，使 Q / E / R / 被动分别保持 **薄荷汽水 `#9eeeff` / 青提冻 `#a8ffd4` / 布丁金 `#ffe09e` / 香芋奶 `#e8c6ff`** 四色语义区分（与战场技能轮盘一致），同时柔化底色渐变与选中外圈辉光。
3. **对局加载页（`#app #match-loading ...`）**：
   - 完整重染星空渐变、双色糖霜星点、山丘剪影、圆体粉金标题 `h2`、圆角阵容卡（`0.95em`）、5 位萌宠专属定位胶囊色（大耳狗 `#9ee4ff` / 小元宝 `#ffd46b` / 美乐蒂 `#ff9ec7` / 小黄鸭 `#ffe156` / 库洛米 `#c9a4ff`）、粉金脉动 VS 徽章与蓝→粉→金彩虹星光进度条；
   - 同步提供 `body[data-coop-side=red]` 红方联机视角镜像规则，保证双人联机敌我色严格互换不串色。
4. **全 6 大弹窗与轻提示收口（`#app #overlay #modal...`）**：
   - **设置弹窗**：覆盖 `.setting-section h3` 古铜分组线、`.modal-body` 灰蓝滚动条与 `.setting-reset:hover` 冷蓝悬停；
   - **帮助弹窗（`GAP-447`）**：全面萌化 `.help-figure` 图示底卡、键帽 `kbd`、触控摇杆与马卡龙技能示意圆、推塔路线块与序号步骤；
   - **装备商店（`.shop-modal`）**：统一接入 `var(--r117-glass)` 毛玻璃壳体，升级出装步进点（薄荷绿已完成 / 奶金粉下一件）、粉色存钱进度条 `accent-color: #ff9ec7`、卡片悬停态与胶囊状态标签；
   - **读档管理（`.save-modal`）**：以 `(3,1,0)` 权重压过 `hud.css` 的 `#overlay #modal.save-modal`，统一为莓紫毛玻璃与 `14px` 圆角档位卡；
   - **结算页（`.result-modal`）与实时战况（`.scoreboard-modal`）**：以 `(3,1,0)` 权重压过 `hud.css` `r146` + `r305` 与 `app.js` 注入样式，完整美化胜负三层横幅、双翼装饰、圆体大标题、MVP 缎带、MVP/SVP 胶囊、3 指标对比条、经济对比条、伤害占比条、阵亡复活胶囊及等级角标，并完整镜像 `body[data-coop-side=red]` 联机红方视角；
   - **轻提示（`#toast .toast-item`）与开局提示条（`#opening-tips.sf-hud__tips`）**：柔和切换为半透明莓紫糖霜胶囊。

### 7.4 第四轮（本轮终版）：运行时 `portraits.js` 泄漏封堵、全 7 弹窗统一 & 全战斗 HUD 粉彩化
深度排查 `dist/portraits.js:708-780` 动态注入 `<style>`、`dist/hud.css` 战斗 HUD 与双人模式按钮后，在 `dist/style.css` 新增 `/* r117-cute4 */` 收口区块，在不修改 `hud.css` / `portraits.js` / `index.html` 的前提下彻底消除全站最后一公里冷色泄漏：
1. **标题页双人模式与扫光修复（`#app #home .start-options ...`）**：
   - 修复 `hud.css:485` 将 `#dual-mode`（双人模式按钮）覆写为冷海军蓝 `#212f52e0 → #0a1226eb` + 古铜边 `#a58e5a88` 的视觉割裂，统一为薰衣草莓紫按钮 + 草莓粉悬停光晕；同步柔化 `.start-button` 粉金扫光与 `#ios-hint` 淡紫提示字色。
2. **封堵 `portraits.js` 运行时动态注入 `<style>` 造成的 3 处冷海军蓝泄漏**：
   - **选人头像窗**：以 `#app #selection #roster .card-portrait`（`(3,1,0)`）覆盖 `portraits.js` 注入的冷蓝灰 `#252d40 → #090f1e` 底与 `#0a132491` 内阴影，改为随 `--hero` 联动的星夜莓紫底与草莓奶金双角高光；
   - **五维能力雷达图**：精准封堵 `portraits.js:756` 注入的冷海军蓝实心底面（`polygon:nth-of-type(3) { fill: #172841 }`）与深海蓝文字描边（`text { stroke: #0d192e }`），统一切换为半透莓紫底 `rgba(42,28,78,.68)` + 深莓紫文字描边 `#1b1138`，并同步对齐 `[data-radar-scores]` / `[data-radar-foe-score]` 的奶金/天蓝/樱粉数值色；
   - **全站头像边框与底晕**：统一重写战况/结算 `.score-avatar`、英雄卡 `#player-portrait`、队友条 `.ts-mate`、击杀播报 `.feed-face`、击杀横幅 `.kb-face` 的 `--portrait-team` / `--portrait-depth` / 莓紫底晕 `#181034`，并完整镜像 `body[data-coop-side=red]` 联机红方视角。
3. **全 7 大弹窗毛玻璃壳体统一（补齐操作说明 + 对战记录）**：
   - 新增 `#app #overlay #modal` 统一毛玻璃基座，使无额外类名的操作说明与对战记录弹窗与设置/商店/读档/战况/结算保持完全一致的 `20px` 圆角与莓紫毛玻璃；补充 `.help-tabs`、`.objective-step` 圆体序号、`.history-row:hover`、商店分类/装备栏悬停态及 `#scoreboard-pin[aria-pressed="true"]` 固定战况高亮态。
4. **全战斗 HUD（`#app #battle #hud ...`）星陨糖霜夜空粉彩化（零破坏测试护栏）**：
   - **小地图与工具栏**：小地图底色柔化为莓紫半透（**严格保留 `rgba(226,182,78,.72)` 边框以通过 `visual.test.mjs:124`**）；钱袋 `#shop-bag`、视角按钮 `#camera-zoom`（alpha `0.56 < 0.65` 满足 `r308-camera-distance.test.mjs:562`）、FPS 胶囊与 `r101` 购装/推荐胶囊全面粉彩化；
   - **顶部比分牌、目标条与新手引导**：倒梯形 `.scorebar::before` 保留精确 `clip-path` 与 `body[data-coop-side=red]` 270° 镜像，升级为云朵天蓝 ↔ 草莓玫瑰粉红；出兵倒计时、当前目标胶囊、引导箭头与新手任务条全面转为莓紫糖霜底；
   - **右上战绩、队友条、击杀播报、横幅与全屏播报**：统一半透莓紫底（全部严守 `r129` `ambient <= 0.60` / `alert <= 0.68` 透明度上限）；敌方 `#kill-banner` 中心精确保留 `rgba(216,53,44,.54) 50%` 以兼容 `visual.test.mjs:214`；`.announce-banner` 升级圆体粉金渐变大标题与草莓粉星芒；
   - **底部英雄状态卡、摇杆与极坐标技能轮盘**：`#hero-card` 柔化 `14px` 圆角与莓紫底，装备栏保持 `3×2` 居中栅格仅换糖霜配色；摇杆升级珍珠薰衣草星盘；Q/E/R 技能球与选人页 4 色粉彩语义严格一致，**`#flash .sk-face` 精确保留原 `rgba(226,182,78,.82)` 边框以兼容 `visual.test.mjs:140`**，普攻键换装暖蜜桃草莓光晕；
   - **残血暗角、回城条与阵亡倒计时**：`#lowhp` 调为柔玫红暗角，`#channel` 换装蓝→粉→奶金星愿回城条，`#respawn` 换装暮色薰衣草遮罩 + 圆体标题 + 莓紫奶金复活环（内盘 `0.66 <= 0.68`）。

### 7.5 第五轮（本轮终版）：窄屏加载页 VS 修复、微反馈/Toast/结算战况清零与滚动条精修
逐行比对 `dist/hud.css`（全部 2064 行）与 `dist/portraits.js` 动态样式块，发现并修复了最后一批隐蔽细节与跨断点回归，新增 `/* r117-cute5 */` 区块完成零泄漏闭环：
1. **修复窄屏/竖屏加载页 VS 分割线方向回归 & 双人壳体底色**：
   - 修复三轮高权重 `#app #match-loading .loading-vs::after` 垂直渐变在 `@container (aspect-ratio <= 1) or (width < 560px)` 容器下覆盖 `hud.css` 横向分割线的隐蔽回归，补齐容器查询内 `90deg` 草莓糖霜横线渐变；
   - 将移动双人全屏容器 `#mobile-duo-shell` 底色由冷黑海军蓝 `#060a16` 同步为 `var(--void)`（`#14102a`）。
2. **冷却提示条与 Toast 三态语义色粉彩化**：
   - 战斗中 `#cooldown-hint` 由冷蓝 `rgba(14,24,44,.48)` + 硬圆角升级为半透莓紫胶囊（`0.56 <= 0.60` 严守 `r129` 常驻透明度上限）；
   - `#toast .toast-item` 的 `.is-warn` / `.is-info` / `.is-good` 与图标 `.toast-ico` 彻底替换生硬红/钢蓝/硬绿，统一为草莓玫粉、云朵天蓝、抹茶薄荷渐进圆标。
3. **战中微反馈、锁孔蒙层与纯黑投影清零**：
   - 补齐未解锁技能锁孔蒙层 `.sk-lock`（冷暗蓝 → 深莓紫 `rgba(26,16,52,.58)`）、缺蓝水滴 `.is-mana::after` 外环阴影、技能图标 `svg` 投影（`#030b1e` → 莓紫柔影）、新手引导高亮 `.is-guide-target`（草莓奶油粉金）；
   - 升级护盾条 `#health-shield`（奶白云蓝）、血条刻度线 `#health-bar:after`（柔莓紫）、受击尾迹 `.is-hit-flash #health-trail`（奶白草莓）与全屏播报星芒 `.ab-spark`；
   - 定制粉金星愿冷却就绪闪光 `r117-cute-ready-flash`、英雄升级波纹 `r117-cute-level-up` 与新购装备高亮 `r117-cute-inv-new`（全部提供 `@media(prefers-reduced-motion:reduce)` 关闭护栏）；
   - 清除 `portraits.js` / `hud.css` 在阵亡倒计时 `.portrait-respawn`、队友倒计时 `.ts-mate.down > em`、击杀助攻 `+` 与 `#respawn` 文案上残留的纯黑 `#000` 投影与冷灰字色。
4. **结算页失败态双翼、`portraits.js` MVP 标签、战况/结算行悬停与红方联机全镜像**：
   - 补全结算失败横幅 `.result-hero.defeat` 的柔玫粉双翼、樱粉菱晶、暗莓圆徽章与扫光区分，避免失败态混用胜利金粉装饰；
   - 封堵 `portraits.js` 注入的 `.result-mvp-label`（暗黄硬角）与 `.result-mvp .score-avatar`，统一升级为 `999px` 草莓奶金胶囊；
   - 彻底替换战况表 `.score-table` 与结算表 `.result-table` 中残留的冷蓝 KDA 高亮列（`#88baff18`）、硬蓝/砖红行悬停、悬停装备槽冷蓝底（`rgba(20,36,64,.68)`）、MVP 悬停冷蓝尾段与竖屏冷灰分隔线（`#6d89b226`）；
   - 补齐 `body[data-coop-side=red]` 在**战况表行悬停**与**结算页统计/团队经济/表体行底色与悬停**的完整红方联机镜像。
5. **弹窗二次确认危险态、档位悬停与 WebKit 极细滚动条**：
   - 美化设置页退出二次确认 `#confirm-quit.danger`（草莓绯红高对比渐变）与读档 `.save-slot:hover`；
   - 为选人详情、弹窗主体与商店列表补齐 `6px` 柔薰衣草胶囊 `::-webkit-scrollbar`（悬停亮起草莓粉），消除 Chromium/WebKit 默认灰白硬滚条。

---

## 八、全站样式层叠冲突审计与非战斗场景/6 大弹窗定稿规范

### 8.1 四层样式层叠优先级矩阵

浏览器实际解析 `dist/index.html` 时存在四层样式来源，后加载者同权重覆盖前者：

| 层级 | 来源文件 / 注入点 | 典型选择器与最高权重 | 覆盖策略（`cute-J` 分支零冲突原则） |
| --- | --- | --- | --- |
| **L1** | `dist/style.css`（前段基础与 `r117`） | `.panel` `(0,1,0)`、`#selection ...` `(1,2,0)`、`#overlay #modal.result-modal` `(2,1,0)` | 定义全局 `:root` Pastel Starlight Token 与 `--cute-round-font` |
| **L2** | `dist/hud.css`（后加载，含 `r101/r105/r129/r146/r290/r305`） | `#match-loading` `(1,0,0)`、`#overlay #modal:is(.scoreboard-modal,.result-modal)` `(2,1,0)`、`#overlay #modal.save-modal` `(2,1,0)` | **不改 `hud.css` 文件本体**，避免与并行分支冲突；对其覆写的非战斗场景与弹窗在 `style.css` 末尾以 `L1+` 更高权重精准收口 |
| **L3** | `dist/portraits.js` 注入 `<style>` | `#hero-detail .radar-compare` `(1,1,0)`、`#modal.result-modal .result-mvp .score-avatar` `(1,3,0)` | 由 `#selection #hero-detail ...` `(2,1,0+)` 与 `#app #overlay #modal...` `(3,1,0+)` 无缝接管视觉色彩，保留全部动画与状态类名 |
| **L4** | `dist/app.js` 运行时注入 `<style>` | `#overlay #modal.result-modal .result-level` `(2,2,0)`、`.result-count::before` `(2,2,1)` | 由 `#app #overlay #modal.result-modal ...` `(3,2,0+)` 接管角标底色与标签辅色 |

> **关键经验**：`#app` 是 `<main id="app">` 全站根节点，在 `r117-cute3` 中以 `#app` 作为安全命名空间前缀，可将权重稳定抬升 `+1,0,0`，在不触碰 `!important`、不改动任何布局盒模型与媒体查询结构的前提下，优雅压过 `hud.css` 与运行时注入样式的冷色规则。

### 8.2 全 6 大弹窗透明度与视觉层级定稿表

遵循 `hud-polish-r129` 的视觉透视理念，弹窗按“是否需透视背后战场”分为两档毛玻璃：

| 弹窗 / 场景 | 背景透明度档位 | 模糊与边框 | 特色视觉元素 |
| --- | --- | --- | --- |
| **战斗常驻 HUD（`r129` Ambient 层）** | `<= 0.60`（`#camera-zoom` 严格 `< 0.65`，实取 `0.56`） | 极轻半透莓紫，不阻挡 3D 战场视野 | 云朵天蓝↔草莓粉梯形比分牌、4 色马卡龙技能轮盘、珍珠薰衣草摇杆、保留 `#minimap` 与 `#flash` 测试护栏边框 |
| **战斗警示 HUD（`r129` Alert 层）** | `<= 0.68`（实取 `0.54`–`0.66`） | 柔和莓紫与糖霜高光边 | 缺蓝提示胶囊、复活圆环（`0.66`）、击杀横幅（保留敌方中心 `rgba(216,53,44,.54)`） |
| **实时战况（Tab `.scoreboard-modal`）** | 遮罩 `0.26`（无遮罩模糊，保持战场动态可窥视）；弹窗底 `0.72–0.74` | `var(--r117-blur)` + 糖霜粉边 `1.5px` | 圆体粉金标题、3 项蓝粉对比条、个人经济进度条、珊瑚粉复活胶囊、`#scoreboard-pin` 固定高亮态、`body[data-coop-side=red]` 全镜像 |
| **对局结算（`.result-modal`）** | 遮罩 `0.52` + `blur(7px)`；弹窗底 `0.72–0.74` | `var(--r117-blur)` + 胜利糖粉边 / 失败玫粉边 | 胜负双翼流光横幅、MVP 缎带胶囊、3 栏汇总卡、蓝/粉/紫三色峰值进度条 |
| **设置 / 商店 / 读档 / 帮助 / 战绩（5 通用弹窗）** | 遮罩 `0.62` + `blur(8px)`；弹窗底 `var(--r117-glass)`（`0.82–0.88`） | `var(--r117-blur)` + `20px` 圆角 + 奶霜顶高光 | 统一 `#app #overlay #modal` 玻璃壳体；设置粉金开关、商店薄荷绿/奶金粉步进点、读档 `14px` 莓紫档位卡、帮助圆体步骤与软萌键位图示 |
| **对局加载页（`#match-loading`）** | 全屏星夜渐变 `0.94` | 粉蓝双色星点 + 莓紫远山 | 5 位萌宠专属定位胶囊色 + 彩虹糖霜进度条 + 脉动粉金 VS |

---

## 九、3D 战场材质、光影与技能 VFX 配色协同指南（供并行 3D/VFX 分支对齐）

为确保 `dist/models3d.js`、`dist/render3d.js` 与 `dist/vfx.js` 在合入主干时与本套 **Pastel Starlight UI** 形成零割裂的整体画面，给出 5 位萌宠的 3D 材质与特效色板对齐规范：

### 9.1 5 位萌宠 3D 模型主色与轮廓光校准表

| 槽位 | 萌宠角色 | 3D 主体基色（Albedo） | 3D 装饰辅色 | 推荐轮廓光（Rim Light） | 脚底投射影建议（替代纯黑） |
| --- | --- | --- | --- | --- | --- |
| `tank` | **大耳狗** | 奶油纯白 `#fafbff`（禁冷灰） | 云朵浅蓝 `#9ee4ff` + 樱粉腮红 `#ffacc8` | 晴空冰蓝 `#bceeff` | 淡靛紫 `rgba(42,32,78,.34)` |
| `fighter` | **小元宝** | 亮奶油金 `#ffd866` | 朱红披风 `#eb5b68` + 雪白毛边 `#fff8f0` | 暖蜜桃金 `#ffe8a8` | 暖梅紫 `rgba(56,28,58,.36)` |
| `mage` | **美乐蒂** | 草莓粉头巾 `#ff8ec0` + 奶油脸 `#fff9f7` | 鹅黄花心 `#ffe066` + 蕾丝白 `#ffffff` | 樱花粉白 `#ffd2e8` | 柔莓紫 `rgba(54,26,64,.34)` |
| `marksman` | **小黄鸭** | 明快鹅黄 `#ffe156` | 橙橘鸭嘴 `#ff8c3a` + 天蓝水手帽 `#7fd4ff` | 柠檬奶油 `#fff4a8` | 暖蓝紫 `rgba(40,34,72,.34)` |
| `assassin` | **库洛米** | 炭紫黑帽 `#312346`（禁死黑 `#0a0a0a`）+ 雪白脸 | 草莓粉双球/骷髅 `#ff7eb6` + 香芋领 `#b98cff` | 霓虹香芋 `#d6b2ff` | 深莓紫 `rgba(28,16,52,.42)` |

> **3D 材质明度关键提示**：大耳狗（白）与美乐蒂（浅粉）在冷暗光线下极易发灰发脏；建议 `render3d.js` 的半球环境光（Hemisphere Light）天空色由冷钢蓝微调为**柔和薰衣草奶白 `#dce6ff` / `#ebe2ff`**，地面反弹光设为**暖柔草绿/淡桃 `#6a7d6e`**，并提高角色轮廓光（Fresnel Rim）强度 `15%`，确保白色毛绒在草地与河道上始终干净通透。

### 9.2 5 位萌宠技能 VFX 配色协同规范（`dist/vfx.js`）

在 MOBA 战斗中，**敌我判定环**必须优先保证清晰度（我方外圈天蓝 `#89d4ff` / 敌方外圈珊瑚粉红 `#ff7b96`），核心粒子与拖尾则按 5 位萌宠主题色展开：
- **大耳狗（`tank`）**：云朵软泡 + 淡天蓝四芒星震荡波（`#c4f0ff` / `#ffffff`），护盾采用半透彩虹泡泡膜质感；
- **小元宝（`fighter`）**：飞舞小金元宝 + 暖橘红祥云拖尾（`#ffe07d` / `#ff7a70`），旋风斩带金粉光环；
- **美乐蒂（`mage`）**：草莓粉爱心音符 + 奶油星屑法阵（`#ff9ec7` / `#ffe6a8`），三层印记眩晕爆发白色小花与粉星；
- **小黄鸭（`marksman`）**：透亮彩虹肥皂泡弹道 + 柠檬黄星点溅射（`#ffe45e` / `#9ee8ff`），大招泡泡齐射带清脆水花高光；
- **库洛米（`assassin`）**：香芋紫烟雾残影 + 粉黑小恶魔爱心/骷髅斩痕（`#c994ff` / `#ff7eb6`），斩杀刷新时触发亮粉星爆。

---

## 十、五轮回归验收与自动化护栏总表

| 验收维度 | 校验方式 / 测试文件 | 护栏要求与状态 |
| --- | --- | --- |
| **CSS 语法与契约** | `tests/select-result-settings-style.test.mjs` | 花括号 100% 平衡；`r117`～`r117-cute5` 全部区块零 `<44px` `min-height`；`backdrop-filter: blur(...)` 全量保留；全控件 `>=44×44px` |
| **选人指引流布局** | `tests/r302-gaps.test.mjs` | `#selection .selection-hero-tip` 严守 `padding:7px 9px` 与 `background:rgba(8,16,30,.30)`，零定位/裁切破坏 |
| **五维雷达与立绘** | `tests/portraits-radar.test.mjs`、`tests/result.test.mjs` | 封堵 `portraits.js` 运行时冷蓝底与 `.result-mvp-label` 泄漏的同时，完整保留 `[data-radar-enter]`、`[data-radar-foe]`、`[data-radar-scores]` 与 `prefers-reduced-motion` 契约 |
| **HUD 透明度、微反馈与视角按钮** | `tests/hud-system-r99.test.mjs`、`tests/hud-autobuy-ui.test.mjs`、`tests/hud-polish-r129.test.mjs`、`tests/hud-skill-arc.test.mjs`、`tests/hud-feedback-r138.test.mjs`、`tests/settle-ui-r146.test.mjs`、`tests/r290-gaps.test.mjs`、`tests/r305-gaps.test.mjs`、`tests/r308-camera-distance.test.mjs`、`tests/r329-cooldown.test.mjs` | `dist/hud.css` 原样保留零冲突；所有战斗 HUD 常驻底 `<=0.60`（含 `#cooldown-hint` `0.56`）、警示底 `<=0.68`、`#camera-zoom` 背景 alpha `0.56 < 0.65`；`r117-cute5` 新增动效全部挂接 `prefers-reduced-motion:reduce`；`#battle.is-over #hud-autobuy` 淡出契约完好 |
| **双人联机红方视角与窄屏加载页** | `body[data-coop-side=red]` & `@container` 镜像规则审查 | 加载页阵列、窄屏 VS 水平粉线、比分牌梯形/队名、战况队头/对比条/经济条/行悬停、结算统计/经济/表体行与全站头像边框底晕均已 100% 镜像，零蓝红反转错位 |
| **视觉回归硬性护栏** | `tests/visual.test.mjs` 全量逐项核对 | 标题页 `.game-title` 保留 Serif、`.obelisk` 保留双柱、`#minimap` 保留 `rgba(226,182,78,.72)` 边框、`#flash .sk-face` 保留 `rgba(226,182,78,.82)` 边框、敌方 `#kill-banner` 保留 `rgba(216,53,44,.54) 50%` 中心色；待全分支合入后统一执行 `UPDATE_VISUAL=1` 刷新视觉基线图 |

---

## 十一、合入主干（Merge-Ready）跨分支集成核对清单

供最终集成人合并 `cute-A`～`cute-K` 各并行分支时快速对齐，确保零遗漏：

1. **本分支（`cute-J`）零冲突直接合入**：仅修改了 `dist/style.css` 与 `VISUAL-REVIEW.md`，未触碰 `hud.css` / `index.html` / `portraits.js` / `app.js` / 3D 脚本。
2. **独立双人联机大厅（`dist/coop-game.html`）同步色板**：该页面自带内联 `<style>`（不加载 `dist/style.css`），合入后将其 `:root` 变量、按钮与星夜光斑同步替换为本规范色值即可与游戏内完全一致：
   ```css
   :root{
     --void:#14102a; --gold:#ffe09e; --cyan:#9ee8ff; --text:#fff7fc; --muted:#b8aed6;
     --gold-line:rgba(255,192,222,.54); --gold-soft:rgba(255,192,222,.34);
     --glass:linear-gradient(155deg,rgba(38,27,72,.82),rgba(20,14,42,.88));
     --glass-soft:linear-gradient(150deg,rgba(45,32,82,.72),rgba(23,16,46,.80));
     --inner-hl:inset 0 1px rgba(255,236,246,.22);
   }
   /* 同步点缀：.room-card 圆角 18px、.gold-button 改为 linear-gradient(#fff3c9,#ffc794 46%,#ff8fb8) + #472133 字色、
      button/.room-back 改为 linear-gradient(165deg,#3e2f6b,#1f173d 72%) + #f7b7d2aa 边、#room-display-note 改为 #21193d */
   ```
3. **`dist/index.html` 元信息同步**：`<meta name="theme-color" content="#14102a">`、Favicon 底色 `#14102a` 与萌宠标题/副标题文案。
4. **视觉基线刷新时机**：待立绘（`portraits.js`）、3D 模型（`models3d.js` / `render3d.js`）、特效（`vfx.js`）与本分支全部合入后，若确认标题页主标题切为圆体，再同步更新 `tests/visual.test.mjs` 第 52 行断言并执行 `UPDATE_VISUAL=1 node --test tests/visual.test.mjs`。
