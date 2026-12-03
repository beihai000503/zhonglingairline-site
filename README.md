# zhonglingairline-site

钟灵（李頲）个人主页的静态站点源码。纯 HTML / CSS / 原生 JS，无构建步骤，无依赖。

- 站点：李頲 · 个人主页
- 内容：个人简介、兴趣方向（航空 / 航天 / 铁路 / 大模型 / 安卓刷机）、在编项目、联系方式
- 页脚：钟灵软件设计局

## 本地预览

直接双击 `index.html`，或起一个静态服务器：

```
python -m http.server 8080
```

## 结构

```
index.html     页面本体（含 SEO meta 与多语言初始化脚本）
styles.css     全部样式（MIUI 风格，支持浅色/深色与窄屏）
script.js      交互：导航、主题、语言切换、二维码弹窗
i18n.js        中 / 繁 / 英 / 日 四语文案表
assets/        头像、二维码、背景图
robots.txt     允许抓取
```

## 说明

- 单页站，导航用锚点，没有后端。
- 多语言靠 `data-lang` 属性 + `i18n.js` 文案表驱动，默认跟随浏览器语言。
- 部署在 Cloudflare（Pages / Workers 静态资源），修改推送到 `main` 即自动上线。
