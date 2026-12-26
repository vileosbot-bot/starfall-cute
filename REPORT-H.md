# H 槽位 · 防御塔与布料粉彩配色

- `dist/defense-tower-render.js` 在网格上传前为塔身加入淡紫和奶油色，为蓝红阵营加入天蓝和玫粉。近景塔、远景塔座和程序化网格使用同一配色规则。复制顶点数据后再着色，保留共享资产原色。无塔资产时沿用原渲染器的回退路径。
- `dist/cloth3d.js` 在绑定时只为布料范围内的布料材质混色。坦克用浅蓝，战士用蜜桃色，法师用粉色，射手用奶黄，刺客用淡紫。暗部降低混色比例，保留披风褶皱与围巾末端的深色。重叠范围只着色一次。
- 两处仅调整 RGB，保留阵营通道、几何结构、物理参数、玩法及同步数值。

## 本地验证

使用本机 Node 22.24.0。默认 Node 18 缺少部分测试使用的 registerHooks。

```bash
export PATH="$HOME/tools/gate-r17/node_modules/node/bin:$PATH"
export PLAYWRIGHT_MODULE="$HOME/tools/gate-r17/node_modules"
export CHROMIUM_PATH="$HOME/tools/gate-r17/chrome-linux64/chrome"
npm run check
node --test $(grep -ilE 'cloth|cape[012]|defense.tower|towerBase' tests/*.test.mjs)
```

- 语法检查通过。另用 Node 对照修改前后的五个英雄模型，所有分组的顶点数据长度、非 RGB 分量和布料权重均一致，五个英雄均有 RGB 变化。
- 17 个相关测试文件共 111 项，110 项通过，0 项失败。三项 WebGL 浏览器测试均通过。未找到 Blender 可执行文件，跳过一项可选的资产重建测试。
