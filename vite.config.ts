import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';
export default defineConfig({plugins:[tailwindcss()],resolve:{alias:{'@':fileURLToPath(new URL('.',import.meta.url))}},base:'/',server:{proxy:{'/api':{target:'http://127.0.0.1:5180',changeOrigin:false}}}});
