import vue from "@vitejs/plugin-vue";
import UnoCSS from "unocss/vite";
import Yaml from "unplugin-yaml/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue(), UnoCSS(), Yaml()],
  resolve: {
    tsconfigPaths: true,
  },
});
