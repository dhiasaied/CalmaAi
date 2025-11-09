# CalmaAI - Application de Gestion du Bien-être Mental

CalmaAI est une application web innovante développée avec Angular pour accompagner les utilisateurs dans la gestion de leurs émotions et de leur bien-être mental au quotidien.

## 🎯 Fonctionnalités

### 📝 Journal Émotionnel
- Consignez par écrit vos sentiments et pensées quotidiennes
- Analyse automatique du ton émotionnel grâce à l'IA
- Visualisation de l'évolution de vos émotions

### 📊 Tableau de Bord
- Suivi de l'évolution de votre bien-être
- Graphiques et statistiques interactifs
- Suivi de vos séries (jours consécutifs)

### 🤖 Coach Virtuel
- Conseils personnalisés basés sur vos émotions
- Affirmations positives adaptées à votre état d'esprit
- Suggestions d'activités apaisantes

### 🎵 Musique Adaptative
- Musique relaxante qui s'adapte à votre humeur
- Lecture automatique basée sur l'émotion détectée
- Contrôle du volume et de la lecture

## 🛠️ Technologies Utilisées

- **Angular 17** - Framework frontend
- **TailwindCSS** - Framework CSS utilitaire
- **Bootstrap** - Framework CSS pour les composants
- **NgRx** - Gestion d'état reactive
- **Chart.js** - Graphiques et visualisations
- **RxJS** - Programmation réactive

## 📦 Installation

1. Clonez le dépôt :
```bash
git clone <repository-url>
cd calmaai
```

2. Installez les dépendances :
```bash
npm install
```

3. Lancez l'application en mode développement :
```bash
ng serve
```

4. Ouvrez votre navigateur à l'adresse `http://localhost:4200`

## 🏗️ Structure du Projet

```
src/
├── app/
│   ├── components/          # Composants Angular
│   │   ├── navigation/      # Barre de navigation
│   │   ├── journal/         # Journal émotionnel
│   │   ├── dashboard/       # Tableau de bord
│   │   ├── coach/           # Coach virtuel
│   │   └── music-player/    # Lecteur de musique
│   ├── models/              # Modèles de données
│   ├── services/            # Services Angular
│   │   ├── ai.service.ts    # Service d'analyse IA
│   │   ├── music.service.ts # Service de musique
│   │   └── storage.service.ts # Service de stockage
│   └── store/               # Store NgRx
│       ├── journal/         # State du journal
│       ├── user/            # State utilisateur
│       └── music/           # State musique
└── assets/                  # Ressources statiques
```

## 🚀 Utilisation

### Journal Émotionnel
1. Accédez à la page "Journal"
2. Écrivez vos pensées et émotions
3. Cliquez sur "Enregistrer et analyser"
4. L'IA analysera automatiquement votre texte et vous fournira des insights

### Tableau de Bord
1. Accédez à la page "Tableau de bord"
2. Visualisez vos statistiques et graphiques
3. Suivez l'évolution de votre humeur au fil du temps

### Coach Virtuel
1. Accédez à la page "Coach"
2. Parlez avec votre coach virtuel
3. Recevez des conseils personnalisés et des affirmations positives

## 🔒 Confidentialité

Toutes les données sont stockées localement dans le navigateur (localStorage). Aucune donnée n'est envoyée à des serveurs externes.

## 🎨 Personnalisation

L'application peut être personnalisée via les préférences utilisateur :
- Thème (clair/sombre/auto)
- Volume de la musique
- Notifications
- Langue

## 📝 Notes

- L'analyse d'émotion utilise une simulation basée sur des mots-clés. Dans une version production, vous devriez intégrer une vraie API d'IA (OpenAI, AWS Comprehend, etc.)
- Les musiques sont des exemples. Remplacez-les par vos propres fichiers audio ou intégrez un service de streaming musical
- Le stockage est actuellement en localStorage. Pour une application de production, considérez l'utilisation d'une base de données

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

Ce projet est sous licence MIT.

## 👨‍💻 Auteur

Développé avec ❤️ pour améliorer le bien-être mental
