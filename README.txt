Portfolio bilingue de Karamo Kaba

Le site statique ne nécessite aucune dépendance. Ouvrir index.html avec
Live Preview ou dans un navigateur.

À ajouter avant de le partager
- Le CV : placer le PDF dans assets/cv.pdf, puis ajouter dans .hero-actions
  <a class="btn btn-outline" href="assets/cv.pdf" download data-i18n="downloadCV">
  Télécharger mon CV</a>. La clé downloadCV existe déjà dans les deux langues.
- Les liens GitHub et LinkedIn dans la section Contact, avec les URL exactes.
- Pour chaque projet de cours : contribution personnelle, difficulté résolue,
  résultat vérifié et lien. Reprendre la structure du projet Kaba Realty
  (clés kabaRole, kabaChallenge, kabaResult) avec des clés propres à chaque
  projet, ajoutées dans les deux dictionnaires de js/script.js.
- Une fois l'adresse du site connue : balises og:url et og:image dans <head>
  (image de partage 1200 x 630 px recommandée).

Ne pas remplacer ces informations par des résultats ou des liens supposés.
L'adresse kkaba5@etu.uqac.ca provient du portfolio initial.

Maintenance
- index.html : contenu français par défaut et structure accessible.
- css/style.css : présentation, petits écrans, focus et mouvement réduit.
- js/script.js : dictionnaires FR/EN, choix de langue et hauteur de l'en-tête.
  Conserver le texte HTML français identique à celui du dictionnaire FR.
- Les balises <meta> de partage (og:*) sont en français seulement.

Vérifications manuelles avant publication
- Largeurs 320, 375, 768 et 1280 px : aucune barre horizontale.
- Zoom à 200 % et 400 % : texte lisible, navigation et boutons accessibles.
- Tab depuis le début : lien « Aller au contenu », puis navigation et langue.
- Entrée sur le lien d'évitement : focus au contenu principal.
- Liens d'ancre : titres visibles sous l'en-tête, en FR et EN.
- Choisir EN, recharger : la page ne doit pas montrer le français d'abord.
- Répéter avec mouvement réduit et stockage du navigateur indisponible.
- Carte du projet Kaba Realty : pleine largeur sur grand écran, une colonne
  sur mobile ; le lien kabarealty.ca s'ouvre.
- Après ajout du PDF et des profils : vérifier chaque téléchargement et lien.
