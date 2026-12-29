# 怀民的个人空间

个人介绍、代表项目和平台入口。基于 [Astro Nano](https://github.com/markhorn-dev/astro-nano) 定制，保留原主题的 MIT 许可和作者署名。

网站地址为 <https://huaimmmmm.github.io/>。

## 日常维护

学习记录统一在 [CSDN](https://blog.csdn.net/shuaib12138?type=blog) 发布，项目源码在 GitHub 维护。本站无需重复发布文章。

| 想修改的内容 | 文件 |
| --- | --- |
| 首页个人介绍 | src/pages/index.astro |
| CSDN 和 GitHub 主页地址 | src/consts.ts 中的 PROFILE |
| 代表项目的名称和简介 | src/content/projects/ 下各项目的 index.md |
| 项目源码入口 | 在项目开头的信息区添加或修改 repoURL |
| 网站名称 | src/consts.ts 中的 SITE.NAME |

项目卡片会直接打开 repoURL 对应的仓库。没有填写仓库地址时展示简介和“仓库链接待补充”。

荔枝派 Nano 语音助手有了公开仓库之后，在 src/content/projects/voice-assistant/index.md 顶部第二个 --- 之前添加一行 repoURL 和真实地址即可。

## 发布

保存修改后，在 VS Code 中暂存要上传的文件、提交并推送到 main。GitHub Actions 会自动构建、发布。完成后刷新网站检查结果。

旧版 HTML、博客正文、文章详情页和 RSS 生成文件已移除。旧文章地址会转到 CSDN，旧项目地址会回到首页项目区。项目名称、简介与源码链接仍从 src/content/projects/ 读取。

## 本地预览

使用 Node.js 24 和 pnpm 11.25.0。
依次运行 pnpm install --frozen-lockfile 和 pnpm dev。
运行 pnpm build 检查代码并生成网页，pnpm preview 预览生成结果。
