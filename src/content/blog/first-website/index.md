---
title: 第一次部署个人网站，我理清了哪些事？
description: 从 Nginx 欢迎页到 GitHub Pages，弄清网页存在哪里、更新哪一份。
date: 2026-12-24
---

第一次看到浏览器里的 “Welcome to nginx!” 时，我有个疑问。网页到底在哪台电脑上？后来把网站也放到了 GitHub Pages，这个问题就有了两个答案。

## 我在 Windows 敲命令，文件存在哪里

用 MobaXterm 通过 SSH 连上云服务器后，终端里的命令就交给远程 Ubuntu 执行了。在那台机器上安装 Nginx 后，默认网页目录是 `/var/www/html/`，里面有一个 `index.nginx-debian.html`，这就是最初的欢迎页。

## 先在服务器上检查

```sh
systemctl status nginx --no-pager
curl -I http://127.0.0.1/
```

第一条命令显示 `active (running)`，说明服务在运行。第二条返回 `200 OK`，说明服务器能访问自己提供的网页。这里的 `127.0.0.1` 指向执行命令的那台机器。

从自己的电脑访问，还需要让请求通过云安全组和系统防火墙。SSH 登录用的 22 端口和 HTTP 用的 80 端口各管一件事。

## 从欢迎页到自己的首页

把自己的 `index.html` 放进网页目录后，刷新浏览器，欢迎页就换成了个人介绍。这次只改了静态文件，没有改 Nginx 配置，也就不用重启服务。

## 换成 GitHub Pages 后，更新哪一份

后来，把 HTML、样式和图片上传到 GitHub 仓库，设置从 `main` 分支根目录发布。访问 [我的 GitHub Pages 首页](https://huaimmmmm.github.io/)，看到的是 GitHub 发布的那一份。

本地电脑、云服务器和 GitHub 各有一份文件，彼此不会自动同步。要更新这个网址，就需要把修改提交到 GitHub。即使云服务器到期，也不会连带删除 GitHub 上的静态网页。

## 接下来用 Markdown 管理内容

现在试用的 Astro Nano 把文章和项目分别放在内容文件夹里。添加一篇 Markdown，构建网站时就会生成对应的页面和列表入口，省去逐个修改 HTML 链接的步骤。

参考资料包括 [Ubuntu 的 Nginx 安装说明](https://ubuntu.com/server/docs/how-to/web-services/install-nginx/)、[GitHub Pages 发布源配置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)，以及 [Astro Nano 源码](https://github.com/markhorn-dev/astro-nano)。
