# Hidden Ocean : solution digitale (QR code → fiche animée)

## Le principe
1. Chaque carte créature porte un QR code.
2. Le QR code ouvre `animal.html?id=<animal>` (ex. `animal.html?id=anglerfish`).
3. La page affiche l'animal **animé** dans l'ambiance de sa zone de profondeur, avec la zone, l'alimentation, une anecdote et une jauge de profondeur.
4. L'animal est ajouté au **carnet de plongée** (`index.html`). Les créatures pas encore trouvées apparaissent floutées.

Une seule page modèle sert pour les 20 animaux : on modifie les textes à un seul endroit (`data.js`).

## Contenu du dossier
| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : logo, bouton « Scan », carnet de plongée par zone |
| `animal.html` | Fiche animée d'un animal |
| `qr-codes.html` | Génère les 20 QR codes à imprimer ou à placer dans Figma |
| `data.js` | Textes des 20 créatures (nom, zone, alimentation, anecdote, description, type d'animation) |
| `style.css` | Charte : couleurs #88DDB1 → #140850, DM Sans, Madimi One |
| `app.js` | Bulles et neige marine, son sous-marin, carnet de plongée |
| `assets/` | Logo blanc et 20 illustrations extraites du Figma |

## Étape 1 : tester sur l'ordinateur
Dans un terminal, depuis le dossier `Hidden ocean` :
```
python -m http.server 8080 --directory hidden-ocean-web
```
Ouvrez ensuite http://localhost:8080.

## Étape 2 : mettre en ligne (gratuit)
Le QR code a besoin d'une adresse web publique en **HTTPS**, sinon la caméra du scanner intégré ne fonctionne pas.

**Option la plus simple : Netlify Drop**
1. Allez sur https://app.netlify.com/drop
2. Glissez-déposez le dossier `hidden-ocean-web`.
3. Vous obtenez une adresse du type `https://hidden-ocean-xyz.netlify.app/`. Créez un compte gratuit pour la garder (et la renommer).

**Autre option : GitHub Pages** (dépôt → Settings → Pages).

⚠️ Choisissez l'adresse **définitive** avant d'imprimer les QR codes : si elle change, les cartes imprimées ne marchent plus.

## Étape 3 : générer les QR codes
1. Ouvrez `https://votre-adresse/qr-codes.html`.
2. Vérifiez l'adresse en haut, puis cliquez sur « Générer ».
3. Clic droit sur chaque QR code → « Enregistrer l'image », puis remplacez le QR code de la carte dans Figma (calque « QR Elements »).
4. Testez chaque carte imprimée avec un téléphone.

## Modifier ou ajouter un animal
- **Texte** : modifiez l'animal dans `data.js`.
- **Animation** : changez `motion` (`swim`, `glide`, `pulse`, `float`, `hover`, `eel`, `crawl`) ; mettez `glow: true` pour une lumière bioluminescente.
- **Nouvel animal** : ajoutez un objet dans `data.js` et une image `assets/animals/<id>.png`.

## Aller plus loin (optionnel)
- **Animations plus riches** : exportez chaque animal en calques séparés (corps, nageoires, tentacules) depuis Figma ou Illustrator, puis animez-les avec **Lottie** (After Effects + Bodymovin) ou **Rive**. On remplace alors `<img>` par le lecteur Lottie dans `animal.html`.
- **Vrais sons** : mettez un fichier `.mp3` libre de droits dans `assets/` à la place du son généré dans `app.js`.
- **Version française** : traduisez les champs de `data.js`.
