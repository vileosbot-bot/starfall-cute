# 槽位 B · 五英雄头像

仅修改 dist/portraits.js。用内联 SVG 重绘五套原创造型，同步 PORTRAIT_CAST 的显示名和配色。大耳狗戴飞行镜、持肉桂卷盾，小元宝举奶瓶双锤，美乐蒂穿粉头巾、持花杖，小黄鸭戴遮阳帽、持水枪，库洛米配黑头巾、粉骷髅侧扣和短刃。保留英雄 ID、导出接口、缓存、头像边框与 viewBox 0 0 320 420。无外部素材，未改玩法、移速、技能、同步参数或雷达评分。

## 验证

- npm run check 和 git diff --check 通过。
- 本地 Node 断言五个 ID、两种输出的名字、viewBox、渐变引用和 URL 缓存通过。用 librsvg 渲染检查全幅和方形裁切，调整了耳尖与发梢。
- 运行 `node --test $(grep -l 'portraits\.js' tests/*.test.mjs)`。修改前 34/34，修改后 30/34。验收未全绿，按范围限制未修改其他槽位或测试。

## 集成时需同步

- tests/portraits-radar.test.mjs 第 23、298 行分别用 sim.js 中的旧名匹配头像 aria-label 和雷达比较选项。需合入新英雄名后复测。
- tests/character-heroes24.test.mjs 第 230 行起要求原 3D 配色和旧武器、服饰标记。需同步萌宠配色和部件断言。
- tests/r304-gaps.test.mjs 第 106 行要求旧战斧的结构及平移值。奶瓶双锤使用 bottle-hammer 分组，需更新该断言。
