# Zhongzheng Li · 个人学术主页

在线地址：<https://zhongzhengli13.github.io/>（英文直达：<https://zhongzhengli13.github.io/en/>，兼容旧链接 `?lang=en`）

基于 Jekyll 与 GitHub Pages 构建的个人学术主页与随笔站点，支持中英独立静态路由、深浅色主题、多图灯箱切换、B 站研究视频弹窗、随笔标签筛选、RSS 订阅以及按需加载的 MathJax 公式渲染。

## 目录结构

```text
.
├── index.html & en.html     # 中文与英文学术主页入口（共用 _layouts/home.html）
├── feed.xml                 # 随笔 Atom RSS 订阅源
├── 404.html                 # 自定义 404 页面
├── contents/                # 中文主页板块（en/ 为对应英文内容）
├── _journal/                # 随笔 Markdown 文章
├── _layouts/ & journal/     # 主页与随笔列表/阅读页模板
├── admin/ & services/       # Decap CMS 后台与 Cloudflare Workers GitHub OAuth 服务
├── static/
│   ├── assets/img/          # 展示图片、WebP 缩略图与 1200×630 社交预览图
│   ├── css/                 # main.css（共享配色令牌）、academic.css、journal.css、admin.css
│   └── js/                  # scripts.js、journal.js、admin.js
└── docs/                    # 随笔写作说明与首页图片来源记录
```

## 本地预览

```bash
bundle exec jekyll serve
```

在线写随笔入口为 `/admin/`，配置与本地编辑说明见 [docs/journal-writing.md](docs/journal-writing.md)。

## License

初始模板致谢 [senli1073/senli1073.github.io](https://github.com/senli1073/senli1073.github.io)（MIT License）。详见 [LICENSE](LICENSE)。
