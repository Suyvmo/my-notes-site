import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  // 这是部署到 GitHub Pages 时需要的配置
  base: "/my-notes-site/",
  
  lang: "zh-CN",
  title: "个人笔记",
  description: "个人笔记--记录学习过程中的一些知识点",

  theme,

  // 和 PWA 一起启用
  // shouldPrefetch: false,
});

