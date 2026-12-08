// vite.config.ts
import { defineConfig } from "file:///C:/Users/user/Desktop/beBird/node_modules/vite/dist/node/index.js";
import vue from "file:///C:/Users/user/Desktop/beBird/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import vueDevTools from "file:///C:/Users/user/Desktop/beBird/node_modules/vite-plugin-vue-devtools/dist/vite.mjs";
import { VitePWA } from "file:///C:/Users/user/Desktop/beBird/node_modules/vite-plugin-pwa/dist/index.js";
import AutoImport from "file:///C:/Users/user/Desktop/beBird/node_modules/unplugin-auto-import/dist/vite.js";
import eslintPlugin from "file:///C:/Users/user/Desktop/beBird/node_modules/vite-plugin-eslint/dist/index.mjs";
import Components from "file:///C:/Users/user/Desktop/beBird/node_modules/unplugin-vue-components/dist/vite.js";
import { QuasarResolver } from "file:///C:/Users/user/Desktop/beBird/node_modules/unplugin-vue-components/dist/resolvers.js";
import { quasar, transformAssetUrls } from "file:///C:/Users/user/Desktop/beBird/node_modules/@quasar/vite-plugin/src/index.js";
import { fileURLToPath, URL } from "node:url";
var __vite_injected_original_import_meta_url = "file:///C:/Users/user/Desktop/beBird/vite.config.ts";
var vitePWAOptions = {
  registerType: "autoUpdate",
  manifest: {
    name: "beBird - \u8CDE\u9CE5\u4E16\u754C\u8D70\u900F\u900F...",
    short_name: "beBird",
    description: "Today the birds, tomorrow the Human.",
    theme_color: "#6d6ae4",
    background_color: "#ffffff",
    display: "standalone",
    scope: "https://z94624.github.io/beBird/",
    // start_url：改動的話，記得改 useBackExit.ts
    start_url: "https://z94624.github.io/beBird/#/rare-birds-map",
    icons: [
      {
        src: "logo-512x512.png",
        type: "image/png",
        sizes: "512x512"
      },
      // {
      // 	src: 'logo-256x256.png',
      // 	type: 'image/png',
      // 	sizes: '256x256',
      // },
      {
        src: "logo-192x192.png",
        type: "image/png",
        sizes: "192x192"
      }
      // {
      // 	src: 'logo-168x168.png',
      // 	type: 'image/png',
      // 	sizes: '168x168',
      // },
      // {
      // 	src: 'logo-144x144.png',
      // 	type: 'image/png',
      // 	sizes: '144x144',
      // },
      // {
      // 	src: 'logo-96x96.png',
      // 	type: 'image/png',
      // 	sizes: '96x96',
      // },
      // {
      // 	src: 'logo-72x72.png',
      // 	type: 'image/png',
      // 	sizes: '72x72',
      // },
      // {
      // 	src: 'logo-48x48.png',
      // 	type: 'image/png',
      // 	sizes: '48x48',
      // },
    ]
  },
  workbox: {
    // Use a runtime cache for HTML so navigation requests are network-first.
    navigateFallback: void 0,
    skipWaiting: true,
    clientsClaim: true,
    globIgnores: ["**/*.map", "**/index.html"],
    runtimeCaching: [
      {
        urlPattern: ({ request }) => request.mode === "navigate",
        handler: "NetworkFirst",
        options: {
          cacheName: "html-cache",
          networkTimeoutSeconds: 3,
          fetchOptions: {
            cache: "no-cache"
          }
        }
      },
      {
        urlPattern: /(.*?)\.(ttf|woff|woff2)/,
        /* https://developer.chrome.com/docs/workbox/caching-strategies-overview/#cache-first-falling-back-to-network */
        handler: "CacheFirst",
        options: {
          cacheName: "font-cache"
        }
      },
      {
        urlPattern: /(.*?)\.(css)/,
        handler: "CacheFirst",
        options: {
          cacheName: "css-cache"
        }
      },
      {
        urlPattern: /(.*?)\.(png|jpe?g|svg|gif|bmp|psd|tiff|tga|eps)/,
        handler: "CacheFirst",
        options: {
          cacheName: "image-cache"
        }
      }
    ],
    swDest: "./dist/sw.js",
    globDirectory: "./dist",
    maximumFileSizeToCacheInBytes: 1024 * 1024 * 4
  }
};
var vite_config_default = defineConfig({
  base: "/beBird/",
  resolve: {
    alias: [
      { find: "@", replacement: fileURLToPath(new URL("./src", __vite_injected_original_import_meta_url)) },
      {
        find: "@assets",
        replacement: fileURLToPath(new URL("./src/assets", __vite_injected_original_import_meta_url))
      },
      { find: "@cmp", replacement: fileURLToPath(new URL("./src/cmp", __vite_injected_original_import_meta_url)) },
      {
        find: "@stores",
        replacement: fileURLToPath(new URL("./src/stores", __vite_injected_original_import_meta_url))
      },
      { find: "@use", replacement: fileURLToPath(new URL("./src/use", __vite_injected_original_import_meta_url)) }
    ]
  },
  plugins: [
    vue({
      template: { transformAssetUrls }
    }),
    vueDevTools(),
    VitePWA(vitePWAOptions),
    // @quasar/plugin-vite options list:
    // https://github.com/quasarframework/quasar/blob/dev/vite-plugin/index.d.ts
    quasar({
      sassVariables: "@/styles/quasar-variables.scss"
    }),
    AutoImport({
      // targets to transform
      include: [
        /\.[tj]sx?$/,
        // .ts, .tsx, .js, .jsx
        /\.vue$/,
        /\.vue\?vue/,
        // .vue
        /\.md$/
        // .md
      ],
      // global imports to register
      imports: [
        // presets
        "vue",
        "vue-router",
        "vuex",
        // custom
        {
          "@vueuse/core": [
            // named imports
            "useMouse",
            // import { useMouse } from '@vueuse/core',
            // alias
            ["useFetch", "useMyFetch"]
            // import { useFetch as useMyFetch } from '@vueuse/core',
          ],
          axios: [
            // default imports
            ["default", "axios"]
            // import { default as axios } from 'axios',
          ]
        },
        // example type import
        {
          from: "vue-router",
          imports: ["RouteLocationRaw"],
          type: true
        }
      ],
      // Array of strings of regexes that contains imports meant to be filtered out.
      ignore: ["useMouse", "useFetch"],
      // Enable auto import by filename for default module exports under directories
      defaultExportByFilename: false,
      // Auto import for module exports under directories
      // by default it only scan one level of modules under the directory
      dirs: [
        // './hooks',
        // './composables' // only root modules
        // './composables/**', // all nested modules
        // ...
      ],
      // Filepath to generate corresponding .d.ts file.
      // Defaults to './auto-imports.d.ts' when `typescript` is installed locally.
      // Set `false` to disable.
      dts: "./auto-imports.d.ts",
      // Array of strings of regexes that contains imports meant to be ignored during
      // the declaration file generation. You may find this useful when you need to provide
      // a custom signature for a function.
      ignoreDts: ["ignoredFunction", /^ignore_/],
      // Auto import inside Vue template
      // see https://github.com/unjs/unimport/pull/15 and https://github.com/unjs/unimport/pull/72
      vueTemplate: false,
      // Custom resolvers, compatible with `unplugin-vue-components`
      // see https://github.com/antfu/unplugin-auto-import/pull/23/
      resolvers: [
        /* ... */
      ],
      // Inject the imports at the end of other imports
      injectAtEnd: true,
      // Generate corresponding .eslintrc-auto-import.json file.
      // eslint globals Docs - https://eslint.org/docs/user-guide/configuring/language-options#specifying-globals
      eslintrc: {
        enabled: false,
        // Default `false`
        filepath: "./.eslintrc-auto-import.json",
        // Default `./.eslintrc-auto-import.json`
        globalsPropValue: true
        // Default `true`, (true | false | 'readonly' | 'readable' | 'writable' | 'writeable')
      }
    }),
    eslintPlugin({ cache: false }),
    Components({
      dirs: ["src/components"],
      // 指定components位置 預設是'src/components'
      dts: "./components.d.ts",
      // .d.ts生成位置
      resolvers: [QuasarResolver()]
      // 解析規則
    })
  ],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/breakpoints" as *; @import "@/styles/global.scss";`
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx1c2VyXFxcXERlc2t0b3BcXFxcYmVCaXJkXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx1c2VyXFxcXERlc2t0b3BcXFxcYmVCaXJkXFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy91c2VyL0Rlc2t0b3AvYmVCaXJkL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSc7XHJcbmltcG9ydCB2dWUgZnJvbSAnQHZpdGVqcy9wbHVnaW4tdnVlJztcclxuaW1wb3J0IHZ1ZURldlRvb2xzIGZyb20gJ3ZpdGUtcGx1Z2luLXZ1ZS1kZXZ0b29scyc7XHJcbmltcG9ydCB7IFZpdGVQV0EsIFZpdGVQV0FPcHRpb25zIH0gZnJvbSAndml0ZS1wbHVnaW4tcHdhJztcclxuXHJcbmltcG9ydCBBdXRvSW1wb3J0IGZyb20gJ3VucGx1Z2luLWF1dG8taW1wb3J0L3ZpdGUnO1xyXG5pbXBvcnQgZXNsaW50UGx1Z2luIGZyb20gJ3ZpdGUtcGx1Z2luLWVzbGludCc7XHJcbmltcG9ydCBDb21wb25lbnRzIGZyb20gJ3VucGx1Z2luLXZ1ZS1jb21wb25lbnRzL3ZpdGUnO1xyXG5pbXBvcnQgeyBRdWFzYXJSZXNvbHZlciB9IGZyb20gJ3VucGx1Z2luLXZ1ZS1jb21wb25lbnRzL3Jlc29sdmVycyc7XHJcblxyXG5pbXBvcnQgeyBxdWFzYXIsIHRyYW5zZm9ybUFzc2V0VXJscyB9IGZyb20gJ0BxdWFzYXIvdml0ZS1wbHVnaW4nO1xyXG5cclxuaW1wb3J0IHsgZmlsZVVSTFRvUGF0aCwgVVJMIH0gZnJvbSAnbm9kZTp1cmwnO1xyXG5cclxuY29uc3Qgdml0ZVBXQU9wdGlvbnM6IFBhcnRpYWw8Vml0ZVBXQU9wdGlvbnM+ID0ge1xyXG5cdHJlZ2lzdGVyVHlwZTogJ2F1dG9VcGRhdGUnLFxyXG5cdG1hbmlmZXN0OiB7XHJcblx0XHRuYW1lOiAnYmVCaXJkIC0gXHU4Q0RFXHU5Q0U1XHU0RTE2XHU3NTRDXHU4RDcwXHU5MDBGXHU5MDBGLi4uJyxcclxuXHRcdHNob3J0X25hbWU6ICdiZUJpcmQnLFxyXG5cdFx0ZGVzY3JpcHRpb246ICdUb2RheSB0aGUgYmlyZHMsIHRvbW9ycm93IHRoZSBIdW1hbi4nLFxyXG5cdFx0dGhlbWVfY29sb3I6ICcjNmQ2YWU0JyxcclxuXHRcdGJhY2tncm91bmRfY29sb3I6ICcjZmZmZmZmJyxcclxuXHRcdGRpc3BsYXk6ICdzdGFuZGFsb25lJyxcclxuXHRcdHNjb3BlOiAnaHR0cHM6Ly96OTQ2MjQuZ2l0aHViLmlvL2JlQmlyZC8nLFxyXG5cdFx0Ly8gc3RhcnRfdXJsXHVGRjFBXHU2NTM5XHU1MkQ1XHU3Njg0XHU4QTcxXHVGRjBDXHU4QTE4XHU1Rjk3XHU2NTM5IHVzZUJhY2tFeGl0LnRzXHJcblx0XHRzdGFydF91cmw6ICdodHRwczovL3o5NDYyNC5naXRodWIuaW8vYmVCaXJkLyMvcmFyZS1iaXJkcy1tYXAnLFxyXG5cdFx0aWNvbnM6IFtcclxuXHRcdFx0e1xyXG5cdFx0XHRcdHNyYzogJ2xvZ28tNTEyeDUxMi5wbmcnLFxyXG5cdFx0XHRcdHR5cGU6ICdpbWFnZS9wbmcnLFxyXG5cdFx0XHRcdHNpemVzOiAnNTEyeDUxMicsXHJcblx0XHRcdH0sXHJcblx0XHRcdC8vIHtcclxuXHRcdFx0Ly8gXHRzcmM6ICdsb2dvLTI1NngyNTYucG5nJyxcclxuXHRcdFx0Ly8gXHR0eXBlOiAnaW1hZ2UvcG5nJyxcclxuXHRcdFx0Ly8gXHRzaXplczogJzI1NngyNTYnLFxyXG5cdFx0XHQvLyB9LFxyXG5cdFx0XHR7XHJcblx0XHRcdFx0c3JjOiAnbG9nby0xOTJ4MTkyLnBuZycsXHJcblx0XHRcdFx0dHlwZTogJ2ltYWdlL3BuZycsXHJcblx0XHRcdFx0c2l6ZXM6ICcxOTJ4MTkyJyxcclxuXHRcdFx0fSxcclxuXHRcdFx0Ly8ge1xyXG5cdFx0XHQvLyBcdHNyYzogJ2xvZ28tMTY4eDE2OC5wbmcnLFxyXG5cdFx0XHQvLyBcdHR5cGU6ICdpbWFnZS9wbmcnLFxyXG5cdFx0XHQvLyBcdHNpemVzOiAnMTY4eDE2OCcsXHJcblx0XHRcdC8vIH0sXHJcblx0XHRcdC8vIHtcclxuXHRcdFx0Ly8gXHRzcmM6ICdsb2dvLTE0NHgxNDQucG5nJyxcclxuXHRcdFx0Ly8gXHR0eXBlOiAnaW1hZ2UvcG5nJyxcclxuXHRcdFx0Ly8gXHRzaXplczogJzE0NHgxNDQnLFxyXG5cdFx0XHQvLyB9LFxyXG5cdFx0XHQvLyB7XHJcblx0XHRcdC8vIFx0c3JjOiAnbG9nby05Nng5Ni5wbmcnLFxyXG5cdFx0XHQvLyBcdHR5cGU6ICdpbWFnZS9wbmcnLFxyXG5cdFx0XHQvLyBcdHNpemVzOiAnOTZ4OTYnLFxyXG5cdFx0XHQvLyB9LFxyXG5cdFx0XHQvLyB7XHJcblx0XHRcdC8vIFx0c3JjOiAnbG9nby03Mng3Mi5wbmcnLFxyXG5cdFx0XHQvLyBcdHR5cGU6ICdpbWFnZS9wbmcnLFxyXG5cdFx0XHQvLyBcdHNpemVzOiAnNzJ4NzInLFxyXG5cdFx0XHQvLyB9LFxyXG5cdFx0XHQvLyB7XHJcblx0XHRcdC8vIFx0c3JjOiAnbG9nby00OHg0OC5wbmcnLFxyXG5cdFx0XHQvLyBcdHR5cGU6ICdpbWFnZS9wbmcnLFxyXG5cdFx0XHQvLyBcdHNpemVzOiAnNDh4NDgnLFxyXG5cdFx0XHQvLyB9LFxyXG5cdFx0XSxcclxuXHR9LFxyXG5cdHdvcmtib3g6IHtcclxuXHRcdC8vIFVzZSBhIHJ1bnRpbWUgY2FjaGUgZm9yIEhUTUwgc28gbmF2aWdhdGlvbiByZXF1ZXN0cyBhcmUgbmV0d29yay1maXJzdC5cclxuXHRcdG5hdmlnYXRlRmFsbGJhY2s6IHVuZGVmaW5lZCxcclxuXHRcdHNraXBXYWl0aW5nOiB0cnVlLFxyXG5cdFx0Y2xpZW50c0NsYWltOiB0cnVlLFxyXG5cdFx0Z2xvYklnbm9yZXM6IFsnKiovKi5tYXAnLCAnKiovaW5kZXguaHRtbCddLFxyXG5cdFx0cnVudGltZUNhY2hpbmc6IFtcclxuXHRcdFx0e1xyXG5cdFx0XHRcdHVybFBhdHRlcm46ICh7IHJlcXVlc3QgfSkgPT4gcmVxdWVzdC5tb2RlID09PSAnbmF2aWdhdGUnLFxyXG5cdFx0XHRcdGhhbmRsZXI6ICdOZXR3b3JrRmlyc3QnLFxyXG5cdFx0XHRcdG9wdGlvbnM6IHtcclxuXHRcdFx0XHRcdGNhY2hlTmFtZTogJ2h0bWwtY2FjaGUnLFxyXG5cdFx0XHRcdFx0bmV0d29ya1RpbWVvdXRTZWNvbmRzOiAzLFxyXG5cdFx0XHRcdFx0ZmV0Y2hPcHRpb25zOiB7XHJcblx0XHRcdFx0XHRcdGNhY2hlOiAnbm8tY2FjaGUnLFxyXG5cdFx0XHRcdFx0fSxcclxuXHRcdFx0XHR9LFxyXG5cdFx0XHR9LFxyXG5cdFx0XHR7XHJcblx0XHRcdFx0dXJsUGF0dGVybjogLyguKj8pXFwuKHR0Znx3b2ZmfHdvZmYyKS8sXHJcblx0XHRcdFx0LyogaHR0cHM6Ly9kZXZlbG9wZXIuY2hyb21lLmNvbS9kb2NzL3dvcmtib3gvY2FjaGluZy1zdHJhdGVnaWVzLW92ZXJ2aWV3LyNjYWNoZS1maXJzdC1mYWxsaW5nLWJhY2stdG8tbmV0d29yayAqL1xyXG5cdFx0XHRcdGhhbmRsZXI6ICdDYWNoZUZpcnN0JyxcclxuXHRcdFx0XHRvcHRpb25zOiB7XHJcblx0XHRcdFx0XHRjYWNoZU5hbWU6ICdmb250LWNhY2hlJyxcclxuXHRcdFx0XHR9LFxyXG5cdFx0XHR9LFxyXG5cdFx0XHR7XHJcblx0XHRcdFx0dXJsUGF0dGVybjogLyguKj8pXFwuKGNzcykvLFxyXG5cdFx0XHRcdGhhbmRsZXI6ICdDYWNoZUZpcnN0JyxcclxuXHRcdFx0XHRvcHRpb25zOiB7XHJcblx0XHRcdFx0XHRjYWNoZU5hbWU6ICdjc3MtY2FjaGUnLFxyXG5cdFx0XHRcdH0sXHJcblx0XHRcdH0sXHJcblx0XHRcdHtcclxuXHRcdFx0XHR1cmxQYXR0ZXJuOiAvKC4qPylcXC4ocG5nfGpwZT9nfHN2Z3xnaWZ8Ym1wfHBzZHx0aWZmfHRnYXxlcHMpLyxcclxuXHRcdFx0XHRoYW5kbGVyOiAnQ2FjaGVGaXJzdCcsXHJcblx0XHRcdFx0b3B0aW9uczoge1xyXG5cdFx0XHRcdFx0Y2FjaGVOYW1lOiAnaW1hZ2UtY2FjaGUnLFxyXG5cdFx0XHRcdH0sXHJcblx0XHRcdH0sXHJcblx0XHRdLFxyXG5cdFx0c3dEZXN0OiAnLi9kaXN0L3N3LmpzJyxcclxuXHRcdGdsb2JEaXJlY3Rvcnk6ICcuL2Rpc3QnLFxyXG5cdFx0bWF4aW11bUZpbGVTaXplVG9DYWNoZUluQnl0ZXM6IDEwMjQgKiAxMDI0ICogNCxcclxuXHR9LFxyXG59O1xyXG5cclxuLy8gaHR0cHM6Ly92aXRlanMuZGV2L2NvbmZpZy9cclxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcclxuXHRiYXNlOiAnL2JlQmlyZC8nLFxyXG5cdHJlc29sdmU6IHtcclxuXHRcdGFsaWFzOiBbXHJcblx0XHRcdHsgZmluZDogJ0AnLCByZXBsYWNlbWVudDogZmlsZVVSTFRvUGF0aChuZXcgVVJMKCcuL3NyYycsIGltcG9ydC5tZXRhLnVybCkpIH0sXHJcblx0XHRcdHtcclxuXHRcdFx0XHRmaW5kOiAnQGFzc2V0cycsXHJcblx0XHRcdFx0cmVwbGFjZW1lbnQ6IGZpbGVVUkxUb1BhdGgobmV3IFVSTCgnLi9zcmMvYXNzZXRzJywgaW1wb3J0Lm1ldGEudXJsKSksXHJcblx0XHRcdH0sXHJcblx0XHRcdHsgZmluZDogJ0BjbXAnLCByZXBsYWNlbWVudDogZmlsZVVSTFRvUGF0aChuZXcgVVJMKCcuL3NyYy9jbXAnLCBpbXBvcnQubWV0YS51cmwpKSB9LFxyXG5cdFx0XHR7XHJcblx0XHRcdFx0ZmluZDogJ0BzdG9yZXMnLFxyXG5cdFx0XHRcdHJlcGxhY2VtZW50OiBmaWxlVVJMVG9QYXRoKG5ldyBVUkwoJy4vc3JjL3N0b3JlcycsIGltcG9ydC5tZXRhLnVybCkpLFxyXG5cdFx0XHR9LFxyXG5cdFx0XHR7IGZpbmQ6ICdAdXNlJywgcmVwbGFjZW1lbnQ6IGZpbGVVUkxUb1BhdGgobmV3IFVSTCgnLi9zcmMvdXNlJywgaW1wb3J0Lm1ldGEudXJsKSkgfSxcclxuXHRcdF0sXHJcblx0fSxcclxuXHRwbHVnaW5zOiBbXHJcblx0XHR2dWUoe1xyXG5cdFx0XHR0ZW1wbGF0ZTogeyB0cmFuc2Zvcm1Bc3NldFVybHMgfSxcclxuXHRcdH0pLFxyXG5cdFx0dnVlRGV2VG9vbHMoKSxcclxuXHRcdFZpdGVQV0Eodml0ZVBXQU9wdGlvbnMpLFxyXG5cdFx0Ly8gQHF1YXNhci9wbHVnaW4tdml0ZSBvcHRpb25zIGxpc3Q6XHJcblx0XHQvLyBodHRwczovL2dpdGh1Yi5jb20vcXVhc2FyZnJhbWV3b3JrL3F1YXNhci9ibG9iL2Rldi92aXRlLXBsdWdpbi9pbmRleC5kLnRzXHJcblx0XHRxdWFzYXIoe1xyXG5cdFx0XHRzYXNzVmFyaWFibGVzOiAnQC9zdHlsZXMvcXVhc2FyLXZhcmlhYmxlcy5zY3NzJyxcclxuXHRcdH0pLFxyXG5cdFx0QXV0b0ltcG9ydCh7XHJcblx0XHRcdC8vIHRhcmdldHMgdG8gdHJhbnNmb3JtXHJcblx0XHRcdGluY2x1ZGU6IFtcclxuXHRcdFx0XHQvXFwuW3RqXXN4PyQvLCAvLyAudHMsIC50c3gsIC5qcywgLmpzeFxyXG5cdFx0XHRcdC9cXC52dWUkLyxcclxuXHRcdFx0XHQvXFwudnVlXFw/dnVlLywgLy8gLnZ1ZVxyXG5cdFx0XHRcdC9cXC5tZCQvLCAvLyAubWRcclxuXHRcdFx0XSxcclxuXHJcblx0XHRcdC8vIGdsb2JhbCBpbXBvcnRzIHRvIHJlZ2lzdGVyXHJcblx0XHRcdGltcG9ydHM6IFtcclxuXHRcdFx0XHQvLyBwcmVzZXRzXHJcblx0XHRcdFx0J3Z1ZScsXHJcblx0XHRcdFx0J3Z1ZS1yb3V0ZXInLFxyXG5cdFx0XHRcdCd2dWV4JyxcclxuXHRcdFx0XHQvLyBjdXN0b21cclxuXHRcdFx0XHR7XHJcblx0XHRcdFx0XHQnQHZ1ZXVzZS9jb3JlJzogW1xyXG5cdFx0XHRcdFx0XHQvLyBuYW1lZCBpbXBvcnRzXHJcblx0XHRcdFx0XHRcdCd1c2VNb3VzZScsIC8vIGltcG9ydCB7IHVzZU1vdXNlIH0gZnJvbSAnQHZ1ZXVzZS9jb3JlJyxcclxuXHRcdFx0XHRcdFx0Ly8gYWxpYXNcclxuXHRcdFx0XHRcdFx0Wyd1c2VGZXRjaCcsICd1c2VNeUZldGNoJ10sIC8vIGltcG9ydCB7IHVzZUZldGNoIGFzIHVzZU15RmV0Y2ggfSBmcm9tICdAdnVldXNlL2NvcmUnLFxyXG5cdFx0XHRcdFx0XSxcclxuXHRcdFx0XHRcdGF4aW9zOiBbXHJcblx0XHRcdFx0XHRcdC8vIGRlZmF1bHQgaW1wb3J0c1xyXG5cdFx0XHRcdFx0XHRbJ2RlZmF1bHQnLCAnYXhpb3MnXSwgLy8gaW1wb3J0IHsgZGVmYXVsdCBhcyBheGlvcyB9IGZyb20gJ2F4aW9zJyxcclxuXHRcdFx0XHRcdF0sXHJcblx0XHRcdFx0fSxcclxuXHRcdFx0XHQvLyBleGFtcGxlIHR5cGUgaW1wb3J0XHJcblx0XHRcdFx0e1xyXG5cdFx0XHRcdFx0ZnJvbTogJ3Z1ZS1yb3V0ZXInLFxyXG5cdFx0XHRcdFx0aW1wb3J0czogWydSb3V0ZUxvY2F0aW9uUmF3J10sXHJcblx0XHRcdFx0XHR0eXBlOiB0cnVlLFxyXG5cdFx0XHRcdH0sXHJcblx0XHRcdF0sXHJcblxyXG5cdFx0XHQvLyBBcnJheSBvZiBzdHJpbmdzIG9mIHJlZ2V4ZXMgdGhhdCBjb250YWlucyBpbXBvcnRzIG1lYW50IHRvIGJlIGZpbHRlcmVkIG91dC5cclxuXHRcdFx0aWdub3JlOiBbJ3VzZU1vdXNlJywgJ3VzZUZldGNoJ10sXHJcblxyXG5cdFx0XHQvLyBFbmFibGUgYXV0byBpbXBvcnQgYnkgZmlsZW5hbWUgZm9yIGRlZmF1bHQgbW9kdWxlIGV4cG9ydHMgdW5kZXIgZGlyZWN0b3JpZXNcclxuXHRcdFx0ZGVmYXVsdEV4cG9ydEJ5RmlsZW5hbWU6IGZhbHNlLFxyXG5cclxuXHRcdFx0Ly8gQXV0byBpbXBvcnQgZm9yIG1vZHVsZSBleHBvcnRzIHVuZGVyIGRpcmVjdG9yaWVzXHJcblx0XHRcdC8vIGJ5IGRlZmF1bHQgaXQgb25seSBzY2FuIG9uZSBsZXZlbCBvZiBtb2R1bGVzIHVuZGVyIHRoZSBkaXJlY3RvcnlcclxuXHRcdFx0ZGlyczogW1xyXG5cdFx0XHRcdC8vICcuL2hvb2tzJyxcclxuXHRcdFx0XHQvLyAnLi9jb21wb3NhYmxlcycgLy8gb25seSByb290IG1vZHVsZXNcclxuXHRcdFx0XHQvLyAnLi9jb21wb3NhYmxlcy8qKicsIC8vIGFsbCBuZXN0ZWQgbW9kdWxlc1xyXG5cdFx0XHRcdC8vIC4uLlxyXG5cdFx0XHRdLFxyXG5cclxuXHRcdFx0Ly8gRmlsZXBhdGggdG8gZ2VuZXJhdGUgY29ycmVzcG9uZGluZyAuZC50cyBmaWxlLlxyXG5cdFx0XHQvLyBEZWZhdWx0cyB0byAnLi9hdXRvLWltcG9ydHMuZC50cycgd2hlbiBgdHlwZXNjcmlwdGAgaXMgaW5zdGFsbGVkIGxvY2FsbHkuXHJcblx0XHRcdC8vIFNldCBgZmFsc2VgIHRvIGRpc2FibGUuXHJcblx0XHRcdGR0czogJy4vYXV0by1pbXBvcnRzLmQudHMnLFxyXG5cclxuXHRcdFx0Ly8gQXJyYXkgb2Ygc3RyaW5ncyBvZiByZWdleGVzIHRoYXQgY29udGFpbnMgaW1wb3J0cyBtZWFudCB0byBiZSBpZ25vcmVkIGR1cmluZ1xyXG5cdFx0XHQvLyB0aGUgZGVjbGFyYXRpb24gZmlsZSBnZW5lcmF0aW9uLiBZb3UgbWF5IGZpbmQgdGhpcyB1c2VmdWwgd2hlbiB5b3UgbmVlZCB0byBwcm92aWRlXHJcblx0XHRcdC8vIGEgY3VzdG9tIHNpZ25hdHVyZSBmb3IgYSBmdW5jdGlvbi5cclxuXHRcdFx0aWdub3JlRHRzOiBbJ2lnbm9yZWRGdW5jdGlvbicsIC9eaWdub3JlXy9dLFxyXG5cclxuXHRcdFx0Ly8gQXV0byBpbXBvcnQgaW5zaWRlIFZ1ZSB0ZW1wbGF0ZVxyXG5cdFx0XHQvLyBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3VuanMvdW5pbXBvcnQvcHVsbC8xNSBhbmQgaHR0cHM6Ly9naXRodWIuY29tL3VuanMvdW5pbXBvcnQvcHVsbC83MlxyXG5cdFx0XHR2dWVUZW1wbGF0ZTogZmFsc2UsXHJcblxyXG5cdFx0XHQvLyBDdXN0b20gcmVzb2x2ZXJzLCBjb21wYXRpYmxlIHdpdGggYHVucGx1Z2luLXZ1ZS1jb21wb25lbnRzYFxyXG5cdFx0XHQvLyBzZWUgaHR0cHM6Ly9naXRodWIuY29tL2FudGZ1L3VucGx1Z2luLWF1dG8taW1wb3J0L3B1bGwvMjMvXHJcblx0XHRcdHJlc29sdmVyczogWy8qIC4uLiAqL10sXHJcblxyXG5cdFx0XHQvLyBJbmplY3QgdGhlIGltcG9ydHMgYXQgdGhlIGVuZCBvZiBvdGhlciBpbXBvcnRzXHJcblx0XHRcdGluamVjdEF0RW5kOiB0cnVlLFxyXG5cclxuXHRcdFx0Ly8gR2VuZXJhdGUgY29ycmVzcG9uZGluZyAuZXNsaW50cmMtYXV0by1pbXBvcnQuanNvbiBmaWxlLlxyXG5cdFx0XHQvLyBlc2xpbnQgZ2xvYmFscyBEb2NzIC0gaHR0cHM6Ly9lc2xpbnQub3JnL2RvY3MvdXNlci1ndWlkZS9jb25maWd1cmluZy9sYW5ndWFnZS1vcHRpb25zI3NwZWNpZnlpbmctZ2xvYmFsc1xyXG5cdFx0XHRlc2xpbnRyYzoge1xyXG5cdFx0XHRcdGVuYWJsZWQ6IGZhbHNlLCAvLyBEZWZhdWx0IGBmYWxzZWBcclxuXHRcdFx0XHRmaWxlcGF0aDogJy4vLmVzbGludHJjLWF1dG8taW1wb3J0Lmpzb24nLCAvLyBEZWZhdWx0IGAuLy5lc2xpbnRyYy1hdXRvLWltcG9ydC5qc29uYFxyXG5cdFx0XHRcdGdsb2JhbHNQcm9wVmFsdWU6IHRydWUsIC8vIERlZmF1bHQgYHRydWVgLCAodHJ1ZSB8IGZhbHNlIHwgJ3JlYWRvbmx5JyB8ICdyZWFkYWJsZScgfCAnd3JpdGFibGUnIHwgJ3dyaXRlYWJsZScpXHJcblx0XHRcdH0sXHJcblx0XHR9KSxcclxuXHRcdGVzbGludFBsdWdpbih7IGNhY2hlOiBmYWxzZSB9KSxcclxuXHRcdENvbXBvbmVudHMoe1xyXG5cdFx0XHRkaXJzOiBbJ3NyYy9jb21wb25lbnRzJ10sIC8vIFx1NjMwN1x1NUI5QWNvbXBvbmVudHNcdTRGNERcdTdGNkUgXHU5ODEwXHU4QTJEXHU2NjJGJ3NyYy9jb21wb25lbnRzJ1xyXG5cdFx0XHRkdHM6ICcuL2NvbXBvbmVudHMuZC50cycsIC8vIC5kLnRzXHU3NTFGXHU2MjEwXHU0RjREXHU3RjZFXHJcblx0XHRcdHJlc29sdmVyczogW1F1YXNhclJlc29sdmVyKCldLCAvLyBcdTg5RTNcdTY3OTBcdTg5OEZcdTUyNDdcclxuXHRcdH0pLFxyXG5cdF0sXHJcblx0Y3NzOiB7XHJcblx0XHRwcmVwcm9jZXNzb3JPcHRpb25zOiB7XHJcblx0XHRcdHNjc3M6IHtcclxuXHRcdFx0XHRhZGRpdGlvbmFsRGF0YTogYEB1c2UgXCJAL3N0eWxlcy9icmVha3BvaW50c1wiIGFzICo7IEBpbXBvcnQgXCJAL3N0eWxlcy9nbG9iYWwuc2Nzc1wiO2AsXHJcblx0XHRcdH0sXHJcblx0XHR9LFxyXG5cdH0sXHJcbn0pO1xyXG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQWdSLFNBQVMsb0JBQW9CO0FBQzdTLE9BQU8sU0FBUztBQUNoQixPQUFPLGlCQUFpQjtBQUN4QixTQUFTLGVBQStCO0FBRXhDLE9BQU8sZ0JBQWdCO0FBQ3ZCLE9BQU8sa0JBQWtCO0FBQ3pCLE9BQU8sZ0JBQWdCO0FBQ3ZCLFNBQVMsc0JBQXNCO0FBRS9CLFNBQVMsUUFBUSwwQkFBMEI7QUFFM0MsU0FBUyxlQUFlLFdBQVc7QUFac0ksSUFBTSwyQ0FBMkM7QUFjMU4sSUFBTSxpQkFBMEM7QUFBQSxFQUMvQyxjQUFjO0FBQUEsRUFDZCxVQUFVO0FBQUEsSUFDVCxNQUFNO0FBQUEsSUFDTixZQUFZO0FBQUEsSUFDWixhQUFhO0FBQUEsSUFDYixhQUFhO0FBQUEsSUFDYixrQkFBa0I7QUFBQSxJQUNsQixTQUFTO0FBQUEsSUFDVCxPQUFPO0FBQUE7QUFBQSxJQUVQLFdBQVc7QUFBQSxJQUNYLE9BQU87QUFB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
