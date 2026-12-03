---
titre: InfoTools
ordre: 4
phare: false
type: Atelier professionnel de 2e année (BTS SIO SLAM), mission 2 d'un projet en groupe
resume: CRM web des commerciaux d'InfoTools. Ils suivent leurs clients, prospects et rendez-vous, et se connectent avec leur compte Active Directory. Le portail est complété par une API REST pour l'application mobile.
besoin: Les commerciaux et leur responsable doivent suivre clients et rendez-vous dans un même outil, avec les comptes de l'annuaire de l'entreprise et des droits stricts (un commercial ne voit que ses données).
fonctionnalites:
  - "Connexion par l'Active Directory (LDAPS ou STARTTLS), réservée aux groupes Commerciaux et Responsables, testée sur un vrai contrôleur de domaine (Samba AD)"
  - "Rendez-vous, clients et prospects : ajout, modification, suppression, recherche et filtre par statut ; historique des rendez-vous passés"
  - "Catalogue des produits et récapitulatif des achats d'un client"
  - "Le responsable voit tout et attribue chaque client qu'il crée à un commercial ; un commercial ne voit que ses données"
  - "Journal d'audit des créations, modifications et suppressions (valeurs avant et après), des connexions et des accès refusés, avec 3 requêtes d'analyse"
  - "API REST v1 pour l'application mobile, avec des jetons Sanctum qui expirent après 8 h"
stack: [Laravel 13, PHP 8.4, Sanctum, Active Directory (LDAP), MySQL / MariaDB, SQLite, Pest, Pint]
choixTechniques:
  - "Le portail et l'API partagent les mêmes règles de validation, de droits, de logique métier et d'audit : seul le format de réponse change (HTML ou JSON)"
  - "L'annuaire est derrière une interface : vrai Active Directory ou annuaire simulé pour le développement, interdit en production"
  - "Schéma commun proposé au groupe pour que les quatre missions partagent une seule base MySQL, avec des vues pour l'application C#"
securite:
  - "Mot de passe vérifié par l'Active Directory, jamais stocké ; LDAPS ou STARTTLS obligatoire hors poste local"
  - "Protection IDOR par Policies sur chaque action, accès refusés journalisés"
  - "Limitation de débit : 5 essais de connexion par minute pour un identifiant, 60 requêtes d'API par minute"
  - "En-têtes HTTP de sécurité (CSP, HSTS, X-Frame-Options), cookie de session « secure » en production"
qualite:
  - "126 tests Pest : droits (IDOR), validation (injections SQL et LDAP, XSS), limitation de débit, CSRF, jetons, journal d'audit"
  - "Couverture de 100 % sur le périmètre API fixé par le cahier des charges (exigence : 60 %)"
  - "CI GitHub Actions sur SQLite et MySQL 8, avec composer audit et Pint"
  - "Documentation utilisateur écran par écran, documentation technique et rapport d'exécution des tests de sécurité"
testsAutomatises: 126
depot: infotools
liens:
  code: https://github.com/mohamed-ali-akir/infotools
captures:
  - src: ../../assets/projets/infotools/03-accueil-commercial.png
    alt: "Accueil d'une commerciale : ses prochains rendez-vous, avec les boutons pour les modifier ou les supprimer"
  - src: ../../assets/projets/infotools/18-accueil-responsable.png
    alt: "Accueil de la responsable : prochains rendez-vous de toute l'équipe, avec le commercial de chacun"
  - src: ../../assets/projets/infotools/08-liste-clients.png
    alt: "Liste des clients et prospects d'un commercial"
  - src: ../../assets/projets/infotools/04-nouveau-rdv.png
    alt: "Formulaire de création d'un rendez-vous"
  - src: ../../assets/projets/infotools/16-acces-refuse.png
    alt: "Page « Accès refusé » quand un commercial tente d'ouvrir les données d'un autre commercial"
  - src: ../../assets/projets/infotools/22-historique.png
    alt: "Historique des rendez-vous passés"
competences:
  - code: B1.4
    preuve: "Mission 2 d'un projet en groupe : schéma de base commun proposé aux autres missions, modèles de Gantt, devis et compte rendu"
  - code: B1.5
    preuve: "Documentation utilisateur écran par écran et documentation technique de mise en production"
  - code: B2.1
    preuve: "Portail web Laravel et API REST pour l'application mobile, avec les mêmes règles métier"
  - code: B2.3
    preuve: "Base MySQL partagée avec l'application C#, vues dédiées et requêtes d'analyse du journal d'audit"
  - code: B3.3
    preuve: "Accès réservé aux groupes de l'Active Directory, en LDAPS ou STARTTLS, testé sur un vrai contrôleur de domaine"
  - code: B3.4
    preuve: "Journal d'audit des écritures, des connexions et des accès refusés"
  - code: B3.5
    preuve: "Campagne de tests de sécurité (IDOR, injections SQL et LDAP, XSS, CSRF, débit) et 100 % du périmètre API couvert"
---
