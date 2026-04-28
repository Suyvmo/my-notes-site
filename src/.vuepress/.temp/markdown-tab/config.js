import { CodeTabs } from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+plugin-markdown-tab@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+no_be9069e8ce1966cc273bd46a62be30e6/node_modules/@vuepress/plugin-markdown-tab/dist/client/components/CodeTabs.js";
import { Tabs } from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+plugin-markdown-tab@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+no_be9069e8ce1966cc273bd46a62be30e6/node_modules/@vuepress/plugin-markdown-tab/dist/client/components/Tabs.js";

export default {
  enhance: ({ app }) => {
    app.component("CodeTabs", CodeTabs);
    app.component("Tabs", Tabs);
  },
};
