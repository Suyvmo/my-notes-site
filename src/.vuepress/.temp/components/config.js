import { hasGlobalComponent } from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+helper@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6.0_@vu_7c7bc2b0275b3832a631fc6170b4cf0f/node_modules/@vuepress/helper/dist/client/index.js";
import Badge from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/vuepress-plugin-components@2.0.0-rc.106_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@_618086ccebe0338c590442fc2029e794/node_modules/vuepress-plugin-components/dist/client/components/Badge.js";

import "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+helper@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6.0_@vu_7c7bc2b0275b3832a631fc6170b4cf0f/node_modules/@vuepress/helper/dist/client/styles/sr-only.css";

export default {
  enhance: ({ app }) => {
    if(!hasGlobalComponent("Badge")) app.component("Badge", Badge);
    
  },
  setup: () => {

  },
  rootComponents: [

  ],
};
