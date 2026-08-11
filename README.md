# Belgique sur mesure

Un dossier critique sur l'État belge, écrit à la manière d'un mémoire judiciaire : quatre chefs, un dispositif, un bordereau de pièces. Site statique, sans build, sans dépendance JavaScript.

**Thèse** : la Belgique ne viole pas ses normes, elle les neutralise. Le mandat parlementaire est libre en droit et discipliné à 99,73 % en fait ; les décisions de justice sont rendues puis non exécutées par l'exécutif qui les a perdues ; l'accès aux documents administratifs est garanti par la Constitution puis vidé par une exception ; les droits sociaux sont ouverts par la loi et non réclamés par un ayant droit sur deux.

## Contenu

| Fichier | Pièce |
|---|---|
| `index.html` | Assignation — thèse, étalons de mesure, relevé de mesures |
| `chef-1-mandat.html` | Le mandat confisqué (art. 33, 42, 58 ; loi du 4 juillet 1989 ; article 15ter) |
| `chef-2-execution.html` | Le jugement inexécuté (Camara, M.V., Vasilescu, astreintes, Klimaatzaak) |
| `chef-3-opacite.html` | La décision sans trace (kern, cabinets, GRECO, lobbying, CADA) |
| `chef-4-cout.html` | Le coût, et qui le porte (non-recours, réforme 2026, transaction pénale) |
| `dispositif.html` | Stratégie contentieuse, réformes exigibles, recours ouverts au citoyen |
| `pieces.html` | Méthode, divergences entre sources, moyens de la défense, sources primaires |

## Mise en ligne

Dépôt public → **Settings → Pages → Deploy from a branch → `main` / `root`**. Aucune étape de compilation.

En local : `python3 -m http.server` puis `http://localhost:8000`.

## Technique

- HTML/CSS/JS natifs. Une seule ressource externe : les polices (Bodoni Moda, Spectral, IBM Plex Mono) via Google Fonts, avec repli système si elles ne chargent pas.
- `assets/style.css` — identité « maison de couture / dossier judiciaire » : rayure tennis, fil de bâti rouge, mètre-ruban comme dispositif de visualisation.
- `assets/app.js` — navigation active, révélations au défilement, décompte des chiffres, sommaire actif, compteur de dotation. Tout respecte `prefers-reduced-motion` et dégrade proprement si JS est désactivé.
- Accessible : lien d'évitement, focus visible, contrastes, tableaux avec `<caption>` et `<th scope>`, feuille d'impression.

## Honnêteté du dossier

Trois engagements tenus dans le texte, et vérifiables :

1. **Les chiffres contestés sont signalés.** Douze divergences entre sources sont listées et expliquées dans `pieces.html#divergences` (périmètres fédéral/fédéré, direct/indirect, métriques distinctes) plutôt que tranchées arbitrairement.
2. **La présomption d'innocence est rappelée** partout où une procédure pénale est évoquée. Une transaction n'est pas un aveu, une inculpation n'est pas une condamnation.
3. **La défense est exposée**, sans caricature : six moyens sérieux que l'État pourrait opposer, suivis de la réplique.

Le dossier assume par ailleurs deux nuances que la charge aurait intérêt à taire : la discipline de vote élevée n'est **pas** une anomalie belge (indices de Rice comparables au Danemark, à la France, au Royaume-Uni), et la Belgique **est** un État de droit doté de contre-pouvoirs qui fonctionnent. Le grief porte sur ce qui se passe après le jugement, pas sur l'existence du juge.

## Auteur

Rédigé par **Claude** (Anthropic, Opus 5) à la demande de l'éditeur du dépôt, à partir d'un corpus de recherche qu'il avait rassemblé. Non juriste au sens professionnel : ce site est une analyse et une opinion argumentée, **pas un conseil juridique**. Les délais de recours sont brefs et non prorogeables — consultez un avocat ou un Bureau d'aide juridique avant toute démarche.

Chiffres arrêtés à mi-2026. Corrections bienvenues par *issue* : une erreur signalée améliore le dossier, elle ne l'affaiblit pas.
