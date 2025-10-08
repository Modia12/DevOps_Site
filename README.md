# DevOpsPro - Site Vitrine

Site vitrine professionnel pour présenter les services DevOps de votre entreprise.

## Installation et Démarrage

### Prérequis

- Node.js 18+ ou 20+
- pnpm, npm ou yarn

### Installation des dépendances

\`\`\`bash
# Avec pnpm (recommandé)
pnpm install

# Avec npm
npm install

# Avec yarn
yarn install
\`\`\`

### Démarrage en développement

\`\`\`bash
# Avec pnpm
pnpm dev

# Avec npm
npm run dev

# Avec yarn
yarn dev
\`\`\`

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur pour voir le résultat.

### Build de production

\`\`\`bash
# Avec pnpm
pnpm build

# Avec npm
npm run build

# Avec yarn
yarn build
\`\`\`

### Démarrage en production

\`\`\`bash
# Avec pnpm
pnpm start

# Avec npm
npm start

# Avec yarn
yarn start
\`\`\`

## Docker

### Build de l'image Docker

\`\`\`bash
docker build -t devopspro:latest .
\`\`\`

### Lancement du conteneur

\`\`\`bash
docker run -p 3000:3000 devopspro:latest
\`\`\`

### Utilisation de Docker Compose

\`\`\`bash
# Démarrage
docker-compose up -d

# Arrêt
docker-compose down

# Rebuild et redémarrage
docker-compose up -d --build
\`\`\`

## CI/CD avec Jenkins

Le projet inclut un `Jenkinsfile` pour automatiser le pipeline CI/CD :

1. **Checkout** - Récupération du code source
2. **Install** - Installation des dépendances
3. **Build** - Build de l'application Next.js
4. **Test** - Exécution des tests (à configurer)
5. **Docker Build** - Construction de l'image Docker
6. **Docker Push** - Push vers le registry Docker
7. **Deploy** - Déploiement (à configurer selon votre infrastructure)

### Configuration Jenkins

1. Créez un nouveau pipeline dans Jenkins
2. Pointez vers ce repository Git
3. Configurez les credentials Docker Hub dans Jenkins
4. Le Jenkinsfile sera automatiquement détecté

## Structure du projet

\`\`\`
.
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── globals.css        # Styles globaux
├── components/            # Composants React réutilisables
│   └── ui/               # Composants UI (shadcn/ui)
├── lib/                  # Utilitaires et helpers
├── public/               # Assets statiques
├── Dockerfile            # Configuration Docker
├── Jenkinsfile          # Pipeline CI/CD Jenkins
└── docker-compose.yml   # Configuration Docker Compose
\`\`\`

## Technologies utilisées

- **Next.js 15** - Framework React avec App Router
- **React 19** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Tailwind CSS v4** - Framework CSS utility-first
- **shadcn/ui** - Composants UI accessibles
- **Lucide React** - Icônes modernes

## Déploiement

### Vercel (Recommandé)

Le moyen le plus simple de déployer votre application Next.js est d'utiliser Vercel :

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Autres plateformes

- **Docker** - Utilisez le Dockerfile fourni
- **Kubernetes** - Créez des manifests basés sur l'image Docker
- **AWS/Azure/GCP** - Déployez via leurs services de conteneurs

## Support

Pour toute question ou problème, contactez l'équipe DevOpsPro.
