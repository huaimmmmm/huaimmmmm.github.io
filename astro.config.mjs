import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://huaimmmmm.github.io",
  redirects: {
    "/notes": "/blog/",
    "/notes/first-website": "/blog/first-website/",
    "/projects/personal-site": "/blog/first-website/",
  },
  integrations: [mdx(), sitemap(), tailwind()],
});
