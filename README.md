# nichijoucc

以动画《日常》为主题的静态场景网站。首页画面由独立图层组成，后续可以逐层替换素材或接入 Live2D / 动画。

图片素材统一存放在 Cloudflare R2 图床，地址前缀为 `https://img.nichijou.cn/nichijoucc/`，引用关系集中维护在 `src/config/assets.ts`。

## 开发

```sh
npm install
npm run dev
```

默认地址：`http://localhost:5173/`

生产构建与本地预览：

```sh
npm run build
npm run preview
```

## 页面与路由

- `/` 首页：教室窗边分层场景
- `/blog` 博客：日常手记列表
- `/about` 关于：站点介绍
- `/blogs/*.html` 博客详情：静态 HTML 页面

导航在桌面端显示图标 + 文字，窄屏只显示图标，点击切换路由，保持选中态和悬浮反馈。

## 新增博客

1. 在 `public/blogs/` 目录中复制 `_template.html`，重命名为新的 HTML 文件名。
2. 修改该 HTML 中的标题、日期、标签、摘要和正文。
3. 在 `src/content/blogList.ts` 的 `blogList` 数组中添加对应条目，`file` 填写新 HTML 文件名。

所有博客 HTML 都集中在 `public/blogs/` 目录，构建时会原样复制到 `dist/blogs/`。

## 目录结构

```text
src/
  App.tsx                路由配置
  main.tsx               应用入口
  components/
    SceneStage.tsx        首页场景分层
    SiteHeader.tsx        品牌标识 + 导航容器
    SiteNav.tsx           首页 / 博客 / 关于 导航
    NavIcons.tsx          导航 SVG 图标
    SiteFooter.tsx        底部栏
  config/
    assets.ts             远程图片素材 URL 映射
  content/
    blogList.ts          博客列表（新增博客时修改这里）
  pages/
    HomePage.tsx          首页
    BlogPage.tsx          博客页
    AboutPage.tsx         关于页
  styles/
    base.css              全局变量、导航、底栏
    scene.css             首页场景图层与标题
    pages.css             博客 / 关于页面样式
public/
  blogs/                 所有博客 HTML 与详情页共享样式
    post.css             博客详情页共享样式
    _template.html       新博客 HTML 模板
    ai-learn-new-field.html
    claude-money-2027.html
    ai-smarter-than-you.html
```

## 首页图层顺序

从后到前依次为：`outside` 窗外校园 → `classroom-window-wall` 窗框墙面 → `character-mai` 窗边看书的麻衣 → `character-blue-desk` 蓝发角色与课桌、`character-brown-desk` 棕发角色与课桌 → `character-cat` 右下黑猫 → `character-main` 左侧前景人物 → 标题、导航与底栏。

左侧黑发角色固定在最前景，缩窄视口时也不会被中景人物遮挡。
