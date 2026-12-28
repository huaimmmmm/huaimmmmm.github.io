# 怀民的个人空间

个人介绍、项目展示与学习记录。基于 [Astro Nano](https://github.com/markhorn-dev/astro-nano) 定制，保留原主题的 MIT 许可和作者署名。

网站地址为 <https://huaimmmmm.github.io/>。

## 修改内容

| 内容 | 文件 |
| --- | --- |
| 首页介绍 | `src/pages/index.astro` |
| 网站名称和简介 | `src/consts.ts` |
| 荔枝派 Nano 智能语音助手 | `src/content/projects/voice-assistant/index.md` |
| 智能无人配送小车 | `src/content/projects/delivery-vehicle/index.md` |
| 学习记录 | `src/content/blog/first-website/index.md` |

新建项目时，在 `src/content/projects/` 下添加一个文件夹和 `index.md`。新建文章时，使用 `src/content/blog/`。文件开头保留下面的元信息，之后写 Markdown 正文。

```md
---
title: 文章或项目标题
description: 用一句话介绍内容
date: 2026-12-28
---

这里写正文。
```

项目日期用于排序，请按自己的实际整理日期填写。项目演示和源码链接可另外添加 `demoURL`、`repoURL` 字段。

## 发布

仓库设置的 Pages 发布源应为 `GitHub Actions`。提交到 `main` 后，工作流自动安装依赖、检查代码、生成网页并发布。可以在 Actions 页面检查进度和错误。

发布源文件包括 `src/`、`public/`、`.github/workflows/deploy.yml` 和项目配置。`dist/` 与 `node_modules/` 不需要手动上传。

## 本地开发

需要 Node.js 24 和 pnpm 11.25.0。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

执行 `pnpm build` 可以检查代码并生成静态网页，`pnpm preview` 预览生成的网页。原主题的演示内容不纳入本站。
