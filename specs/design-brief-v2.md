# Brief design — Landing Budget Copain v2

## 1. Résumé
Refonte complète du design de la landing (mêmes sections, mêmes textes validés). Objectif :
un site qui ressemble à l'app (vert, chaleureux, Copain présent) et qui ne fait plus « généré par IA ».

## 2. Action principale
Cliquer sur le badge App Store ou Google Play en ayant compris : ce que fait l'app, 7 jours
d'essai, puis 4,99 €/mois ou 24,99 € à vie.

## 3. Direction
- **Couleur : Committed.** Le vert de l'app porte 30 à 50 % de la page (hero, bloc projets
  partagés, CTA final), sur un fond crème légèrement teinté vert. Un seul accent secondaire,
  jaune soleil, très ponctuel (badge « le plus avantageux », surlignage). Plus aucun violet,
  dégradé ou lueur.
- **Scène :** quelqu'un de 25 ans sur son canapé un dimanche soir, téléphone en main, lumière
  de lampe chaude, un peu inquiet pour la fin du mois, qui arrive depuis un Reel. → Thème clair
  et chaud, pas de mode sombre.
- **Références :** Duolingo (mascotte qui guide, vert assumé, formes rondes), Headspace
  (chaleur rassurante, illustrations douces), Monzo (fintech grand public, ton direct).
- **Typographie :** Bricolage Grotesque pour les titres (ronde, un peu bricolée, comme une
  étiquette d'écolier), Figtree pour le texte. Fini Inter et Plus Jakarta.
- **Icônes :** Phosphor (`@phosphor-icons/react`, à installer), une seule graisse. Aucun emoji
  hors captures.
- **Copain :** les expressions existantes (`img/logo/*-bc.png` : happy, cool, surprise, sad)
  ponctuent les sections (ex. surprise près des alertes, cool près des tarifs).

## 4. Périmètre
Haute fidélité, prête à déployer. Toute la page d'accueil + header/footer. Pages légales et
`/invite` inchangées.

## 5. Mise en page
1. **Hero** asymétrique : texte à gauche, téléphone à droite posé sur un grand aplat vert
   arrondi avec Copain qui dépasse. Badges stores juste sous le texte. Sur mobile : une colonne.
2. **Bande de réassurance** sobre (une ligne de texte avec séparateurs, plus de bloc de gros
   chiffres).
3. **Fonctionnalités en bento** : tailles variées, les grandes tuiles contiennent un extrait
   réel de l'app (budget par catégorie, bilan), les petites sont typographiques.
4. **Aperçu** : bande horizontale de captures qui défile au doigt / à la molette.
5. **Projets partagés** : grand bloc vert plein, zig-zag texte / captures, étapes numérotées.
6. **Tarifs** : deux offres côte à côte, l'offre à vie mise en avant par la couleur, pas par une lueur.
7. **FAQ** : titre à gauche, accordéon à droite (desktop).
8. **CTA final** : aplat vert, Copain content, badges.
Rythme : sections qui alternent crème / vert / blanc, espacements fluides (`clamp()`), plus
d'air entre sections que dans les groupes.

## 6. États
Liens stores (hover, active, focus visible clavier), accordéon ouvert/fermé, menu mobile,
barre CTA mobile (cachée en haut de page), images en chargement (fond teinté, pas de saut de
mise en page), `prefers-reduced-motion` (aucune animation).

## 7. Interactions
Apparition en cascade au chargement du hero, révélation douce des sections au scroll
(transform + opacity, CSS uniquement), légère flottaison de Copain, pression tactile
`scale(0.98)` sur les boutons. Pas de curseur custom, pas de parallax lourd.

## 8. Contenu
Textes actuels conservés, sans tirets cadratins. Aucune nouvelle promesse produit.

## 9. Références impeccable
spatial-design, typography, color-and-contrast, motion-design.

## 10. Questions ouvertes
- Installer Playwright (`npm i -D @playwright/test` + navigateurs) ou se contenter du
  navigateur intégré + Chrome DevTools pour les vérifications visuelles.
