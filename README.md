# oral carnet · 口语练习本

法语和英语的口语练习网站，有三个模块：

- **表达**：放入素材 → AI 提问引导 → 整理成自己的复述稿 → 保存
- **模拟**：面试、答辩、回顾重答，计时作答并追问
- **练习**：按句子 → 段落 → 全文来练：跟读、填词、遮盖、排序、问答、4-3-2 计时复述

整个网站是一个静态网页，没有服务器。每个人用自己的 AI API Key，数据存在自己的浏览器里。

---

## 一、发布到 GitHub Pages（只需要做一次）

1. 注册并登录 GitHub：https://github.com
2. 右上角 **+ → New repository**
   - Repository name 填 `oral-carnet`（或者别的英文名）
   - 选 **Public**
   - 点 **Create repository**
3. 在新仓库页面点 **uploading an existing file**，把这个文件夹里的**所有内容**拖进去：
   - `index.html`
   - `fonts` 文件夹（整个拖进去）
   - `.nojekyll`（这个文件名以点开头，在电脑上可能是隐藏的，看不到也没关系，不传也能用）
   - `README.md`、`worker.js`（可选）
   
   然后点 **Commit changes**
4. 打开仓库的 **Settings → Pages**
   - Source 选 **Deploy from a branch**
   - Branch 选 **main**，文件夹选 **/ (root)**，点 **Save**
5. 等 1–2 分钟，刷新这个页面，上方会出现网址：
   `https://你的用户名.github.io/oral-carnet/`

以后要更新网站，只要在仓库里重新上传 `index.html` 就可以。

---

## 二、每个使用者要做的设置

第一次打开网站会直接进入「设置」：

1. 选服务商。默认是 **智谱 GLM（免费模型）**
2. 打开设置页里的链接，注册智谱开放平台，创建一个 API Key，复制回来粘贴
3. 点 **测试连接**，看到「连接成功 ✓」就可以用了

说明：
- **API Key 只存在你自己的浏览器里**，不会出现在 GitHub 上，也不会发给其他人。不要把自己的 Key 发给别人用。
- 免费模型有调用次数限制。用得多的话，可以在设置里换成 DeepSeek 之类的付费模型（很便宜，需要充值）。
- 免费模型比 Claude 弱一些，AI 的提问和反馈可能没那么细致。偶尔回答格式出错，重新点一次就可以。

---

## 三、可能遇到的问题

**1. 国内打不开 github.io**
GitHub Pages 在国内有时候很慢或者打不开，和网络有关。如果朋友打不开，可以把整个文件夹打包发给对方，对方用电脑浏览器直接双击打开 `index.html`，功能一样能用。

**2. 测试连接时提示「连不上 AI 服务」**
有些 AI 服务不允许网页直接调用（浏览器会报 CORS 错误）。这时候需要一个“中转”：
1. 注册 Cloudflare（免费）：https://dash.cloudflare.com
2. 进入 **Workers & Pages → Create → Create Worker**，随便起个名字，点 Deploy
3. 点 **Edit code**，把 `worker.js` 的全部内容粘贴进去覆盖，点 Deploy
4. 复制这个 Worker 的网址（类似 `https://xxx.你的名字.workers.dev`），填到网站设置里的「中转地址」

注意：`workers.dev` 在国内也可能访问不稳定。

**3. 语音输入按钮不出现**
网页的语音识别只有部分浏览器支持（电脑上的 Chrome、iPhone 上的 Safari 比较好）。不支持的时候，直接点输入框，用手机键盘自带的语音输入说就可以，跟读对比照样能用。

**4. 换手机或换浏览器后数据没了**
数据只存在当前浏览器里。换设备之前，在「设置 → 数据」里导出备份，到新设备上再导入。

---

## 文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 整个网站 |
| `fonts/` | 网站用的英文字体（中文用系统字体） |
| `.nojekyll` | 告诉 GitHub Pages 直接发布，不做额外处理 |
| `worker.js` | 可选的 Cloudflare 中转代码 |
