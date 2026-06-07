import { defineConfig } from 'vite';
import { resolve } from 'path';
import handlebars from 'vite-plugin-handlebars';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  root: 'src',
  base: './',
  plugins: [
    tailwindcss(),
    handlebars({
      partialDirectory: resolve(__dirname, 'src/partials'),
    }),
    {
      name: 'remove-crossorigin',
      transformIndexHtml(html) {
        return html.replace(/crossorigin(?=.*href="\.\/assets\/style)/g, '');
      }
    }
  ],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        contact: resolve(__dirname, 'src/contact.html'),
        services: resolve(__dirname, 'src/services.html'),
        servicesDetail: resolve(__dirname, 'src/services-detail.html'),
        doctors: resolve(__dirname, 'src/doctors.html'),
        doctorsDetail: resolve(__dirname, 'src/doctors-detail.html'),
        booking: resolve(__dirname, 'src/booking.html'),
        blog: resolve(__dirname, 'src/blog.html'),
        blogDetail: resolve(__dirname, 'src/blog-detail.html'),
      },
    },
  },
});
