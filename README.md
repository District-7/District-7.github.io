# 上条当麻的非日常记录 · District 7

**个人技术博客** —— 用上条当麻作为视觉与叙述外壳，内容聚焦前端、工程化、工具链与调试复盘。

- 线上站点：<https://district-7.github.io/>
- 部署仓库（公开）：<https://github.com/District-7/District-7.github.io>
- 源码仓库（私有）：`Malus-risus/District7.github.io`

## 仓库结构

采用「私有源码 + 公开部署」两层结构：

| 仓库 | 可见性 | 用途 |
| --- | --- | --- |
| `Malus-risus/District7.github.io` | Private | 源码、草稿与历史记录 |
| `District-7/District-7.github.io` | Public | GitHub Pages 实际部署内容 |

公开部署仓库只包含可运行的静态站点文件，因此 HTML/CSS/JS 本身仍可被访问；私有源码仓库隐藏的是仓库入口、提交历史与草稿。

## 关于域名

GitHub Pages 的组织站点域名由组织名决定，`District-7` 对应的地址是 <https://district-7.github.io/>。无连字符的 `District7.github.io` 属于其他已存在的 GitHub 账号，无法通过本组织获得；如需无连字符地址，只能绑定自定义域名。

## 内容

- **首页**：幻想殺し主题 Hero、每日不幸计数器、技术博客档案
- **技术记事**：5 篇示例文章（Canvas 性能、GitHub Pages、暗色主题、git 事故复盘、调试方法），支持按标签筛选，弹层阅读
- **关于**：博客定位与技术方向
- **细节**：昼夜主题切换、打字机台词、Canvas 电光粒子、滚动渐入、代码块排版

## 本地预览

直接用浏览器打开 `index.html`，或启动任意静态服务器：

```bash
python -m http.server 8080
```

然后访问 <http://localhost:8080> 。

## 结构

```
.
├── index.html
├── 404.html
├── .nojekyll
├── README.md
├── style.css
└── main.js
```

## 发布

修改源码后，将 `index.html`、`style.css`、`main.js`、`404.html`、`.nojekyll` 同步到本仓库的 `main` 分支，GitHub Pages 会自动重新构建。

## 说明

本站为《魔法禁书目录》同人主题博客，与原作及官方无关。文章为示例性技术随笔，可按自己的经验继续补充。

> 「この不幸は、誰かの幸せのために。」
