# 水水的超级外挂 · 公开框架

暗色粉蓝微光风格的创作看板：动态光球与五只水母、线状分支、正文与图片预览，以及小爱心鼠标反馈。

**本仓库仅发布框架。** 所有文稿均为合成占位，图片为矢量占位；不含个人照片、真实作品、知识库、工作资料、客户端凭据或本机插件设置。

## 本地运行

需要 Node.js 22。

```sh
npm ci
npm run verify
npm run dev
```

```sh
npm run build
```

静态产物位于 `dist/`，可部署到 GitHub Pages。

## 替换内容

- `src/neural/dream.css` 与 `theme.js`：配色与材质
- `PearlAtmosphere.jsx` 与 `HeartPointer.jsx`：细碎微光与爱心互动
- `src/data/demo.js`：图谱演示资料
- `public/data/*.json`：分类目录与占位内容

公开网站只提供静态预览；创作台草稿保存在当前浏览器。正式文稿写回 Obsidian 需要本机插件提供受限的消息桥接服务，部署版不包含任何本机路径或私人配置。发布自己的内容前请确认其可公开。

## 许可与来源

基于 [luoluo-121/neural-creator-dashboard](https://github.com/luoluo-121/neural-creator-dashboard)。保留原项目的 [LICENSE](LICENSE)、[NOTICE.md](NOTICE.md) 与第三方许可。当前沿用 **PolyForm Noncommercial 1.0.0** 及原项目声明的历史许可例外；公开源码不代表获得无限制商业使用授权。
