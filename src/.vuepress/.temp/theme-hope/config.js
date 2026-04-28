import { Layout, NotFound, injectDarkMode, setupDarkMode, setupSidebarItems, scrollPromise } from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/vuepress-theme-hope@2.0.0-rc.106_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6.0__60fa3bd23fce419ee250e3173c7df0b6/node_modules/vuepress-theme-hope/dist/bundle/exports/base.js";

import { defineCatalogInfoGetter } from "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+plugin-catalog@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25_eb19ab60da4dd41b2064172771ee9825/node_modules/@vuepress/plugin-catalog/dist/client/index.js"
import { h } from "vue"
import { resolveComponent } from "vue"

import "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+helper@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6.0_@vu_7c7bc2b0275b3832a631fc6170b4cf0f/node_modules/@vuepress/helper/dist/client/styles/colors.css";
import "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+helper@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6.0_@vu_7c7bc2b0275b3832a631fc6170b4cf0f/node_modules/@vuepress/helper/dist/client/styles/normalize.css";
import "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/@vuepress+helper@2.0.0-rc.128_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6.0_@vu_7c7bc2b0275b3832a631fc6170b4cf0f/node_modules/@vuepress/helper/dist/client/styles/sr-only.css";
import "/Users/11xiaomi/Documents_Vue/projects/my-notes/node_modules/.pnpm/vuepress-theme-hope@2.0.0-rc.106_@vuepress+bundler-vite@2.0.0-rc.28_@types+node@25.6.0__60fa3bd23fce419ee250e3173c7df0b6/node_modules/vuepress-theme-hope/dist/client/styles/index.scss";

defineCatalogInfoGetter((meta) => {
  const title = meta.title;
  const shouldIndex = meta.index ?? true;
  const icon = meta.icon;

  return shouldIndex ? {
    title,
    content: icon ? () =>[h(resolveComponent("VPIcon"), { icon, sizing: "both" }), title] : null,
    order: meta.order,
    index: meta.index,
  } : null;
});

export default {
  enhance: ({ app, router }) => {
    const { scrollBehavior } = router.options;

    router.options.scrollBehavior = async (...args) => {
      await scrollPromise.wait();

      return scrollBehavior(...args);
    };

    // inject global properties
    injectDarkMode(app);


  },
  setup: () => {
    setupDarkMode();
    setupSidebarItems();

  },
  layouts: {
    Layout,
    NotFound,

  }
};
