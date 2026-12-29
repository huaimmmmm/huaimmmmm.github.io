import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import { PROFILE } from "./src/consts.ts";

export default defineConfig({
  site: "https://huaimmmmm.github.io",
  redirects: {
    "/blog": PROFILE.CSDN_URL,
    "/blog/first-website": PROFILE.CSDN_URL,
    "/notes": PROFILE.CSDN_URL,
    "/notes/first-website": PROFILE.CSDN_URL,
    "/projects": "/#projects",
    "/projects/personal-site": "/#projects",
    "/projects/voice-assistant": "/#projects",
    "/projects/delivery-vehicle": "/#projects",
  },
  integrations: [mdx(), sitemap(), tailwind()],
});
