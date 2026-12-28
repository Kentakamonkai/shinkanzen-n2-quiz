# Audit global de 中級2 — état réel au 28 décembre 2026

- Dépôt : Kentakamonkai/shinkanzen-n2-quiz
- Branche de référence : main
- SHA audité : 68c4909e1ebd3bf610f5cf73225235438dd782a9
- PR de référence : https://github.com/Kentakamonkai/shinkanzen-n2-quiz/pull/527 (fusionnée le 28 décembre 2026)
- Nature de cette PR : audit documentaire uniquement. Aucun code, contenu pédagogique, schéma ou donnée de production n'est modifié.

## 1. Décisions utilisateur qui encadrent tout le chantier

Ces décisions priment sur les anciennes implémentations, les anciens tests et les rapports historiques :

1. **中級2 ne comporte aucune partie N3.** Il ne faut donc pas afficher 文法N3 dans les parcours 中級2, ni injecter de questions N3 dans les mini-jeux ou les mélanges de questions de 中級2. 中級1 conserve son N3 sans modification.
2. **La matière 語彙 de 中級2 est en attente des consignes détaillées de l'utilisateur.** Les données déjà présentes dans le dépôt ne valent pas validation du contenu, de la progression ou du fonctionnement. Ne pas créer, compléter, traduire, activer ou remanier cette matière avant réception des consignes. L'audit peut seulement inventorier l'existant.
3. Ne pas réintroduire le mode nuit ni le système de favoris.
4. Préserver strictement les contenus, parcours et données de 中級1.

## 2. État GitHub et contrôles de la version auditée

- main pointe sur le SHA 68c4909e1ebd3bf610f5cf73225235438dd782a9.
- La PR #527 est fusionnée.
- La PR #528 (« Isoler les statistiques collectives par niveau de cours ») est fermée sans fusion ; son contenu a été consolidé dans #527. Elle ne doit pas être traitée comme une livraison séparée manquante.
- Sur le SHA exact de main, les trois workflows déclenchés par push sont terminés avec succès :
  - Required quality gate ;
  - Full site visual and functional audit ;
  - N2 localization regression.
- Cela valide les contrôles automatisés exécutés sur ce commit. Cela ne prouve pas que tous les parcours utilisateurs de 中級2 sont accessibles depuis son propre tableau de bord, ni que la migration Supabase est déployée en production.

## 3. Conclusion exécutive

中級2 possède déjà une page d'accueil distincte, des données テーマ別, une sélection contextuelle du cours, une persistance locale des sessions et une partie du filtrage des statistiques personnelles. La séparation visuelle des dashboards a également été testée.

Cependant, **中級2 n'est pas encore un espace d'étude complet utilisable de bout en bout depuis son propre dashboard**. Plusieurs contrôles de son dashboard sont explicitement désactivés. Les tests E2E actuels contournent cette limite en ouvrant le parcours depuis le contexte 中級1, puis en forçant le cours actif à 2 dans localStorage.

Deux autres blocages importants ressortent :
- le code du frontend utilise les RPC Supabase avec suffixe _scoped, mais la base de production n'a pas reçu la migration qui les crée ;
- le N3 est encore présent dans les écrans et banques partagés des tests et mini-jeux, alors que 中級2 doit en être totalement dépourvu.

La matière 語彙 dispose déjà d'anciennes données dans le dépôt, mais elle doit rester hors développement jusqu'aux consignes de l'utilisateur.

## 4. Dashboard et navigation de 中級2

### Éléments déjà présents

- course-structure.js crée un écran séparé screen-dashboard-chuukyu2.
- Les identifiants DOM des éléments clonés sont préfixés par chuukyu2- pour éviter les collisions.
- Le sélecteur 中級1 / 中級2 est présent.
- Le dernier cours sélectionné est conservé dans localStorage.
- Le profil joueur et certains éléments visuels sont synchronisés entre les deux dashboards.
- Les tests dashboard-course-parity.spec.cjs et dashboard-visual-parity.spec.cjs comparent la structure et l'apparence des deux dashboards.

### Blocage fonctionnel confirmé

Dans course-structure.js, lors de la création du dashboard 中級2, tous les contrôles clonés sont désactivés sauf les raccourcis :
- dashboard-progress-btn ;
- dashboard-sessions-btn ;
- dashboard-mistakes-btn.

Les autres contrôles button, input, select et textarea reçoivent disabled = true et aria-disabled = true. Le titre précise encore que les cours et tests seront raccordés ultérieurement.

Conséquence : les boutons Cours, Tests et mini-jeux visibles dans le dashboard cloné ne constituent pas encore des parcours fonctionnels accessibles depuis 中級2. Le fait qu'ils soient visuellement présents ne signifie pas qu'ils sont opérationnels.

### Limite de la couverture E2E existante

Le test de reprise テーマ別 中級2 dans tests/site-audit.spec.cjs :
- démarre avec le dashboard par défaut ;
- ouvre Tests depuis le parcours 中級1 ;
- modifie ensuite directement window.KIMATSU_ACTIVE_COURSE et localStorage pour les passer à 2 ;
- ouvre テーマ別 depuis cet écran partagé.

Il vérifie utilement la création et la reprise des sessions 中級2, mais **ne vérifie pas que l'utilisateur peut atteindre naturellement Tests depuis le dashboard 中級2**. Il faut ajouter ce vrai parcours utilisateur lors du raccordement fonctionnel.

### Travail restant

- Raccorder les boutons Cours, Tests et mini-jeux du dashboard 中級2 à des destinations réelles et contextualisées.
- Conserver les boutons prévus même si certains contenus restent indisponibles ; ne pas inventer de pages ou de cours pour les rendre artificiellement actifs.
- Vérifier les retours vers le bon dashboard et la persistance du cours après navigation, rechargement et retour navigateur.
- Ajouter des tests Playwright qui partent réellement du dashboard 中級2 et suivent les clics visibles, sans modifier artificiellement localStorage pour simuler le cours actif.

## 5. Tests et mini-jeux : présence indue de N3 dans les parcours partagés

### Éléments confirmés dans le code actuel

- L'écran partagé screen-tests contient toujours la carte dashboard-n3-open libellée 文法N3.
- L'écran Time Attack contient une option 文法N3 et une option « toutes les matières » dont le descriptif énumère N2, N3, テーマ別, 語彙 et 漢字.
- app.js définit la liste Time Attack avec 文法N3 et décrit le mélange Boss avec grammaire N2 et N3.
- random-all-quiz.js inclut 文法N3 dans SUBJECT_ORDER et dans la collecte des questions.
- Les tests mini-games-arcade.test.cjs et global-localization-audit.test.cjs exigent actuellement la présence de 文法N3 dans Time Attack.

### Conséquence

Le code partagé n'a pas encore de séparation suffisante des banques et des choix de matières selon le cours actif. Une fois les boutons du dashboard 中級2 activés, ces parcours exposeraient du N3 si aucun filtrage spécifique au cours n'est ajouté.

### Travail restant

- En 中級2, retirer 文法N3 de l'écran Tests.
- En 中級2, retirer 文法N3 des choix individuels et des choix « toutes les matières » de Time Attack.
- Vérifier Boss Battle, Survival, Smart Review et le grand mélange afin qu'aucune question N3 ne soit sélectionnée pour 中級2.
- Conserver exactement les parcours N3 de 中級1.
- Ajouter des tests de contenu et de parcours qui prouvent qu'aucune question identifiée comme N3 ne peut entrer dans une session 中級2, y compris dans les mélanges.
- Les textes descriptifs, règles, résumés de résultats et statistiques doivent eux aussi respecter cette séparation.

**Ne pas modifier ces parcours pendant cette PR d'audit.** Ils feront partie de la correction fonctionnelle prévue plus tard.

## 6. テーマ別 中級2

### Architecture et navigation

- theme-betsu-chuukyu2-data.js expose une banque dédiée.
- index.html charge le fichier de données.
- theme-betsu.js choisit la banque en fonction de window.KIMATSU_ACTIVE_COURSE.
- Le sélecteur de niveau interne a été retiré : l'ouverture doit utiliser le cours actif.
- Les chapitres détectés par le moteur 中級2 sont 第8課 à 第13課.
- Les tailles de session proposées sont 25, 50, 75 et 100 questions.
- La reprise native de session est exposée par window.ThemeBetsu.resume.
- Les données de session enregistrent le cours et la catégorie.

### Inventaire statique de la banque présente dans main

Les tests et l'audit de données du dépôt déclarent :
- 文法 : 338 questions ;
- 語彙 : 236 questions ;
- 漢字 : 188 questions, dont 128 lectures et 60 écritures ;
- total : 762 questions.

Les chapitres présents dans la banque sont 第8課 à 第13課.

Ces chiffres décrivent les données du dépôt. Ils ne certifient pas à eux seuls la qualité pédagogique de chaque question ni la validation par l'utilisateur de chaque catégorie.

### 文法

La banque existe et le moteur sait construire les questions 中級2. Les tests statiques contrôlent les identifiants, les quatre choix et la validité de la réponse. La qualité des distracteurs, l'exactitude pédagogique, la couverture de chaque notion et la qualité linguistique nécessitent encore une revue dédiée.

### 漢字

Les 60 exercices d'écriture ont fait l'objet d'une correction des formes attendues et des phrases exemples. Le test theme-betsu-chuukyu2.test.cjs vérifie notamment que la forme attendue apparaît exactement dans la phrase source et que le masquage produit le prompt attendu.

La banque comprend aussi 128 questions de lecture. Les contrôles structurels ne remplacent pas une relecture de l'exactitude des lectures et de la pertinence des distracteurs.

Les exercices 漢字 sont déclarés japonais uniquement dans les métadonnées actuelles ; aucune traduction n'est présentée comme achevée. La tâche de traduction 漢字 de テーマ別 中級2 reste à traiter selon le périmètre linguistique validé par l'utilisateur.

### 語彙 — inventaire seulement, développement suspendu

Le fichier de données contient déjà 236 questions de vocabulaire. Les métadonnées indiquent que 192/236 explications françaises sont marquées prêtes et que 44 entrées de 第8課 sont en attente ; les dix autres langues sont en attente.

Ce constat ne constitue **pas** une autorisation de continuer la matière 語彙. Aucun nouveau contenu, correction éditoriale, traduction, chapitre, mode, progression ou activation fonctionnelle ne doit être entrepris avant les consignes de l'utilisateur.

Le test actuel qui inclut 語彙 dans un cycle E2E des trois catégories devra être réexaminé dans la PR fonctionnelle : il ne doit pas être interprété comme une décision pédagogique validant cette matière.

### Limites supplémentaires

- Aucun corpus de passages complets 読解 et de réponses vérifiables n'a été trouvé dans les sources auditées ; ne pas créer une section 読解 artificielle.
- Dans theme-betsu.js, si le cours actif vaut 2 mais que la banque TB2 est absente, open() retombe actuellement sur chuukyu1. Ce fallback silencieux peut afficher le mauvais cours. Il faudra le remplacer par un état d'erreur explicite ou un blocage sûr, sans basculer vers 中級1.

## 7. Séparation des données personnelles et collectives

### Données personnelles : code présent

- app.js ajoute un courseId aux nouvelles sessions.
- Les anciennes sessions sans identifiant sont normalisées vers le cours 1.
- Les statistiques personnelles, l'historique des sessions et le carnet d'erreurs filtrent sur le cours actif.
- Les raccourcis Stats / Sessions / Erreurs du dashboard 中級2 fixent le cours 2 avant d'ouvrir leur page.
- Les tests course-data-scope.test.cjs couvrent les principales règles de filtrage.

La séparation du stockage local est donc présente au niveau du code et partiellement couverte par les tests. Il reste à vérifier les parcours complets en navigation réelle et les données après rechargement.

### Statistiques collectives : code et production ne sont pas alignés

Le frontend actuel appelle notamment :
- record_group_answer_scoped ;
- record_group_session_scoped ;
- get_group_overview_scoped ;
- get_group_weak_points_scoped ;
- get_group_subject_stats_scoped ;
- get_group_daily_stats_scoped ;
- get_group_recent_activity_scoped ;
- get_admin_player_stats_scoped.

La migration correspondante existe dans le dépôt :
supabase/migrations/20261227000100_course_scoped_collective_stats.sql.

**Vérification en lecture seule du projet Supabase de production « Kimatsu » :**
- l'historique des migrations appliquées s'arrête à 20261217012457 ;
- la migration 20261227000100 n'apparaît pas dans l'historique ;
- les quatre tables collectives auditées n'ont pas de colonne course_id ;
- leurs clés primaires restent les anciennes clés sans cours ;
- une requête sur pg_proc ne trouve aucune des fonctions RPC _scoped appelées par le frontend.

C'est un **blocage de déploiement réel**, pas seulement une réserve documentaire : le frontend déployé depuis le code actuel et la base de production ne partagent pas encore le même contrat. Les lectures et écritures collectives utilisant les RPC _scoped ne peuvent pas fonctionner tant que la migration n'a pas été appliquée.

Aucune migration n'a été appliquée pendant cet audit. Il faudra préparer et vérifier séparément le déploiement Supabase, puis contrôler les RPC et les colonnes après application. Ne pas modifier la production dans une PR de code sans plan de migration et validation explicite.

### Sécurité Supabase

L'audit des advisors de production remonte également des avertissements de sécurité préexistants sur des fonctions SECURITY DEFINER accessibles au rôle authenticated, ainsi que la protection contre les mots de passe compromis désactivée. Ils ne sont pas introduits par cette PR d'audit et ne doivent pas être corrigés au hasard dans le chantier 中級2 ; ils méritent un suivi de sécurité séparé.

## 8. Traductions

Les langues cibles actuellement supportées dans les contrôles du site sont :
fr, en, vi, zh-CN, zh-TW, ko, es, it, ne, my, be.

Pour les contenus pédagogiques, respecter la règle :
- japonais = source ;
- français = première traduction et langue de contrôle ;
- dix autres langues traduites directement depuis le japonais, pas depuis le français.

État déclaré pour la banque テーマ別 中級2 :
- 文法 : japonais et français marqués prêts ; les dix autres langues restent en attente ;
- 語彙 : français partiellement prêt (192/236), dix autres langues en attente ; développement suspendu par décision utilisateur ;
- 漢字 : japonais uniquement dans les métadonnées actuelles.

Les tests de localisation doivent vérifier la qualité et les statuts de traduction, et non simplement la présence de clés. Aucun fallback silencieux vers le français ne doit être considéré comme une traduction.

## 9. Cours N2, leçons 11 à 20

Le dépôt main ne contient pas de fichier nommé KIMATSU_cours_N2_lecons_11_20.json et la recherche de code GitHub sur ce nom ne renvoie aucun résultat.

Le composant Cours visible dans index.html est encore un écran d'attente qui indique que les supports seront ajoutés après import des PDF.

L'intégration du cours N2, leçons 11 à 20, reste donc à préparer à partir du fichier source effectivement disponible au moment de la PR 4. Ne pas recréer silencieusement le fichier ni supposer que son format est compatible.

## 10. Matrice de statut

| Domaine | État observé | Suite |
|---|---|---|
| Dashboard 中級2 | Écran distinct, parité visuelle testée ; la plupart des contrôles sont désactivés | Raccorder les vrais parcours Cours / Tests / mini-jeux |
| Navigation depuis 中級2 | Pas démontrée par le parcours E2E actuel | Ajouter E2E utilisateur sans forcer le cours dans localStorage |
| Données personnelles | Filtrage par cours présent dans le code | Tester les parcours complets et les rechargements |
| Statistiques collectives | Frontend _scoped, base de production ancienne | Déployer et vérifier la migration Supabase avant publication |
| テーマ別 文法 | 338 entrées, moteur et reprise présents | Audit pédagogique, distracteurs et parcours |
| テーマ別 漢字 | 188 entrées, dont 60 écritures contrôlées structurellement | Relecture des lectures/distracteurs et traductions prévues |
| テーマ別 語彙 | 236 entrées historiques présentes | **En attente des consignes utilisateur ; aucun développement** |
| 読解 | Pas de passages complets vérifiables repérés | Ne pas inventer ; attendre les sources |
| N3 dans 中級2 | Présent dans les écrans et banques partagés | Exclure N3 de tous les parcours 中級2 sans toucher 中級1 |
| Cours N2 leçons 11–20 | Fichier absent du dépôt ; écran Cours encore en attente | Retrouver/valider la source avant intégration |
| Traductions テーマ別 中級2 | Incomplètes selon les statuts du JSON | Traduire selon la source japonaise et les consignes de périmètre |
| Mode nuit / favoris | Mode nuit désactivé ; interface favoris retirée | Ne pas réintroduire |

## 11. Ordre de correction proposé après cet audit

1. **PR 2 — テーマ別 中級2 :** consolider 文法 et 漢字, vérifier le parcours, la reprise et les traductions prévues ; laisser 語彙 strictement en attente ; supprimer le fallback silencieux vers 中級1.
2. **PR 3 — parcours généraux 中級2 :** activer les commandes nécessaires du dashboard, raccorder Cours / Tests / mini-jeux et appliquer l'exclusion N3 à tous les parcours 中級2, tout en préservant 中級1. 語彙 ne sera pas développé.
3. **PR 4 — cours N2 leçons 11–20 :** seulement après récupération et validation du fichier source réel.
4. **PR 5 — langues et UX :** contrôler les 11 langues et les parcours réels, sans traductions inventées ni fallback français.
5. **PR 6 — audit final :** tests Playwright depuis les parcours utilisateurs réels, régression 中級１, vérification du déploiement Supabase, et workflows verts sur le SHA exact.

## 12. Périmètre de cette PR

Cette PR ne fait qu'enregistrer l'état vérifié et les décisions de périmètre. Elle ne :
- modifie aucune banque de questions ;
- ne crée ni ne traduit de contenu 語彙 中級2 ;
- n'ajoute pas de N3 ;
- ne modifie pas les parcours de 中級1 ;
- n'applique aucune migration Supabase ;
- ne fusionne aucune PR.

Le travail de correction commencera dans les PR suivantes, une fois ce diagnostic documenté.
