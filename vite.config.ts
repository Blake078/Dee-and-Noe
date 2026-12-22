import { reactRouter } from "@react-router/dev/vite";
import netlify from "@netlify/vite-plugin-react-router";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
export default defineConfig({ plugins: [tailwindcss(), reactRouter(), netlify()] });
