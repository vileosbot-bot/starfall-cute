# 槽位 G · 2D 英雄回退

2D 对战英雄与 Canvas 头像函数 drawHeroPortrait 共用 dist/render.js 的 _hero。dist/display.js 只有显示设置，没有英雄绘制或配色，未改动。

以 Canvas 图元绘制五套原创造型，头像背景跟随新配色。坦克是蓝斑垂耳白犬，持肉桂卷盾。战士是卷发宝宝，持奶瓶双锤。法师是粉色莓果帽白兔，持花杖。射手是持水枪的小黄鸭。刺客是月牙帽蝠翼兔，持短刃。保留阵营色领巾、朝向翻转和移动踏步。未引入外部素材，未改英雄 ID、玩法或同步参数，战士移速保持原值。

## 验证

- npm run check 和 git diff --check 通过。
- 本机 Chromium 检查五张 160px 头像及反向移动的小尺寸模型，武器与耳朵均在画布内。character-attack-pose 的 10 项测试全部通过。
- 以下命令选中 29 个文件。改前串行基线 215 通过、1 失败。最终 212 通过、4 失败。

```sh
node --test --test-concurrency=3 $(grep -El 'HERO_STYLE|_hero\(|drawHeroPortrait|dist/(render|display)\.js' tests/*.test.mjs)
```

camera-shake.test.mjs 对 app.js 的 cameraShake 设置断言在改前已失败。新增失败来自 character-heroes22、23、24 各一项，分别硬编码旧版盾剑与琵琶、刺客与弓手、战士铁盔与斧头的配色或源码标记。与本次换装冲突，测试文件在槽位外，未修改。

## 二轮终审

**2D 英雄造型通过目检，相关测试仍有 4 项失败。** 本轮复核 ce6a28d，仅更新报告。

- 在 Chromium 中按坦克、战士、法师、射手、刺客的顺序检查五列样图。首行为 160 × 160 的 Canvas 头像，第二、三行分别为 80 × 80 的蓝方静止和红方镜像移动态采样。卷盾、双奶瓶、花杖、水枪和短刃均可辨，耳尖完整。镜像后单侧武器换边，领巾随阵营变色。坦克的盾遮住部分领巾，小尺寸下仍能看到阵营色。10 个小画布均有内容，四边像素均透明。
- 范围说明：dist/app.js 的 makeBattleCanvas2D 使用 Renderer，对战英雄由 _hero 绘制。首行直接调用 drawHeroPortrait。应用的选角插画和 HUD 头像另用 portraits.js 的 portraitSVG、portraitURL 等路径，不能据此认定界面头像已同步。此次是单体采样，未覆盖整局实战。
- npm run check、git diff --check 通过。复跑上方 29 文件命令，212 通过、4 失败、12 跳过。失败项与首轮结束时一致，分别为 cameraShake 设置和第 22、23、24 轮旧造型一致性断言。
- 本机复核材料在 ~/reports/cute-G2/，含 review.png、review.cjs 和 tests.log。复现时从仓库根目录启动本地静态服务（127.0.0.1:18769），再运行 node ~/reports/cute-G2/review.cjs。

## 三轮终审精修

在 dist/render.js 中将坦克的领巾尖和扣子向持盾侧的反方向移动，盾沿沿用领巾的相对阵营色，保留银色高光和肉桂卷盾面。其余四位英雄的绘制参数不变。

- Chromium 复查五张头像和十个 80 × 80 单体样本。坦克正向和镜像时领巾扣均完整露出，蓝方静止与红方镜像移动样本各有 20 个完全不透明的阵营主色像素。十个样本四边均透明。未覆盖整局对战。
- npm run check、git diff --check 通过。character-attack-pose 10 项全过。复跑上方 29 个文件，212 通过、4 失败、12 跳过，与二轮一致。失败仍为 cameraShake 设置及第 22 至 24 轮旧造型断言，未改槽位外文件。
- 样图、脚本和日志在 ~/reports/cute-G3/，复现方式同二轮，脚本改用该目录的 review.cjs。
