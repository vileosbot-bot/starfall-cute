# K 槽集成回归

分支 `cute-K`，合入 A–I 后的起点为 `a8dfbf6`。运行时代码仅调整 `dist/hud.css` 的横屏断点及 `dist/render3d.js` 的离屏头像镜头，未修改模拟逻辑、角色数值或技能参数。

## 修复记录

- `6df4c57` 用双袖和角色专属部位的着色顶点分布验证阵营色。保留逐顶点对比，检查蓝红双方的主色一致。
- `0da162c` 将 r304-gaps 中遗留的斧头 SVG 检查改为小元宝的双奶瓶和头像标签。
- `9fe479f`、`77d579e`、`3b41b92` 检查大耳狗的焦糖耳和卷盾、小元宝的头带与双奶瓶、美乐蒂的粉头巾和花杖、小黄鸭的橙喙和水枪、库洛米的头巾和双刃。直接读取模型关节的顶点颜色，保留原有比例、动作、舞台和相机检查。底层动作接口沿用原有字段。
- `c8a141e` 对照模拟和头像的五个角色名，调用 2D 绘制函数检查实际填充和描边。
- `117ac91`、`36bec78` 修复 960×540 战绩栏与比分栏重叠。已有紧凑横屏布局的上限由 920px 扩至 1024px，同步检查补刀数、战绩和布局。
- 2455c66 旧头像取景会把五宠放大到卡片只剩半张脸。调整五个离屏镜头的距离和中心点，保持视角、姿势、战场相机和舞台不变。复核选人截图，五张卡片均能辨认脸部，窄卡仍会裁切部分耳朵和道具。
- 视觉回归改查紫色星空、粉色高光、圆体字体和粉色技能边框。选人截图等待五张 192px 的 3D 头像加载完成。保留像素差阈值和战斗数值断言，比分与战绩栏直接检查边界是否分离。

## 复现环境

Node v22.24.0。浏览器通过本机 Playwright 和 Chromium 启动，使用 SwiftShader。正式截图使用 CI 同款 `fonts-noto-cjk` 和 `fonts-noto-core`，本机将字体包临时解压后通过 Fontconfig 加载，未增加项目依赖。

```sh
export PATH="$HOME/tools/gate-r17/node_modules/node/bin:$PATH"
npm run check
node --test --test-concurrency=4 tests/*.test.mjs
export PLAYWRIGHT_MODULE="$HOME/tools/gate-r17/node_modules"
export CHROMIUM_PATH="$HOME/tools/gate-r17/chrome-linux64/chrome"
node --test tests/{character*,sim,portraits*,pet-render,r304-gaps,r259-gaps}.test.mjs
node --test tests/visual.test.mjs
```

## 验证结果

- `npm run check` 通过。全量 2084 项，2020 通过，64 跳过，0 失败。全量命令未设置浏览器环境变量，以下是另外启用浏览器的结果，数量有重叠。
- 角色、模拟、头像、2D 绘制、r259 和 r304 共 144 项全部通过，无跳过。
- `77fd11a` 更新五张基线后关闭 `UPDATE_VISUAL` 重测。标题平均差 0.002，选人、出生点、河道和死亡画面平均差 0。五张图的超阈值像素比例均为 0.00%。
- 视觉测试按名称分组运行。选人、首页、击杀栏布局和助攻头像共 4 项通过。两项设置测试单独复跑通过。设置与播报复跑使用 Chromium 参数 `--disable-accelerated-2d-canvas`。
- c859174 播报布局检查在持续期和退场期各多推进 16ms，验证旧节点已移除。保留独立的毫秒边界检查。首次出现团灭残留，另一次并发测试出现胜利结算遮挡，分组复测通过。视觉共 8 项均有通过记录，未验证高并发下的时序稳定性。
