# 🎬 VideoEditPro — Logiciel de Montage Vidéo Professionnel

![Version](https://img.shields.io/badge/version-1.0.0-6c63ff)
![Electron](https://img.shields.io/badge/Electron-28-blue)
![Licence](https://img.shields.io/badge/licence-MIT-green)

## 📋 Fonctionnalités

### 🎬 Import de Médias
- Glisser-déposer de fichiers vidéo (MP4, MOV, AVI, MKV, WebM)
- Import d'images (PNG, JPG, JPEG, GIF, WebP)
- Import audio (MP3, WAV, AAC, OGG)
- Aperçu instantané dans la bibliothèque

### ✏️ Texte & Génériques
- 6 présets de texte (Titre, Sous-titre, Légende, Néon, Outline, Dégradé)
- Éditeur de texte avec police, taille, couleur, gras, italique
- 6 animations de texte (Fondu, Glissé, Rebond, Zoom, Machine à écrire)
- **4 Génériques d'intro** (Cinéma Noir, Néon, Corporate, Vlog)
- **4 Génériques de fin** (Classique, Credits Roll, YouTube, Merci)

### 🎞️ Timeline Multi-Pistes
- Pistes Vidéo, Audio et Texte indépendantes
- Glisser-déposer des clips sur la timeline
- Redimensionnement des clips (drag sur les bords)
- Couper (✂), Dupliquer, Supprimer
- Magnétisme (Snap) pour l'alignement
- Zoom de la timeline ajustable
- Playhead déplaçable au clic

### 🎨 Effets & Transitions
**15 Transitions:** Fondu, Dissolution, Balayage (4 directions), Zoom In/Out, Rotation, Flash, Glitch, Pousser, Iris, Flou, Diapo

**10 Effets:** Cinématique, Vintage, Noir & Blanc, Néon, Rêveur, Dramatique, Flou, VHS, Vignette, Secousse

**Ajustements:** Luminosité, Contraste, Saturation, Teinte

### 🎵 Audio
- Bibliothèque de 6 musiques de fond + 3 effets sonores
- Volume, fondu entrant/sortant par clip
- **Générateur Audio IA** (via Claude API)
  - Description textuelle → composition musicale détaillée
  - Paramètres: Style, Durée, Tempo, Humeur

### 💬 Sous-titres
- Ajout manuel avec timecodes
- Éditeur de style (police, taille, couleur, fond, position)
- Export en format SRT
- Transcription automatique IA

### 🎛️ Propriétés
- Position X/Y, taille, rotation
- Opacité, vitesse de lecture
- Effets et transitions par clip
- Volume, fondu audio

---

## 🖥️ Installation

### Version Web (la plus simple)
Ouvrez simplement `index.html` dans votre navigateur Chrome/Firefox/Edge.

### Version Desktop (Electron)

#### Prérequis
- Node.js 18+ : [nodejs.org](https://nodejs.org)
- npm ou yarn

#### Installation & Lancement
```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en mode développement
npm start
```

#### Compiler un installeur
```bash
# Windows (.exe installeur + version portable)
npm run build:win

# macOS (.dmg)
npm run build:mac

# Linux (.AppImage + .deb)
npm run build:linux

# Toutes les plateformes
npm run dist
```

Les fichiers compilés seront dans le dossier `dist/`.

---

## ⌨️ Raccourcis Clavier

| Raccourci | Action |
|-----------|--------|
| `Espace` | Lecture / Pause |
| `Delete` | Supprimer le clip sélectionné |
| `←` `→` | Reculer / Avancer d'1 frame |
| `Home` | Aller au début |
| `End` | Aller à la fin |
| `Ctrl+S` | Sauvegarder le projet |
| `Ctrl+D` | Dupliquer le clip |
| `Ctrl+Z` | Annuler |

---

## 📁 Structure du Projet

```
VideoEditPro/
├── index.html          # Application web principale (standalone)
├── main.js             # Processus Electron principal
├── preload.js          # Pont contextuel Electron
├── package.json        # Config npm & electron-builder
├── README.md           # Documentation
└── assets/
    ├── icon.png        # Icône de l'application
    ├── icon.ico        # Icône Windows
    ├── icon.icns       # Icône macOS
    └── library/        # Bibliothèque de médias intégrée
        ├── audio/      # Musiques et effets sonores
        ├── images/     # Images de stock
        ├── videos/     # Vidéos de stock
        ├── transitions/ # Fichiers de transition
        └── effects/    # Effets visuels
```

---

## 🤖 Configuration API Claude (IA)

Le générateur audio utilise l'API Claude. Pour l'activer :

1. Obtenez une clé API sur [console.anthropic.com](https://console.anthropic.com)
2. La clé est gérée automatiquement dans l'interface Claude.ai
3. Décrivez votre musique dans l'onglet Audio → Générateur IA

---

## 📄 Formats Supportés

| Type | Formats |
|------|---------|
| Vidéo | MP4, MOV, AVI, MKV, WebM |
| Audio | MP3, WAV, AAC, OGG, M4A |
| Image | PNG, JPG, JPEG, GIF, WebP |
| Sous-titres | SRT (import/export) |
| Projet | .vep (JSON) |

---

## 🔮 Feuille de Route

- [ ] Encodage vidéo réel (FFmpeg.wasm)
- [ ] Effets audio (égaliseur, reverb)  
- [ ] Correction colorimétrique LUT
- [ ] Collaboration en temps réel
- [ ] Modèles de projet prédéfinis
- [ ] Plugin system

---

*VideoEditPro v1.0 — Logiciel de montage vidéo professionnel*
