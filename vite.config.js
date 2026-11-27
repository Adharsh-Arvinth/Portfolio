import { defineConfig } from "vite";
import { CONFIG } from "./config.js";
import { render, metadata } from "./src/render.js";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/Portfolio/" : "/",
  plugins: [
    {
      name: "portfolio-html",
      transformIndexHtml: {
        order: "pre",
        handler: (html) =>
          html
            .replace("<!--metadata-->", metadata(CONFIG))
            .replace("<!--portfolio-->", render(CONFIG)),
      },
    },
  ],
});
