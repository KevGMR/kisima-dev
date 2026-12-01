// astro.config.mjs
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import netlify from "@astrojs/netlify";
import { fileURLToPath } from "node:url";

export default defineConfig({
  site: "https://kisimacargo.com",
  output: "static",
  trailingSlash: "never",

  adapter: netlify({
    cacheOnDemandPages: false,
    devFeatures: {
      edgeFunctions: false,
    },
  }),

  build: {
    outDir: "./dist",
    format: "directory",
  },

  integrations: [
    // netlify({
    //   cacheOnDemandPages: false,
    //   devFeatures: {
    //     edgeFunctions: false,
    //   },
    // }),
    react({
      experimentalReactChildren: false,
    }),
    sitemap({
      filter: (page) => {
        const EXCLUDED = ["/404", "/thank-you", "/request-quote/sent"];
        return !EXCLUDED.some((path) => page.includes(path));
      },
      serialize(item) {
        if (item.url === "https://kismacargo.com/") {
          item.priority = 1.0;
          item.changefreq = "weekly";
        } else if (item.url.includes("/routes/")) {
          item.priority = 0.9;
          item.changefreq = "monthly";
        } else if (item.url.includes("/tools/")) {
          item.priority = 0.8;
          item.changefreq = "monthly";
        } else if (item.url.includes("/help/")) {
          item.priority = 0.7;
          item.changefreq = "monthly";
        } else if (item.url.includes("/business/")) {
          item.priority = 0.7;
          item.changefreq = "monthly";
        } else if (item.url.includes("/locations/")) {
          item.priority = 0.5;
          item.changefreq = "yearly";
        }
        return item;
      },
    }),
  ],

  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    // optimizeDeps: {
    //   include: ["react", "react-dom", "react-dom/client"],
    // },
    build: {
      assetsDir: "assets",
      assetsInlineLimit: 4096,
    },
  },

  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },

  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});