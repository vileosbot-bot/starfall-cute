# 槽位 G · 2D 英雄回退

grep 确认绘制和头像共用 dist/render.js 的 _hero。dist/display.js 只有显示设置，没有英雄绘制或配色，未改动。

以 Canvas 图元绘制五套原创造型，头像背景跟随新配色。坦克是蓝斑垂耳白犬，持肉桂卷盾。战士是卷发宝宝，持奶瓶双锤。法师是粉色莓果帽白兔，持花杖。射手是持水枪的小黄鸭。刺客是月牙帽蝠翼兔，持短刃。保留阵营色领巾、朝向翻转和移动踏步。未引入外部素材，未改英雄 ID、玩法或同步参数，战士移速保持原值。

## 验证

- npm run check 和 git diff --check 通过。
- 本机 Chromium 检查五张 160px 头像及反向移动的小尺寸模型，武器与耳朵均在画布内。character-attack-pose 的 10 项测试全部通过。
- 以下命令选中 29 个文件。改前串行基线 215 通过、1 失败。最终 212 通过、4 失败。

```sh
node --test --test-concurrency=3 $(grep -El 'HERO_STYLE|_hero\(|drawHeroPortrait|dist/(render|display)\.js' tests/*.test.mjs)
```

camera-shake.test.mjs 对 app.js 的 cameraShake 设置断言在改前已失败。新增失败来自 character-heroes22、23、24 各一项，分别硬编码旧版盾剑与琵琶、刺客与弓手、战士铁盔与斧头的配色或源码标记。与本次换装冲突，测试文件在槽位外，未修改。
