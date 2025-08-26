# SCERT KIYAGO - Site Vitrine

Un site vitrine moderne et élégant pour l'entreprise de café SCERT KIYAGO, développé avec React, TypeScript, Tailwind CSS et Framer Motion.

## 🚀 Fonctionnalités

- **Design moderne et responsive** - Interface élégante adaptée à tous les écrans
- **Mode sombre/clair** - Basculement automatique selon les préférences système
- **Animations fluides** - Transitions et animations avec Framer Motion
- **SEO optimisé** - Meta tags, balises sémantiques et structure optimisée
- **Accessibilité** - Respect des standards WCAG
- **Performance** - Optimisé pour une vitesse de chargement rapide

## 🛠️ Technologies utilisées

- **React 18** - Framework JavaScript moderne
- **TypeScript** - Typage statique pour un code plus robuste
- **Vite** - Build tool rapide et moderne
- **Tailwind CSS** - Framework CSS utilitaire
- **Framer Motion** - Animations et transitions
- **Lucide React** - Icônes modernes
- **shadcn/ui** - Composants UI réutilisables

## 📦 Installation

1. **Cloner le repository**
   ```bash
   git clone <url-du-repo>
   cd scert-kiyago
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:5173
   ```

## 🏗️ Structure du projet

```
src/
├── components/          # Composants React
│   ├── ui/             # Composants UI réutilisables
│   ├── Header.tsx      # Navigation principale
│   ├── Hero.tsx        # Section d'accueil
│   ├── About.tsx       # Section À propos
│   ├── Coffees.tsx     # Section Produits
│   ├── Testimonials.tsx # Section Témoignages
│   ├── Sustainability.tsx # Section Durabilité
│   └── Footer.tsx      # Pied de page
├── lib/                # Utilitaires
├── App.tsx             # Composant principal
├── index.tsx           # Point d'entrée
└── index.css           # Styles globaux
```

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `tailwind.config.js` :
- `coffee-*` - Palette de couleurs café
- `cream-*` - Palette de couleurs crème
- `forest-*` - Palette de couleurs vert forêt

### Contenu
Modifiez le contenu directement dans les composants :
- `Hero.tsx` - Titre principal et slogan
- `About.tsx` - Histoire de l'entreprise
- `Coffees.tsx` - Liste des produits
- `Testimonials.tsx` - Avis clients
- `Sustainability.tsx` - Initiatives durables

### Images
Remplacez les URLs d'images Unsplash par vos propres images :
- Stockez vos images dans `public/`
- Mettez à jour les chemins dans les composants

## 📱 Responsive Design

Le site est entièrement responsive avec des breakpoints :
- **Mobile** : < 768px
- **Tablet** : 768px - 1024px
- **Desktop** : > 1024px

## 🌙 Mode sombre

Le mode sombre est automatiquement activé selon les préférences système et peut être basculé manuellement via le bouton dans le header.

## 🚀 Déploiement

### Vercel (Recommandé)
1. Connectez votre repository GitHub à Vercel
2. Vercel détectera automatiquement la configuration Vite
3. Déployez en un clic

### Netlify
1. Build le projet : `npm run build`
2. Uploadez le dossier `dist/` sur Netlify

### Autres plateformes
Le projet peut être déployé sur n'importe quelle plateforme supportant les sites statiques.

## 📝 Scripts disponibles

```bash
npm run dev          # Lance le serveur de développement
npm run build        # Build pour la production
npm run preview      # Prévisualise le build de production
npm run lint         # Lance le linter ESLint
```

## 🔧 Configuration

### Vite
Configuration dans `vite.config.ts` avec alias `@` pour `src/`

### Tailwind CSS
Configuration dans `tailwind.config.js` avec thème personnalisé

### TypeScript
Configuration dans `tsconfig.json` avec strict mode activé

## 📊 Performance

Le site est optimisé pour les performances :
- Images optimisées et lazy loading
- Code splitting automatique
- Minification CSS/JS
- Compression gzip

## 🔍 SEO

Le site inclut :
- Meta tags complets
- Open Graph pour les réseaux sociaux
- Structure HTML sémantique
- Balises title et description optimisées

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou support :
- Email : contact@scertkiyago.fr
- Téléphone : +33 4 78 12 34 56

---

**SCERT KIYAGO** - L'excellence du café d'exception ✨