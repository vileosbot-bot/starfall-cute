# 星陨萌宠版 Cloudflare Pages 手动发布

使用 Direct Upload 项目 `starfall-cute`，生产分支设为 `main`。发布前检出已合并萌宠改动、通过测试的提交。以下两种上传方式任选一种。

## 本地构建和上传

在干净的仓库根目录使用 Node.js 24，确保 `pages-dist/` 没有旧文件。构建脚本会保留目录中已有的其他文件。

```bash
npm install --no-save --package-lock=false esbuild@0.28.2
npm run check
node scripts/build-pages.mjs . pages-dist
node scripts/verify-bundle.mjs pages-dist/index.html --expected-commit "$(git rev-parse HEAD)"
```

确认校验输出 `"ok": true`。上传整个 **`pages-dist/`**，根层应有 `index.html`、`version.json`、`coop.html`、`coop-game.html` 和双人模式依赖。单独运行 `build-single.mjs` 只生成单人首页和版本文件，缺少双人页面。

登录 Cloudflare，核对账号。首次创建项目时执行第二条命令，已有项目跳过。

```bash
npx wrangler@4 login
npx wrangler@4 pages project create starfall-cute --production-branch=main
```

确认项目名后执行生产上传。这里的 `main` 是 Pages 的发布目标，上传内容来自本地构建目录。

```bash
npx wrangler@4 pages deploy pages-dist --project-name=starfall-cute --branch=main
```

## 通过 GitHub Actions 手动上传

先创建上述项目。仓库 Actions Secrets 需配置 `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN`（目标账号的 Cloudflare Pages 编辑权限）。本地 Wrangler 登录上传无需配置仓库 Secrets。

默认分支包含工作流后，在 Actions 中选择 **Deploy starfall-cute to Cloudflare Pages**，点击 **Run workflow**，选择待发布的可信分支，保留回滚选项默认值。工作流会构建所选提交并发布到生产环境。推送和测试完成都不会触发发布。

## 验收

核对 Pages 分配的生产域名。工作流和浏览器校验默认使用 `https://starfall-cute.pages.dev/`，若域名带后缀，在运行工作流前同步更新 `.github/workflows/deploy.yml` 和 `scripts/verify-live.mjs` 中的域名。

打开生产站的 `/version.json`，比对本次构建的 `buildId`。检查首页萌宠头像和模型，点击“双人模式”确认可进入建房页，并单独访问 `/coop.html` 检查另一入口。
