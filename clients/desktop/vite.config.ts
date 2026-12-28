import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Bind 0.0.0.0 (not just loopback) so the dev server is reachable through
// Arena's live-preview proxy (https://1422-<sandbox>.e2b.app) as well as
// localhost for Tauri. allowedHosts: true permits that preview origin.
export default defineConfig({ plugins: [react()], server: { host: "0.0.0.0", port: 1422, strictPort: true, allowedHosts: true } });
