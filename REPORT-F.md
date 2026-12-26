# 槽位 F · 星陨萌宠战纪

## 二轮 · 双人文案终审

- 修正加入超时提示。双方本来就要使用同一口令，超时时应先核对口令、房间和空位。只有检测到多个房主使用同一口令时，才提示房主换口令重建，客人等新口令再加入。
- 简化版本不兼容、连接服务和选择萌宠失败的提示。保留 UI 测试精确匹配的同队选人冲突提示“这名英雄已被队友选中，请换一位。”。
- 在 [双人出战指南](docs/coop.md) 补充加入超时、口令冲突、选人时离开和对战断线的处理方式。核对 README 角色表与双人入口，无需修改。
- 对照首轮提交 `40775d3`，去除含中文的单引号字符串后，`dist/coop-game-net.js` 逐字一致。未改同步逻辑、数值或测试。大厅静态标题和开场说明仍需由 `dist/coop-game.html` 负责人更新。

- 二轮验证通过 `npm run check` 和 `git diff --check`。使用 Node.js 22.24.0、Playwright Core 和 Chromium Headless Shell 1260，按下方首轮验证的第一条测试命令运行 16 个文件，85 项全部通过，0 跳过，覆盖同口令冲突、重试、同队与 PK 选人及移动端原生全屏。

## 首轮

- README 更新游戏名、单人和双人入口说明，按英雄 ID 列出五位萌宠、定位与打法。
- 新增 [双人出战指南](docs/coop.md)，说明同队与 PK 的选人规则、口令配对和重名处理。历史档案保留原貌。
- dist/coop-game-net.js 更新对局框架标题、建房、加入、等候、寻房与重新选人提示。

## 首轮范围

脚本差异仅涉及中文字符串。未改玩法、技能、移速或同步参数，fighter 移速仍为 6.3。dist/coop-game-codec.js 的旧名字属于快照编码字典，保留原值。双人大厅静态标题及开场说明位于槽位外的 dist/coop-game.html，仍为旧版。

## 首轮验证

- npm run check 和 git diff --check 通过。
- 对照 HEAD 去除含中文的单引号字符串后，联机脚本逐字一致。核对 README 中五个 ID 与新名字的对应关系通过。
- 使用本机 Chrome 实测建房和加入入口，确认两条提示显示正确。
- Node.js 22.24.0，使用本机 Playwright Core。直接引用 coop-game-net 的 4 个测试文件单独运行，16 项通过。
- 扩展检查使用下列命令。Chrome for Testing 159 下共 16 个文件、85 项，84 项通过，0 跳过。唯一失败项在房主首次进入原生全屏时超时（tests/coop-game-ui.test.mjs 第 202 行），同浏览器单跑也超时。将 CHROMIUM_PATH 指向本机 Chromium Headless Shell 1260 后按第二条命令单跑通过，覆盖双方大厅、选人、对战。未调整断言和超时设置。

```sh
node --test --test-concurrency=1 $(grep -lE 'coop-game|README.md|docs/' tests/*.test.mjs)
node --test --test-name-pattern='mobile formal lobby' tests/coop-game-ui.test.mjs
```
