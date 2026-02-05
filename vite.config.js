import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        wishlist: 'Wishlist.html',
        checkout: 'Checkout.html',
        account: 'account.html',
        login: 'login.html',
        register: 'register.html',
        view: 'view.html',
        shop: 'shop.html',
      },
    }
  },
  plugins: [
    tailwindcss(),
  ],
})