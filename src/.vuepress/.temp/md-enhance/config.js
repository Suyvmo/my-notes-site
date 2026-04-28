import CodeDemo from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/vuepress-plugin-md-enhance@2.0.0-rc.106_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@_bfb408923d58a9299ced975b20881f61/node_modules/vuepress-plugin-md-enhance/dist/client/components/CodeDemo.js";
import MdDemo from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/vuepress-plugin-md-enhance@2.0.0-rc.106_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@_bfb408923d58a9299ced975b20881f61/node_modules/vuepress-plugin-md-enhance/dist/client/components/MdDemo.js";

export default {
  enhance: ({ app }) => {
    app.component("CodeDemo", CodeDemo);
    app.component("MdDemo", MdDemo);
  },
};
