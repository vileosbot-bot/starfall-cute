# 槽位 F · 星陨萌宠战纪

- README 更新游戏名、单人和双人入口说明，按英雄 ID 列出五位萌宠、定位与打法。
- 新增 [双人出战指南](docs/coop.md)，说明同队与 PK 的选人规则、口令配对和重名处理。历史档案保留原貌。
- dist/coop-game-net.js 更新对局框架标题、建房、加入、等候、寻房与重新选人提示。

## 范围

脚本差异仅涉及中文字符串。未改玩法、技能、移速或同步参数，fighter 移速仍为 6.3。dist/coop-game-codec.js 的旧名字属于快照编码字典，保留原值。双人大厅静态标题及开场说明位于槽位外的 dist/coop-game.html，仍为旧版。

## 验证

- npm run check 和 git diff --check 通过。
- 对照 HEAD 去除含中文的单引号字符串后，联机脚本逐字一致。核对 README 中五个 ID 与新名字的对应关系通过。
- 使用本机 Chrome 实测建房和加入入口，确认两条提示显示正确。
- Node.js 22.24.0，使用本机 Playwright Core。直接引用 coop-game-net 的 4 个测试文件单独运行，16 项通过。
- 扩展检查使用下列命令。Chrome for Testing 159 下共 16 个文件、85 项，84 项通过，0 跳过。唯一失败项在房主首次进入原生全屏时超时（tests/coop-game-ui.test.mjs 第 202 行），同浏览器单跑也超时。将 CHROMIUM_PATH 指向本机 Chromium Headless Shell 1260 后按第二条命令单跑通过，覆盖双方大厅、选人、对战。未调整断言和超时设置。

```sh
node --test --test-concurrency=1 $(grep -lE 'coop-game|README.md|docs/' tests/*.test.mjs)
node --test --test-name-pattern='mobile formal lobby' tests/coop-game-ui.test.mjs
```
