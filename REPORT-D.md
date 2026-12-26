# 星陨萌宠版 · 槽位 D

分支 `cute-D`，仅修改指定五个脚本及本报告。

## 展示改动

- `dist/vfx.js` 和 `dist/render3d.js` 为 WebGL 英雄技能、拖尾、光效、头像背景和选角轮廓应用萌宠色板。守护坦克用奶白蓝，双锤战士用奶黄，花朵法师用粉色，水枪射手用水蓝黄，短刃刺客用紫黑粉。保留敌方红色预警、通用瞄准色、阵营色与环境色。Canvas2D 回退入口在槽位外的 `dist/render.js`，继续使用默认技能色板。
- `dist/hud.js` 用原创 SVG 路径绘制五套 Q、E、R 和被动图标。更新奶瓶锤、泡泡连射状态，击杀横幅增加「首杀啦」「击个爪」「好搭档」「歇歇爪」，助攻及旁观首杀显示「拍倒了」。保留战绩字段和击杀事件接口。全局播报标题由槽位外的 `dist/app.js` 控制。
- `dist/minimap.js` 在原阵营圆标内绘制盾、奶瓶、星、滴、菱形，保留玩家外圈、视野判定和投影。
- `dist/audio.js` 为游戏内英语语音播报配置 12 条短句，包括 First boop! 和 Team nap!，沿用原语音选择、音调、音量和调度。
- 无外部素材。未改英雄 ID、玩法、技能数值、双人同步、渲染管线或性能参数。核对 fighter 的 stats.speed 仍为 6.3。

## 验证

本机默认 Node 18 不支持部分测试使用的 import.meta.dirname，改用已安装的 Node 22.24.0。

```sh
export PATH="$HOME/tools/gate-r17/node_modules/node/bin:$PATH"
npm run check
node --test --test-concurrency=4 $(rg -l 'dist/(vfx|hud|minimap|audio|render3d)\.js' tests/*.test.mjs)
```

- 语法检查通过。上述 124 个测试文件共 1060 项，1038 通过、0 失败、22 跳过。该轮未指定 Playwright 和 Blender 路径。
- 本地逐一施放五位英雄的一技能，对照默认色板检查 12 帧。每位均出现新色值，粒子、贴花、拖尾及形状数量逐帧一致，共用预警色板未变。
- 本地 Chromium 校验 20 个 SVG 路径互不重复，图形边界均在 32 × 32 视框内。
- 最后调整普攻拖尾和刺客卷轴、墨点着色后，重跑包含 PROJECTILE_DEFS、resolveProjectileDef、VfxController、HERO_PORTRAIT_CAMERA 或 decorateSkillIcons 的测试，183 通过、0 失败、7 跳过。
- 另指定本机 Playwright 和 Chromium，以下 53 项全部通过，无跳过。覆盖五位英雄在 WebGL2 和 Canvas2D 的技能场景、HUD 反馈、小地图和语音。未补跑首轮跳过的其他浏览器及 Blender 用例。

```sh
export PLAYWRIGHT_MODULE="$HOME/tools/gate-r17/node_modules"
export CHROMIUM_PATH="$HOME/tools/gate-r17/chrome-linux64/chrome"
node --test --test-concurrency=1 tests/skill-vfx-{chengyaojin,fanwang,jingke-liguang}.test.mjs tests/hud-feedback-r138.test.mjs tests/minimap-system.test.mjs tests/audio-announce-tts.test.mjs
```

## 二轮 · 萌宠技能与击杀播报

基于 `b22acd2`，修改 `dist/vfx.js`、`dist/render3d.js`、`dist/hud.js`、`dist/audio.js`。小地图沿用首轮图标。

- WebGL 技能在选定的粒子组中每三个取一个换成角色图案。坦克用奶蓝泡泡，射手用青碧泡泡配柠檬黄，战士用蜜金星，刺客用紫星配深色墨迹，法师用莓粉心。保留阵营色、危险预警和瞄准提示。
- 图集第 22 格拆为四个子格，草叶和三个新图案共用原纹理。草叶单图分辨率从 204 × 204 变为 102 × 102。图集仍为 1024 × 1024，复用已有粒子的轨迹和寿命，无新增粒子或随机采样。未改性能参数。Canvas2D 沿用原绘制。
- 击杀横幅采用分色圆角徽章，首杀和拍爪配星星，助攻配爱心。英语语音更新五杀、势不可挡和超神短句。保留击杀事件、正文数据、语音调度和音量。

### 二轮验证

- Node 22 语法检查、`git diff --check` 通过。HUD 反馈与语音测试 24 项全通过。
- 用相同种子分别施放五名角色的 Q、E、R，每次按每秒 30 帧比较 90 帧。15 个技能均出现专属粒子，粒子、形状、贴花和拖尾数量逐帧与首轮一致。
- Chromium 按实际纹理坐标抽取四个子格，人工核对草叶、爱心、星星和泡泡均完整，未串图。
- 按首轮脚本范围重跑 1060 项，1038 通过、0 失败、22 跳过。修复前启动的完整浏览器套件已中止。另用 Chromium 在 640 × 360 WebGL2 场景逐个施放五名角色的一技能，记录到三种新图案的绘制调用，GL 错误码为 0，无页面错误。未测帧率变化。
