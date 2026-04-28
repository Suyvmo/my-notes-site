import { hopeTheme } from "vuepress-theme-hope";

export default hopeTheme({
  // 作者信息
  author: {
    name: "罗旭",
  },

  // 暗黑模式开关
  darkmode: "switch",

  // 文章页面显示的信息
  pageInfo: ["Author", "Date", "Category", "Tag", "ReadingTime"],

  // 导航栏菜单
  navbar: [
    { text: "首页", link: "/", icon: "home" },
    { text: "学习笔记", link: "/study-notes/", icon: "book" },
    { text: "项目文档", link: "/project-docs/", icon: "code" },
  ],

  // 侧边栏：自动根据文件目录生成
  sidebar:{
    //根目录下的所有页面，自动生成侧边栏
    "/":"structure",
  } ,
});