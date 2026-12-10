# Commandes du TP

npx nuxi@latest init nuxt-tp-1
cd nuxt-tp-1
rm app.vue
npm install -D @nuxtjs/tailwindcss
npm install
npm run dev

# Deploiement
git init
git add .
git commit -m "TP Nuxt 3"
git branch -M main
git remote add origin https://github.com/VOTRE_COMPTE/nuxt-tp-1.git
git push -u origin main
