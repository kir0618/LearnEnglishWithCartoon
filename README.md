# 儿童英语动画刷片路线

这是一个给家里人分享的静态网页项目。目标不是做题、背单词或上课，而是让孩子每天看 10 分钟英文动画，通过长期、低压力、重复输入，慢慢熟悉英语声音和故事。

项目使用纯 HTML、CSS、JavaScript，不需要服务器，不需要安装复杂依赖。

## 本地预览

直接双击打开 `index.html` 即可。

如果浏览器安全限制导致复制按钮不好用，可以部署到 GitHub Pages 后再使用；网页本身不依赖服务器。

## GitHub Pages 部署步骤

1. 新建 GitHub 仓库，例如 `LearnEnglishWithCartoon`。
2. 上传这 4 个文件：
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. 打开仓库页面，进入 `Settings`。
4. 在左侧找到 `Pages`。
5. `Source` 选择 `Deploy from branch`。
6. `Branch` 选择 `main`，`folder` 选择 `/root`。
7. 点击保存，等待 GitHub Pages 链接生成。

生成后的地址通常类似：

```text
https://你的用户名.github.io/LearnEnglishWithCartoon/
```

如果希望中国大陆亲友访问更稳，可以把同一个 GitHub 仓库再连接到 Cloudflare Pages。这个项目是纯静态网页，不需要额外改代码。

## 后续如何替换封面图

当前页面已经给主要动画填了 B 站页面里的远程封面图，不会把图片存到这个项目里。少数搜索备用资源没有固定封面，会继续显示占位封面。

要替换封面，打开 `script.js`，找到对应动画的数据，把 `cover` 从空字符串改成图片地址：

```js
cover: "https://example.com/cover.jpg",
```

如果图片放在项目本地，也可以新建一个 `images` 文件夹，然后写成本地路径：

```js
cover: "images/hey-duggee.jpg",
```

## 后续如何新增动画资源

打开 `script.js`，在 `ROUTE_SECTIONS` 里找到合适的年龄段，把一部动画按下面结构加入 `cartoons` 数组：

```js
{
  id: "unique-cartoon-id",
  name: "中文名",
  englishName: "English Name",
  age: "适合年龄",
  cover: "",
  reason: "推荐理由",
  order: ["第一季", "第二季"],
  links: [
    { label: "看第一季", url: "https://www.bilibili.com/..." }
  ],
  duration: "约 2 个月，每天 10 分钟。",
  remark: "可选备注"
}
```

注意：

- `id` 必须唯一，不能和其他动画重复。
- 外链会自动新窗口打开。
- 如果暂时没有固定资源，可以让 `links` 保持空数组。
