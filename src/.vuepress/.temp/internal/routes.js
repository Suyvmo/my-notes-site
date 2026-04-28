export const redirects = JSON.parse("{}")

export const routes = Object.fromEntries([
  ["/", { loader: () => import(/* webpackChunkName: "index.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/README.md"), meta: {"title":""} }],
  ["/portfolio.html", { loader: () => import(/* webpackChunkName: "portfolio.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/portfolio.md"), meta: {"title":"档案主页","icon":"house"} }],
  ["/demo/", { loader: () => import(/* webpackChunkName: "demo_index.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/demo/README.md"), meta: {"title":"主要功能与配置演示","icon":"laptop-code"} }],
  ["/demo/disable.html", { loader: () => import(/* webpackChunkName: "demo_disable.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/demo/disable.md"), meta: {"title":"布局与功能禁用","icon":"gears","order":4} }],
  ["/demo/encrypt.html", { loader: () => import(/* webpackChunkName: "demo_encrypt.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/demo/encrypt.md"), meta: {"title":"密码加密的文章","icon":"lock"} }],
  ["/demo/layout.html", { loader: () => import(/* webpackChunkName: "demo_layout.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/demo/layout.md"), meta: {"title":"布局","icon":"object-group","order":2} }],
  ["/demo/markdown.html", { loader: () => import(/* webpackChunkName: "demo_markdown.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/demo/markdown.md"), meta: {"title":"Markdown 展示","icon":"fa6-brands:markdown","order":2} }],
  ["/demo/page.html", { loader: () => import(/* webpackChunkName: "demo_page.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/demo/page.md"), meta: {"title":"页面配置","icon":"file","order":3} }],
  ["/guide/", { loader: () => import(/* webpackChunkName: "guide_index.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/guide/README.md"), meta: {"title":"指南","icon":"lightbulb"} }],
  ["/study-notes/", { loader: () => import(/* webpackChunkName: "study-notes_index.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/study-notes/README.md"), meta: {"title":"学习笔记"} }],
  ["/study-notes/vue-basic.html", { loader: () => import(/* webpackChunkName: "study-notes_vue-basic.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/study-notes/vue-basic.md"), meta: {"title":"Vue 基础入门"} }],
  ["/guide/bar/", { loader: () => import(/* webpackChunkName: "guide_bar_index.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/guide/bar/README.md"), meta: {"title":"Bar 功能","icon":"lightbulb"} }],
  ["/guide/bar/baz.html", { loader: () => import(/* webpackChunkName: "guide_bar_baz.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/guide/bar/baz.md"), meta: {"title":"Baz","icon":"circle-info"} }],
  ["/guide/foo/", { loader: () => import(/* webpackChunkName: "guide_foo_index.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/guide/foo/README.md"), meta: {"title":"Foo 功能","icon":"lightbulb"} }],
  ["/guide/foo/ray.html", { loader: () => import(/* webpackChunkName: "guide_foo_ray.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/guide/foo/ray.md"), meta: {"title":"Ray","icon":"circle-info"} }],
  ["/404.html", { loader: () => import(/* webpackChunkName: "404.html" */"/Users/11xiaomi/Documents_Vue/projects/my-notes/src/.vuepress/.temp/pages/404.html.vue"), meta: {"title":""} }],
]);
