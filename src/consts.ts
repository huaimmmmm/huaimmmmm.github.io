import type { Site, Metadata, Socials } from "@types";
export const SITE: Site = {
  NAME: "怀民的个人空间",
  EMAIL: "",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 0,
  NUM_PROJECTS_ON_HOMEPAGE: 2,
};
export const HOME: Metadata = {
  TITLE: "首页",
  DESCRIPTION: "怀民的个人空间，分享嵌入式 Linux、边缘 AI 项目和学习记录。",
};
export const BLOG: Metadata = {
  TITLE: "学习记录",
  DESCRIPTION: "记下实践中的问题、尝试和收获。",
};
export const WORK: Metadata = { TITLE: "经历", DESCRIPTION: "" };
export const PROJECTS: Metadata = {
  TITLE: "项目展示",
  DESCRIPTION: "荔枝派 Nano 智能语音助手和智能无人配送小车。",
};
export const SOCIALS: Socials = [
  { NAME: "GitHub", HREF: "https://github.com/huaimmmmm" },
];

export const PROFILE = {
  GITHUB_URL: "https://github.com/huaimmmmm",
  CSDN_URL: "https://blog.csdn.net/shuaib12138?type=blog",
};
