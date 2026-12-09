import { defineConfig } from 'cf/config'

// Site statique : pas de script Worker, seulement les assets que `cf build`
// prend dans dist/ après `astro build` (Workers Static Assets).
// Pas d'accountId ici : le dépôt est public, la CI le lit dans le secret
// CLOUDFLARE_ACCOUNT_ID (voir ~/dev/CLOUDFLARE.md).
export default defineConfig({
  worker: {
    name: 'pavlotrinko',
    compatibilityDate: '2026-10-01',
    // L'adresse *.workers.dev est coupée pour éviter un doublon du site.
    workersDev: false,
    observability: {
      enabled: true,
    },
    assets: {
      // Les URL finissent par « / » (trailingSlash: 'always' dans astro.config.ts) :
      // /fr/posts/x/ sert dist/fr/posts/x/index.html, /fr/posts/x redirige.
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
    // Domaine personnalisé sur la zone pavlotrinko.com (compte Perso) ; le
    // déploiement crée l'enregistrement DNS.
    domains: ['pavlotrinko.com'],
  },
})
