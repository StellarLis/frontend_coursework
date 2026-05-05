import { defineConfig } from "vite";

export default defineConfig({
  server: {
    open: "/src/index.html",
  },
  build: {
    rollupOptions: {
      input: {
        main: "src/index.html",
        visa: "src/visa.html",
        converter: "src/converter.html",
        countries: "src/countries.html",
        contact: "src/contact.html",
      },
    },
  },
  base: "./"
});
