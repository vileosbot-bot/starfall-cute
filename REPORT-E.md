# 槽位 E · 萌宠界面

分支 `cute-E`，工作目录 `~/projects/cute-E`。仅修改两份 CSS 和本报告。

## 改动

- `dist/style.css` 使用系统圆体和中文字体回退、樱粉渐变按钮、淡紫半透明面板、圆角卡片与柔和阴影。选中卡片保留英雄色，增加粉色描边和内侧标记。
- `dist/hud.css` 调整首页标题、星光装饰、选人标题、战斗面板、技能按钮和资源条。血量按原状态显示薄荷绿、琥珀黄、珊瑚红，法力为天蓝色，经验为淡紫粉。保留护盾、受击拖尾、低血量动画和冷却提示。
- 未引入外部资源，未改布局、尺寸规则、交互、覆盖层遮罩透明度或游戏逻辑。移速、技能和双人同步参数未改。

## 验证

- `npm run check` 和 `git diff --check` 通过。
- 使用本机 Playwright 与 Chromium，在 1280×720、390×844、844×390 下切换改版前后样式，比较 offsetWidth 和 offsetHeight。首页开始与操作按钮、选人卡片与箭头、开战与难度按钮、血条、技能面板按钮、商店入口与战斗角色面板宽高均一致。另检查了三档血量的实际渐变色，三者不同。
- 相关测试复现命令

```bash
export PLAYWRIGHT_MODULE="$HOME/tools/gate-r17/node_modules"
export CHROMIUM_PATH="$HOME/tools/gate-r17/chrome-linux64/chrome"
node --test --test-concurrency=3 $(rg -il 'style\.css|hud\.css|hero-card|health-bar|hc-bar' tests -g '*.test.mjs')
```

首轮用 Node 18.19.1 跑了 28 个文件，168 项中 162 通过、6 失败、0 跳过。加载测试使用 Node 18 缺少的 Promise.withResolvers。切换到 Node 22.24.0 后复跑加载和结算横幅测试，6 项全部通过，覆盖首轮 5 项失败。横幅首次失败未在复跑中重现。

```bash
export PATH="$HOME/tools/gate-r17/node_modules/node/bin:$PATH"
node --test --test-name-pattern='^1 ·|^announce banner:' tests/r305-gaps.test.mjs tests/visual.test.mjs
```

## 未通过项

合并复跑结果后，167/168 项通过。`tests/visual.test.mjs:16` 的旧版截图回归在标题页即停止，首轮 25.99% 像素差异超过容差，单独复跑为 25.98%，上限为 5%。该用例还要求旧版金色宋体标题。换肤涉及标题、背景和按钮，无法同时保留旧版视觉。此用例后续场景未执行。测试与基准图超出槽位 E 范围，均未修改。

## 二轮 · 选人与结算精修

- `dist/style.css` 为选中英雄增加纯 CSS 爪印、粉色内描边，调整英雄名、职业标签、难度选项和技能说明配色。装饰不拦截点击。
- `dist/hud.css` 为胜利和失败分别使用蜜桃粉和雾紫标题，配以对称爪印、圆角统计卡和圆形头像。修复 MVP 徽章的 inline-flex 误用于整行导致桌面战绩错列的问题。保留阵营和数据条颜色。
- 使用 Chromium、临时 Fontconfig 配置和本机 Noto CJK，按 1280×720、390×844、844×390 逐张检查选人、胜利、失败共 9 张截图。截图保存在 `~/reports/cute-E2/`，文件名由 pick、blue、red 加视口宽度组成。使用 `?renderer=2d` 和冻结对局，开局直接指定胜负，未覆盖长局大数值。
- 三个视口的选人容器、结算正文无横向溢出，MVP 战绩与其他行对齐。开战、返回标题、再来一局均可见。竖屏选人、窄横屏技能详情和超高战绩列表保留纵向滚动。
- Node 22.24.0 下 `npm run check`、`git diff --check` 通过。`node --test tests/select-result-settings-style.test.mjs tests/r305-gaps.test.mjs` 通过 13/13，无跳过。二轮未重跑旧版截图基准。

## 三轮 · 手机横竖屏战斗 HUD

- 沿用前两轮路径。仅在 `dist/style.css` 扩大已有爪印变量的作用范围，`dist/hud.css` 负责手机触屏样式。未改 JS、资源、测试或桌面布局。
- 摇杆中心改用粉紫爪印，左右刻度随圆盘缩放，修正竖屏刻度越界。小地图、镜头、目标、开局提示和技能标签统一为粉紫配色。隐藏触屏商店与镜头的 P、V 角标，保留技能状态与阵营色。
- 360px 及以下竖屏收紧比分栏并隐藏装饰剑，避免压住地图。高度 560–660px 的短竖屏上移开局提示，避开出生角色。
- Chromium 开启触摸模拟，使用 Noto CJK、`?renderer=2d` 与冻结开局，逐张对照 390×844、844×390、320×568、568×320。截图在 `~/reports/cute-E3/{390,844,320,568}.png`，文件名为视口宽度。四组可见 HUD 按钮、摇杆和角色面板的 offsetWidth、offsetHeight 均与改前一致。568×320 开局自动购买提示仍会短暂覆盖部分角色名。未做真机或 3D 长局验证。
- Node 22 下 `npm run check`、`git diff --check` 通过。`node --test --test-concurrency=3 tests/hud*.test.mjs` 首轮 112/113 通过，无跳过。唯一失败为 r113 六步引导点击首页开始按钮超时。复跑日志确认该项通过，随后复跑进程以 143 退出。两轮合计 113 项均有通过记录，非单轮全绿。最后短竖屏提示位置调整以 320×568 截图复核。

## 四轮 · 对局加载与选人

- 依照前三轮路径，仅修改 `dist/style.css`、`dist/hud.css` 和本报告。加载页改用不透明的紫色星空渐变，避免底层选人文字透出。阵容卡、VS 光环与进度条统一粉彩配色，爪印跟随实际进度，保留阵营色、玩家金色标记、职业图标和原有淡出逻辑。
- 选人舞台增加不拦截点击的爪印和星点，调整切换箭头、卡片悬停与键盘焦点、选中技能描边。未改游戏逻辑、资源或测试。
- Chromium 使用 Noto CJK 与 `?renderer=2d`，点击下一位英雄后预览阵容。1280×720、390×844、844×390、320×568 下选人容器、布局与十张加载卡均未检测到横向溢出（容差 1px）。8 张截图在 `~/reports/cute-E4/{pick,load}{1280,390,844,320}.png`。竖屏技能详情沿用纵向滚动。未做真机验证。
- Node 22 下 `npm run check`、`git diff --check` 通过。首轮 `node --test --test-concurrency=3 tests/{r305-gaps,r244-gaps,r308-loading-percent,r331-loading,r333-loading,select-result-settings-style}.test.mjs` 通过 58/61，未跳过。最终整理 CSS 后选人样式套件单跑 5/5。
- 首轮失败均在 r331 入场可见时长与进度采样检查。单独复跑三项时 390×844 通过，1280×720 和 768×884（2D）均进入战斗，但最后采到的进度分别为 80% 与 48%，未采到 100%。
- 对照复测使用 `node --test --test-name-pattern='1280x720|768x884' tests/r331-loading.test.mjs`。先在临时副本使用三轮提交 814a5b3 的两份 CSS，再测本轮。两组均通过 768×884，均未通过 1280×720。桌面两组均进入 3D 战斗且采样无断层，末次采样分别为 83% 和 84%，无法确认 100% 帧可见。合计 60/61 项有通过记录。未修改入场计时或测试阈值。

## 五轮 · 战斗播报终审

- 按仓库实际路径仅修改 `dist/hud.css` 与本报告。播报标题、边线和爱心共用友方樱粉、敌方珊瑚红、中立浅蓝三色，光晕沿用阵营色。合并重复的底板渐变，保持中心透明度、布局尺寸、动画和事件逻辑。
- Chromium 使用 Noto CJK、2D 冻结开局、减少动态效果，注入三杀事件并固定预览时间。逐张复核 `~/reports/cute-E5/{1280,390,844,320}.png` 的顶部截图。四种视口下标题和副文案均在屏内，未遮挡小地图或比分。844×390 下底部副文案与场景塔名有局部重叠，保留原定位。未做真机或 3D 长局验证。
- Node 22 下 `npm run check`、`git diff --check` 通过。最终样式执行 `node --test tests/hud-polish-r129.test.mjs tests/hud-responsive.test.mjs` 通过 5/5，无跳过。
- `tests/visual.test.mjs` 的 killfeed portraits 用例通过。announce banner 综合用例首轮和单独复跑均在输出结果前以 143 退出，未确认通过。未重跑旧版截图基准。
