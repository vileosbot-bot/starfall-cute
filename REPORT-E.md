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
