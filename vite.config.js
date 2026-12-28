// vite.config.js
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
    return {
        base: "/", // the site is served from the root of karagozaviation.com
        build: {
            outDir: mode === "production" ? "prod" : "dist",
        },
    };
});
