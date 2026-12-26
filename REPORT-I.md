# 槽位 I 部署准备

- `.github/workflows/deploy.yml` 仅保留 `workflow_dispatch`，检出所选 SHA，上传到 `starfall-cute` 的生产分支 `main`。保留原有打包、线上校验和回滚授权检查。
- 工作流和 `scripts/verify-live.mjs` 的目标域名统一为 `starfall-cute.pages.dev`。实际域名待创建项目后核对。
- `DEPLOY-CUTE.md` 记录 Direct Upload、手动工作流、产物目录和验收步骤。未修改打包逻辑、dist 或游戏参数。

## 本地验证

- `npm run check`、`node --check scripts/verify-live.mjs`、`git diff --check` 通过。用 PyYAML 解析工作流，断言唯一事件为手动触发，上传命令指向目标项目和生产分支。
- `node --test tests/pages-coop-build.test.mjs tests/melee-minion.test.mjs` 通过 10/10。
- 在临时本地克隆中用 esbuild 0.28.2 运行 `node scripts/build-pages.mjs . <输出目录>`，分别构建基线 5076c09 和叠加 A 8f10ddd、B ac5f9fe、F 40775d3、G ce6a28d、H ef7d7e2 的样包。系统 Node 18 不支持校验器所用的子进程参数，改用工作流指定的 Node 24 后，两包均通过 `scripts/verify-bundle.mjs`。
- 按 build-single 的相同参数生成 esbuild metafile，确认 models3d、portraits、render、cloth3d、defense-tower-render 均有代码输出，完整 JS 与内联内容逐字节匹配。用 cmp 确认 coop-game-net.js 由 build-pages 原样复制到上传目录。
- 验证时 C、D、E 分支仍在基线。样包仅用于测试，合并后应按部署文档重新构建。未上传、未运行线上浏览器验收。
