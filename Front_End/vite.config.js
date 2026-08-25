import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // React plugin
  plugins: [react()],

  // Render serves the React application
  // from the root of the domain.
  // Therefore, we do NOT use:
  // base: "/RD-Management-System/"
});
