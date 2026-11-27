import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuracion de Vite: servidor de desarrollo y build de produccion
export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        open: false
    }
});
