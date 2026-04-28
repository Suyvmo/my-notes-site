import { hasGlobalComponent } from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+helper@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6.0_@vu_7c7bc2b0275b3832a631fc6170b4cf0f/node_modules/@vuepress/helper/dist/client/index.js";
import { useScriptTag } from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vueuse+core@14.2.1_vue@3.5.33/node_modules/@vueuse/core/dist/index.js";
import { h } from "vue";
import { VPIcon } from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+plugin-icon@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6._e3b85895fdd8cdb2904b896386edc4f4/node_modules/@vuepress/plugin-icon/dist/client/index.js"

export default {
  enhance: ({ app }) => {
    if(!hasGlobalComponent("VPIcon")) {
      app.component(
        "VPIcon",
        (props) =>
          h(VPIcon, {
            type: "iconify",
            prefix: "",
            ...props,
          })
      )
    }
  },
  setup: () => {
    useScriptTag(`https://cdn.jsdelivr.net/npm/iconify-icon@2`);
  },
}
